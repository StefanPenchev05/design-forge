"""Use the immutable Part 7 packet, prompt, environment, runner and elapsed limit."""
import argparse
from importlib.util import module_from_spec, spec_from_file_location
import json
from pathlib import Path
from pilot import HERE, dump, git, trace_stats

SOURCE = HERE.parent / "architecture/decisions"

if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("snapshot")
    p.add_argument("destination",type=Path)
    args=p.parse_args()
    spec=spec_from_file_location("part7_decision",SOURCE/"run.py")
    runner=module_from_spec(spec)
    spec.loader.exec_module(runner)
    assert runner.registration()==json.loads((SOURCE/"registration.json").read_text())
    target=args.destination.resolve()
    target.mkdir(parents=True)
    commit=git("rev-parse",args.snapshot+"^{commit}").decode().strip()
    tree=git("rev-parse",commit+":skills/ui-architect").decode().strip()
    runner.generate("04-desk",commit,tree,target)
    receipt=json.loads((target/"04-desk/receipt.json").read_text())
    dump(target/"04-desk/response-usage.json",trace_stats(receipt["thread"]))
