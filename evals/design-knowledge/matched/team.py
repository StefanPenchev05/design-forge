"""Retain creative-role receipts without exporting host instructions or other sessions."""
from pathlib import Path
import sys

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "efficiency"))
from handoffs import inspect
from pilot import dump, own_turn, rows, session_path
from metrics import read


def capture(run):
    receipt = read(run / "receipt.json")
    record = inspect(run)
    record["child_shell"] = {}
    for child in receipt["children"] or []:
        commands = []
        for event in own_turn(rows(session_path(child["thread"]))):
            item = event["payload"].get("item", {})
            if event["type"] == "event_msg" and item.get("type") == "CommandExecution":
                commands.append({
                    "command": item["command"][-1],
                    "exit": item["exit_code"],
                    "output_bytes": len(item["aggregated_output"].encode()),
                })
        record["child_shell"][child["thread"]] = commands
    return record


if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("run", type=Path)
    parser.add_argument("out", type=Path)
    args = parser.parse_args()
    dump(args.out, capture(args.run))
