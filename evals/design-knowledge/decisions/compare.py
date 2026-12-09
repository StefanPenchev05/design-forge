"""Recompute the resource comparison from both retained sets of first decisions."""
import gzip
import json
from pathlib import Path

from run import digest, read

HERE = Path(__file__).resolve().parent


def resources(result):
    context = read(result / "run.json")
    assert context["runner_sha256"] == digest((HERE / "run.py").read_bytes())
    registered = read(HERE / "protocol.json")
    cases = {}
    for case in registered["selected"]:
        folder = result / case
        receipt = read(folder / "receipt.json")
        events = [json.loads(line) for line in gzip.open(folder / "events.jsonl.gz", "rt")]
        usage = next(e["usage"] for e in events if "usage" in e)
        shell = [e for e in events if e.get("item") == "command_execution"]
        trace = receipt["trace"]
        assert trace["prompt_found"] and trace["turn"]["cwd_matches"]
        assert trace["turn"]["model"] == registered["model"] and trace["turn"]["effort"] == registered["effort"]
        assert trace["turn"]["sandbox"] == "read-only"
        expected = read(result / "package-files.json")["SKILL.md"]
        entry_listed = any(c["name"] == "ui-architect" and c["before_request"] and
                           c["locator"] == "<consumer>/.agents/skills/ui-architect/SKILL.md" for c in trace["catalog"])
        injected = any(i["locator"] == "package/SKILL.md" and i["sha256"] == expected
                       for i in trace["skill_content_injections"])
        cases[case] = {
            "input": usage["input_tokens"], "cached_input": usage["cached_input_tokens"],
            "output": usage["output_tokens"], "reported_reasoning": usage["reasoning_output_tokens"],
            "catalog_entries_for_consumer": int(entry_listed), "leads_with_injected_entry": int(injected),
            "whole_entry_reads_returned_as_one_file": sum(e["output_sha256"] == expected for e in shell),
            "shell_commands": len(shell), "tool_calls": len(trace["model_tool_calls"]),
            "tool_text_bytes": trace["tool_return_text_bytes"], "elapsed_seconds": receipt["seconds"],
        }
    totals = {k: round(sum(c[k] for c in cases.values()), 2) for k in next(iter(cases.values()))}
    return {"by_case": cases, "totals": totals}


if __name__ == "__main__":
    print(json.dumps({arm: resources(HERE / "runs" / arm) for arm in ("pilot", "final")}, indent=2))
