"""Summarize measured parent and child usage without importing private chat history."""
from collections import Counter
import gzip
import json
from pathlib import Path
import re
from inputs import HERE,dump
from run import session_path

def rows(path):
    return [json.loads(l) for l in path.read_text().splitlines()]

def references(commands):
    reads=[]
    for cmd in commands:
        # Count explicitly named guidance files opened for content, not directory listings.
        if not re.search(r'\b(cat|head|sed|tail|rg)\b',cmd) or 'rg --files' in cmd and 'cat ' not in cmd:
            continue
        for match in re.finditer(r'guidance/((?:[\w/.-]+/)?)(\{[\w,-]+\}|[\w.-]+)(\.md)\b',cmd):
            prefix,name,ext=match.groups()
            reads.extend(prefix+n+ext for n in name.strip('{}').split(','))
    return reads

def output_size(payload):
    value=payload.get("output")
    if isinstance(value,str):
        return len(value.encode())
    if isinstance(value,list):
        return sum(len(x.get("text","").encode()) for x in value if isinstance(x,dict))
    return 0

def own_turn(events):
    # A fork's initial history precedes a second task_started event. Exclude that copy.
    index=max((i for i,e in enumerate(events) if e["type"]=="event_msg" and e["payload"].get("type")=="task_started"),default=0)
    return events[index:]

def child_source(p):
    source=p.get("source")
    return source.get("subagent",{}).get("thread_spawn",{}) if isinstance(source,dict) else {}

def extract_children(tid):
    file=session_path(tid)
    if not file:return None
    children=[]
    for f in file.parent.glob("*.jsonl"):
        with f.open() as stream:
            meta=[json.loads(line) for _,line in zip(range(3),stream)]
        found=next((x["payload"] for x in meta if x["type"]=="session_meta" and child_source(x["payload"]).get("parent_thread_id")==tid),None)
        if not found:continue
        record=own_turn(rows(f)); usage=None; final={}; calls=[];reads=[];total_bytes=0;ctx={}
        for e in record:
            p=e["payload"]; typ=p.get("type")
            if e["type"]=="turn_context":
                ctx={k:p.get(k) for k in ("cwd","model","effort","sandbox_policy","approval_policy")}
            if typ=="token_count" and p.get("info"):usage=p["info"].get("total_token_usage")
            if typ=="task_complete":final={k:p.get(k) for k in ("duration_ms","last_agent_message","started_at","completed_at")}
            if e["type"]=="response_item":
                if typ in ("function_call","custom_tool_call"):
                    calls.append(p.get("name"))
                    if typ=="custom_tool_call":reads.extend(references([p.get("input","")]))
                if typ in ("function_call_output","custom_tool_call_output"):total_bytes+=output_size(p)
        children.append({"role":child_source(found).get("agent_path"),"thread":found["id"],"usage":usage,
                         "calls":calls,"returned_text_bytes":total_bytes,"reference_read_mentions":reads,"turn":ctx,**final})
    return sorted(children,key=lambda x:x.get("started_at") or 0)

def collect():
    records={}
    for path in sorted((HERE/"results").glob("*/receipt.json")):
        r=json.loads(path.read_text())
        commands=[c for c in r["tool_items"] if c.get("command")]
        reads=references([c["command"] for c in commands])
        trace=session_path(r["thread"])
        text_bytes=sum(output_size(e["payload"]) for e in own_turn(rows(trace)) if e["type"]=="response_item" and e["payload"].get("type") in ("function_call_output","custom_tool_call_output")) if trace else None
        record={"thread":r["thread"],"lead_elapsed_s":r["seconds"],"lead_tokens":r["turn_usage"],
                "lead_model_tool_calls":len(r["startup_and_usage"]["calls"]),"lead_shell_commands":len(commands),
                "lead_shell_output_bytes":sum(c["output_bytes"] for c in commands),"lead_tool_return_text_bytes":text_bytes,
                "reference_read_mentions":reads,"repeat_mentions":{k:v for k,v in Counter(reads).items() if v>1},
                "completed_render_repair_cycles":0,"child_sessions":extract_children(r["thread"])}
        records[path.parent.name]=record
    dump(HERE/"results/telemetry.json",records)

if __name__=="__main__":
    collect()
