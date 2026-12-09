"""Capture context mode and duration for actual design handoffs, without exporting private transcripts."""
import argparse
import json
from pathlib import Path
from pilot import HERE, dump, own_turn, rows, session_path


def inspect(directory):
    receipt=json.loads((directory/"receipt.json").read_text())
    path=session_path(receipt["thread"])
    if path is None:
        return None
    calls=[]
    for event in own_turn(rows(path)):
        data=event["payload"]
        if event["type"]!="response_item" or data.get("name")!="spawn_agent":
            continue
        args=json.loads(data["arguments"])
        calls.append({"role":args.get("task_name"),"requested_history":args.get("fork_turns","host default"),
                      "model_override":args.get("model"),"effort_override":args.get("reasoning_effort")})
    children=[]
    for child in receipt["children"] or []:
        source=session_path(child["thread"])
        count=None
        if source:
            events=rows(source)
            starts=[i for i,e in enumerate(events) if e["type"]=="event_msg" and e["payload"].get("type")=="task_started"]
            # Inherited records can include parent turns before the child's own start.
            count=len(starts)
        children.append({"role":child["role"],"thread":child["thread"],"task_start_records_in_log":count,
                         "observed_model":child["turn"]["model"],"observed_effort":child["turn"]["effort"],
                         "duration_ms":child["duration_ms"],"started_at":child["started_at"],"completed_at":child["completed_at"]})
    return {"spawns":calls,"child_records":children}


if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("destination",type=Path)
    args=p.parse_args()
    dump(args.destination,{arm:inspect(HERE/"runs"/("C-"+arm)) for arm in ("base","opt")})
