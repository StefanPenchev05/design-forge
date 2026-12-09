"""Summarize measured counters and paired changes without assuming a missing counter is zero."""
import argparse
import json
from pathlib import Path
from pilot import HERE, dump

FIELDS = ("input", "cached", "uncached", "output", "reasoning")
ARCHIVE = HERE.parent / "architecture/decisions/runs/pilot/04-desk"


def read(path):
    return json.loads(path.read_text())


def usage(raw):
    if raw is None:
        return None
    return {"input":raw["input_tokens"], "cached":raw["cached_input_tokens"],
            "uncached":raw["input_tokens"]-raw["cached_input_tokens"],
            "output":raw["output_tokens"], "reasoning":raw.get("reasoning_output_tokens")}


def total(counters):
    if counters is None or any(c is None for c in counters):
        return None
    return {f:sum(c[f] for c in counters) if all(c.get(f) is not None for c in counters) else None for f in FIELDS}


def metrics(name, raw, children, invocations, tools, shell, output_bytes, text_bytes, references, seconds):
    child_counts = None if children is None else [usage(c.get("usage")) for c in children]
    lead = usage(raw)
    combined = total([lead,*child_counts]) if child_counts is not None else None
    return {"name":name, "lead":lead, "child_count":len(children) if children is not None else None,
            "children":total(child_counts), "inclusive":combined, "lead_model_invocations":invocations,
            "lead_tool_calls":tools, "shell_commands":len(shell), "shell_errors":sum(s["exit"]!=0 for s in shell),
            "shell_output_bytes":output_bytes, "tool_return_text_bytes":text_bytes,
            "explicit_ref_mentions":references, "lead_seconds":seconds}


def collect():
    sessions={}
    for path in sorted((HERE/"runs").glob("*/receipt.json")):
        r=read(path)
        key=path.parent.name
        sessions[key]=metrics(key,r["tokens"],r["children"],(r["trace"] or {}).get("model_invocations_observed"),
                              len(r["startup"]["calls"]),r["shell"],r["shell_output_bytes"],
                              (r["trace"] or {}).get("model_tool_output_bytes"),r["reference_mentions"],r["seconds"])
    old=next(r for r in read(HERE/"history.json")["part7"] if r["thread"]==read(ARCHIVE/"receipt.json")["thread"])
    current=HERE/"decision-repeat/04-desk"
    for arm,path,count in [("base",ARCHIVE,old["model_invocations_observed"]),
                           ("opt",current,read(current/"response-usage.json")["model_invocations_observed"])]:
        r=read(path/"receipt.json")
        key="D-"+arm
        sessions[key]=metrics(key,r["completed_usage"],r["child_sessions"],count,len(r["startup"]["calls"]),r["shell"],
                              r["shell_output_bytes"],r["tool_return_text_bytes"],
                              r["guidance_mentions_in_read_commands"],r["elapsed_seconds"])
    comparisons={}
    for case in "ABCDE":
        if case+"-opt" not in sessions or case+"-base" not in sessions: continue
        before,after=sessions[case+"-base"],sessions[case+"-opt"]
        groups={}
        for group in ("lead","inclusive"):
            b,a=before[group],after[group]
            groups[group]=None if b is None or a is None else {
                f:round(100*(b[f]-a[f])/b[f],2) if b.get(f) and a.get(f) is not None else None for f in FIELDS}
        comparisons[case]=groups
    followup={}
    for case in "BE":
        if case+"-final" not in sessions:
            continue
        after=sessions[case+"-final"]["inclusive"]
        for arm in ("base","opt"):
            before=sessions[case+"-"+arm]["inclusive"]
            if before is not None and after is not None:
                followup[f"{case}-final-vs-{arm}"]={
                    f:round(100*(before[f]-after[f])/before[f],2)
                    if before.get(f) and after.get(f) is not None else None for f in FIELDS}
    return {"sessions":sessions,"reduction_percent_baseline_minus_optimized_over_baseline":comparisons,
            "focused_followup_reductions":followup, "currency_cost":None,"human_preference":None}


if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("destination",type=Path)
    dump(p.parse_args().destination,collect())
