"""First-delivery source generation, immutable receipts and deterministic replay."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import gzip
import json
import os
from pathlib import Path
import platform
import shutil
import signal
import subprocess
import tempfile
import time
from cli import COMMAND, CLI
from inputs import HERE, BASE, SKILL, REPO, sha, dump, starter
from variants import condition

CASES = ("recruitment", "editorial")
ARMS = "ABCD"
LIMIT = 720
SCHEMA = {"type":"object","additionalProperties":False,"required":["files","handoff"],
          "properties":{"files":{"type":"array","items":{"type":"object","additionalProperties":False,
          "required":["path","contents"],"properties":{"path":{"type":"string"},"contents":{"type":"string"}}}},
          "handoff":{"type":"string"}}}
SHARED = """Implement the brief at / in the supplied blank app. This is a source-delivery run. The generator preflight encountered EPERM in Vite config loading and Playwright's temporary directory. Rendered review is external. Return complete files in the response schema, including a default export in src/App.tsx and any imported source/styles. You can also replace index.html. Leave src/main.tsx compatible. The evaluator writes those files verbatim and independently installs, typechecks, builds and reviews them. Do not write to the filesystem or request permissions. You may inspect the app, installed packages, supplied assets and any assigned guidance. Use only inputs from this directory. Do not consult host skills, memories, parent/sibling projects, external services or earlier chats. A listed host skill is outside the experiment. No publishing or installs. If an assigned workflow calls for delegation, you may use the host's available agents with the same scope. Include decisions made, assumptions/questions, verification actually performed, and any handoff or fallback in the final handoff field. You have one primary turn with a 720-second wall limit. Stop at the first finished implementation.
"""

def inventory(path):
    return {p.relative_to(path).as_posix():sha(p) for p in sorted(path.rglob("*")) if p.is_file()}

def app_input(app, case):
    starter(app)
    if case == "editorial":
        shutil.copytree(HERE/"plates",app/"public/plates")

def session_path(tid):
    return next((Path.home()/".codex/sessions").glob("*/*/*/*"+tid+".jsonl"),None) if tid else None

def audit(tid, app, prompt):
    source = session_path(tid)
    if source is None:
        return {"available":False}
    startup, matched, context, usage = [], False, {}, None
    calls, children = [], set()
    for line in source.read_text().splitlines():
        row=json.loads(line)
        p=row.get("payload",{})
        if row["type"]=="turn_context":
            context={k:p.get(k) for k in ("cwd","model","effort","sandbox_policy","approval_policy")}
        if row["type"]=="event_msg" and p.get("type")=="token_count" and p.get("info"):
            usage=p["info"].get("total_token_usage")
        if row["type"]=="response_item":
            if p.get("type") in ("function_call","custom_tool_call","web_search_call"):
                calls.append({"name":p.get("name",p["type"]), "id":p.get("call_id")})
            if p.get("role") in ("user","developer","system") and not matched:
                s="\n".join(c.get("text","") for c in p.get("content",[]))
                if prompt.strip() in s:
                    matched=True
                else:
                    startup.append(s)
        if row["type"]=="event_msg" and p.get("new_agent_thread_id"):
            children.add(p["new_agent_thread_id"])
    return {"available":True,"prompt_found":matched,"turn":context,"cwd_matches":Path(context.get("cwd","/")).resolve()==app.resolve(),
            "before_prompt_skill_or_maintainer":any("ui-architect" in t or "For UI work, use this repository" in t for t in startup),
            "ambient_catalog_names_visible":any("frontend-design" in t for t in startup),
            "session_usage":usage,"calls":calls,"child_ids":sorted(children)}

def apply_files(app, answer):
    seen=set()
    for item in answer["files"]:
        name=item["path"]
        rel=Path(name)
        if (rel.is_absolute() or ".." in rel.parts or name in seen or
            not (name=="index.html" or (len(rel.parts)>1 and rel.parts[0] in ("src","public") and
                 rel.suffix.lower() in (".tsx",".ts",".css",".svg",".json",".html")))):
            raise ValueError(f"invalid source path {name}")
        seen.add(name)
        dest=app/rel
        dest.parent.mkdir(parents=True,exist_ok=True)
        dest.write_text(item["contents"])
    if "src/App.tsx" not in seen:
        raise ValueError("answer omitted src/App.tsx")

def generate(case,arm,results):
    out=results/(case+"-"+arm)
    out.mkdir(parents=True)
    app=Path(tempfile.mkdtemp(prefix="pilot-input-")).resolve()
    app_input(app,case)
    inputs=inventory(app)
    subprocess.run(["npm","ci","--no-audit","--no-fund"],cwd=app,check=True,stdout=subprocess.DEVNULL)
    condition(app/"guidance",arm)
    files=inventory(app/"guidance") if arm!="A" else {}
    dump(out/"guidance-files.json",files)
    schema=app/"delivery-schema.json"
    dump(schema,SCHEMA)
    brief=(HERE/"briefs"/(case+".md")).read_text()
    answers=(HERE/"briefs/clarifications.md").read_text()
    prompt=SHARED+("Use the assigned guidance starting at guidance/SKILL.md. Read relevant local references.\n" if arm!="A" else "")+"\n"+brief+"\n"+answers
    (out/"prompt.txt").write_text(prompt)
    cmd=[*COMMAND,"--output-schema",str(schema),"-o",str(out/"answer.json"),"-"]
    start=time.monotonic()
    proc=subprocess.Popen(cmd,cwd=app,stdin=subprocess.PIPE,stdout=subprocess.PIPE,stderr=subprocess.PIPE,text=True,start_new_session=True)
    try:
        log,err=proc.communicate(prompt,timeout=LIMIT)
        state="completed" if proc.returncode==0 else "cli-error"
    except subprocess.TimeoutExpired:
        os.killpg(proc.pid,signal.SIGTERM)
        log,err=proc.communicate()
        state="time-limit"
    seconds=round(time.monotonic()-start,2)
    events=[json.loads(line) for line in log.splitlines() if line.startswith("{")]
    (out/"events.jsonl.gz").write_bytes(gzip.compress(log.encode(),mtime=0))
    tid=next((x.get("thread_id") for x in events if x["type"]=="thread.started"),None)
    items=[x["item"] for x in events if x["type"]=="item.completed"]
    receipt={"status":state,"cli_exit":proc.returncode,"seconds":seconds,"limit_seconds":LIMIT,"thread":tid,
             "command":cmd,"command_version":subprocess.check_output([CLI,"--version"],text=True).strip(),
             "turn_usage":next((e.get("usage") for e in reversed(events) if e["type"]=="turn.completed"),None),
             "startup_and_usage":audit(tid,app,prompt),"input_files":inputs,"prompt_sha256":sha(out/"prompt.txt"),
             "guidance_inventory_sha256":sha(out/"guidance-files.json"),"tool_items":[
                 {**{k:i[k] for k in ("type","command","exit_code","tool","receiver_thread_ids") if k in i},
                  "output_bytes":len(i.get("aggregated_output","").encode()) if "aggregated_output" in i else None}
                 for i in items if i["type"] not in ("agent_message","reasoning")],
             "stderr_warnings":sorted(set(x.split(" WARN ")[-1][:300] for x in err.splitlines() if " WARN " in x))[:8]}
    if (out/"answer.json").is_file() and (out/"answer.json").stat().st_size:
        receipt["answer_sha256"]=sha(out/"answer.json")
    dump(out/"receipt.json",receipt)
    print(case,arm,state,seconds,flush=True)

def replay(dest,results):
    for case in CASES:
        for arm in ARMS:
            out=results/(case+"-"+arm)
            if not (out/"answer.json").is_file():
                continue
            app=dest/out.name
            if app.exists():
                raise FileExistsError(app)
            app_input(app,case)
            record=json.loads((out/"receipt.json").read_text())
            if inventory(app)!=record["input_files"] or sha(out/"answer.json")!=record["answer_sha256"]:
                raise ValueError("replay inputs changed")
            apply_files(app,json.loads((out/"answer.json").read_text()))

if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("action",choices=("generate","replay"))
    p.add_argument("destination",type=Path)
    p.add_argument("--results",type=Path,default=HERE/"results")
    args=p.parse_args()
    if args.action=="generate":
        with ThreadPoolExecutor(max_workers=4) as pool:
            list(pool.map(lambda job:generate(*job,args.destination.resolve()),[(c,a) for c in CASES for a in ARMS]))
    else:
        replay(args.destination,args.results)
