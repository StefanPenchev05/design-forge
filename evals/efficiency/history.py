"""Reconcile historical lead receipts. Optional local response records supply invocation counts."""
import argparse
import json
from pathlib import Path
from pilot import HERE, INTEGRATED, REPO, dump, trace_stats


def read(path):
    return json.loads(path.read_text())


def measured(thread):
    trace = trace_stats(thread)
    return trace["model_invocations_observed"] if trace else None


def extract(path, usage, thread, seconds, shell_count, shell_bytes, tools, returned, children):
    separate = None if children is None else [
        {"role":c["role"], "thread":c["thread"], "usage":c["usage"], "seconds":c["duration_ms"]/1000 if c.get("duration_ms") is not None else None,
         "model_invocations_observed":measured(c["thread"]), "tool_calls":len(c["calls"]),
         "tool_return_text_bytes":c["returned_text_bytes"]} for c in children]
    return {"receipt":str(path.relative_to(REPO)), "thread":thread, "usage":usage,
            "uncached_input":usage["input_tokens"]-usage["cached_input_tokens"], "seconds":seconds,
            "model_invocations_observed":measured(thread), "shell_commands":shell_count,
            "shell_output_bytes":shell_bytes, "tool_calls":tools, "tool_return_text_bytes":returned,
            "children":separate}


def collect():
    six,seven=[],[]
    telemetry=read(INTEGRATED / "results/telemetry.json")
    for run,t in telemetry.items():
        path=INTEGRATED / "results" / run / "receipt.json"
        r=read(path)
        assert r["turn_usage"]==t["lead_tokens"]
        six.append(extract(path,r["turn_usage"],r["thread"],r["seconds"],t["lead_shell_commands"],
                           t["lead_shell_output_bytes"],t["lead_model_tool_calls"],
                           t["lead_tool_return_text_bytes"],t["child_sessions"]))
    for path in sorted((HERE.parent/"architecture/decisions/runs/pilot").glob("*/receipt.json")):
        r=read(path)
        seven.append(extract(path,r["completed_usage"],r["thread"],r["elapsed_seconds"],len(r["shell"]),
                             r["shell_output_bytes"],len(r["startup"]["calls"]),
                             r["tool_return_text_bytes"],r["child_sessions"]))
    path=HERE.parent/"architecture/recruitment/run/receipt.json"
    r=read(path)
    seven.append(extract(path,r["lead_tokens"],r["thread"],r["lead_seconds"],len(r["shell_commands"]),
                         r["shell_output_bytes"],len(r["startup_audit"]["calls"]),
                         r["tool_return_text_bytes"],r["child_sessions"]))
    return {"part6":six, "part7":seven, "monetary_cost":None,
            "invocations_method":"Distinct host token_usage_record response IDs for this session after its own task_started. Unknown where trace unavailable.",
            "wall_clock":"Elapsed seconds per lead. These were multiple independent or concurrent sessions. No comparable cross-phase makespan."}


if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("destination",type=Path)
    dump(p.parse_args().destination,collect())
