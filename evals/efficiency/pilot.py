"""Generate and independently replay controlled source deliveries from two Git skill trees."""
import argparse
from collections import Counter
import gzip
import io
import json
import os
from pathlib import Path
import shutil
import signal
import subprocess
import sys
import tarfile
import tempfile
import time

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[1]
INTEGRATED = REPO / "evals/integrated"
sys.path.insert(0, str(INTEGRATED))
from cli import CLI, COMMAND
from inputs import dump, sha, starter
from run import SCHEMA, audit, inventory, session_path
from telemetry import extract_children, own_turn, output_size, references, rows

BASE = "ff68355f2125ee103bd50fda424d78fdf0be5a6b"
LIMIT = 600


def git(*args):
    return subprocess.check_output(["git", *args], cwd=REPO)


def consumer(app, case):
    starter(app)
    template = HERE / "consumer"
    shutil.copytree(template / "tests", app / "tests")
    shutil.copyfile(template / "playwright.config.ts", app / "playwright.config.ts")
    if case == "C":
        shutil.copytree(INTEGRATED / "plates", app / "public/plates")
        shutil.copyfile(INTEGRATED / "briefs/editorial.md", app / "curatorial-brief.md")
    else:
        shutil.copytree(template / "src", app / "src", dirs_exist_ok=True)
    if case == "E":
        note = app / ".ui-architect/context.md"
        note.parent.mkdir()
        shutil.copyfile(HERE / "context-input.txt", note)


def prompt_for(case):
    return (HERE / "common.txt").read_text() + "\n" + (HERE / "cases" / f"{case}.md").read_text()


def trace_stats(tid):
    path = session_path(tid)
    if not path:
        return None
    own = own_turn(rows(path))
    responses = {e["payload"]["response_id"]:e["payload"]["usage"] for e in own
                 if e["type"] == "token_usage_record" and e["payload"].get("thread_id") == tid}
    returns = [e["payload"] for e in own if e["type"] == "response_item" and
               e["payload"].get("type") in ("function_call_output", "custom_tool_call_output")]
    return {"response_usage": list(responses.values()) if responses else None,
            "model_invocations_observed": len(responses) if responses else None,
            "model_tool_output_bytes": sum(output_size(p) for p in returns)}


def run(case, commit, effort, out):
    out.mkdir(parents=True)
    commit = git("rev-parse", commit + "^{commit}").decode().strip()
    tree = git("rev-parse", commit + ":skills/ui-architect").decode().strip()
    with tempfile.TemporaryDirectory(prefix="press-pilot-") as directory:
        app = Path(directory).resolve()
        consumer(app, case)
        initial = inventory(app)
        subprocess.run(["npm", "ci", "--strict-peer-deps", "--no-audit", "--no-fund"],
                       cwd=app, check=True, stdout=subprocess.DEVNULL)
        with tarfile.open(fileobj=io.BytesIO(git("archive", tree))) as tape:
            tape.extractall(app / "guidance", filter="data")
        dump(app / "delivery-schema.json", SCHEMA)
        prompt = prompt_for(case)
        (out / "prompt.txt").write_text(prompt)
        command = [f'model_reasoning_effort="{effort}"' if arg.startswith("model_reasoning_effort=") else arg
                   for arg in COMMAND]
        command.extend(["--output-schema", str(app / "delivery-schema.json"), "-o", str(out / "answer.json"), "-"])
        started = time.time()
        proc = subprocess.Popen(command, cwd=app, text=True, start_new_session=True,
                                stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        try:
            log, stderr = proc.communicate(prompt, timeout=LIMIT)
            status = "completed" if proc.returncode == 0 else "cli-error"
        except subprocess.TimeoutExpired:
            os.killpg(proc.pid, signal.SIGTERM)
            log, stderr = proc.communicate()
            status = "time-limit"
        ended = time.time()
        (out / "events.jsonl.gz").write_bytes(gzip.compress(log.encode(), mtime=0))
        events = [json.loads(line) for line in log.splitlines() if line.startswith("{")]
        tid = next((e["thread_id"] for e in events if e["type"] == "thread.started"), None)
        usage = next((e.get("usage") for e in reversed(events) if e["type"] == "turn.completed"), None)
        items = [e["item"] for e in events if e["type"] == "item.completed"]
        shell = [{"command": item["command"], "exit": item.get("exit_code"),
                  "output_bytes": len(item["aggregated_output"].encode())}
                 for item in items if item["type"] == "command_execution"]
        children = extract_children(tid) if tid else None
        for child in children or []:
            child["trace"] = trace_stats(child["thread"])
        read_mentions = references([s["command"] for s in shell])
        answer = out / "answer.json"
        dump(out / "receipt.json", {
            "case":case, "commit":commit, "skill_tree":tree, "effort":effort, "status":status,
            "exit":proc.returncode, "thread":tid, "started_unix":started, "ended_unix":ended,
            "seconds":round(ended-started, 2), "timeout_s":LIMIT, "command":command,
            "cli_version":subprocess.check_output([CLI,"--version"],text=True).strip(),
            "prompt_sha256":sha(out / "prompt.txt"), "schema_sha256":sha(app / "delivery-schema.json"),
            "source_inputs":initial, "events_sha256":sha(out / "events.jsonl.gz"),
            "answer_sha256":sha(answer) if answer.is_file() else None,
            "tokens":usage, "trace":trace_stats(tid), "children":children, "startup":audit(tid, app, prompt),
            "shell":shell, "shell_output_bytes":sum(s["output_bytes"] for s in shell),
            "reference_mentions":read_mentions, "repeated_mentions":dict((k,v) for k,v in Counter(read_mentions).items() if v>1),
            "render_repair_cycles":0, "stderr_bytes":len(stderr.encode()),
            "diagnostics":[s[-250:] for s in stderr.splitlines() if " WARN " in s][:5],
        })
        print(case, effort, status, round(ended-started,2), flush=True)


def apply_answer(app, run_dir):
    receipt = json.loads((run_dir / "receipt.json").read_text())
    consumer(app, receipt["case"])
    if receipt["source_inputs"] != inventory(app) or receipt["answer_sha256"] != sha(run_dir / "answer.json"):
        raise ValueError("Initial consumer or delivered source differs from the receipt")
    seen = set()
    for entry in json.loads((run_dir / "answer.json").read_text())["files"]:
        path = Path(entry["path"])
        if (path.is_absolute() or ".." in path.parts or path in seen or
            not (str(path) == "index.html" or (path.parts[0] == "src" and path.suffix in {".ts",".tsx",".css"}))):
            raise ValueError(f"Unexpected delivered path: {path}")
        seen.add(path)
        (app / path).parent.mkdir(parents=True, exist_ok=True)
        (app / path).write_text(entry["contents"])


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("case", choices="ABCE")
    parser.add_argument("commit")
    parser.add_argument("result", type=Path)
    parser.add_argument("--effort", choices=("low","medium"), default="medium")
    args = parser.parse_args()
    run(args.case,args.commit,args.effort,args.result.resolve())
