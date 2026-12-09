"""Reproduce the full-skill recruitment repeat using the retained Part 6 harness."""
import argparse
from collections import Counter
import gzip
import io
import json
import os
from pathlib import Path
import platform
import signal
import subprocess
import sys
import tarfile
import tempfile
import time

HERE = Path(__file__).resolve().parent
INTEGRATED = HERE.parents[1] / "integrated"
BASELINE = INTEGRATED / "results/recruitment-D"
sys.path.insert(0, str(INTEGRATED))
from cli import CLI, COMMAND
from inputs import REPO, dump, sha
from run import LIMIT, SCHEMA, app_input, apply_files, audit, inventory, session_path
from telemetry import extract_children, output_size, own_turn, references, rows


def git(*args):
    return subprocess.check_output(["git", *args], cwd=REPO)


def measure(cmd, cwd):
    proc = subprocess.run(cmd, cwd=cwd, text=True, capture_output=True)
    return {"command": [str(x) for x in cmd], "exit": proc.returncode, "log": proc.stdout + proc.stderr}


def baseline_files(app):
    app_input(app, "recruitment")
    baseline = json.loads((BASELINE / "receipt.json").read_text())
    if inventory(app) != baseline["input_files"]:
        raise ValueError("The starter differs from the original Full D input.")
    return baseline


def generate(commit, tree, out):
    if git("rev-parse", commit + ":skills/ui-architect").decode().strip() != tree:
        raise ValueError("The requested skill tree does not belong to this commit.")
    out.mkdir(parents=True)
    app = Path(tempfile.mkdtemp(prefix="part7-recruitment-input-")).resolve()
    old = baseline_files(app)
    subprocess.run(["npm", "ci", "--no-audit", "--no-fund"], cwd=app, check=True)
    guidance = app / "guidance"
    guidance.mkdir()
    with tarfile.open(fileobj=io.BytesIO(git("archive", tree))) as archive:
        archive.extractall(guidance, filter="data")
    dump(out / "guidance-files.json", inventory(guidance))
    schema = app / "delivery-schema.json"
    dump(schema, SCHEMA)
    prompt_path = out / "prompt.txt"
    prompt_path.write_bytes((BASELINE / "prompt.txt").read_bytes())
    if sha(prompt_path) != old["prompt_sha256"] or COMMAND[1:] != old["command"][1:old["command"].index("--output-schema")]:
        raise ValueError("The matched prompt or CLI settings changed.")
    cmd = [*COMMAND, "--output-schema", str(schema), "-o", str(out / "answer.json"), "-"]
    start = time.monotonic()
    proc = subprocess.Popen(cmd, cwd=app, stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                            stderr=subprocess.PIPE, text=True, start_new_session=True)
    try:
        log, stderr = proc.communicate(prompt_path.read_text(), timeout=LIMIT)
        state = "completed" if proc.returncode == 0 else "cli-error"
    except subprocess.TimeoutExpired:
        os.killpg(proc.pid, signal.SIGTERM)
        log, stderr = proc.communicate()
        state = "time-limit"
    seconds = round(time.monotonic() - start, 2)
    events = [json.loads(line) for line in log.splitlines() if line.startswith("{")]
    (out / "events.jsonl.gz").write_bytes(gzip.compress(log.encode(), mtime=0))
    thread = next((e["thread_id"] for e in events if e["type"] == "thread.started"), None)
    usage = next((e.get("usage") for e in reversed(events) if e["type"] == "turn.completed"), None)
    items = [e["item"] for e in events if e["type"] == "item.completed"]
    shells = [{"command": item["command"], "exit": item.get("exit_code"),
               "output_bytes": len(item["aggregated_output"].encode())}
              for item in items if item["type"] == "command_execution"]
    startup = audit(thread, app, prompt_path.read_text())
    trace = session_path(thread)
    tool_bytes = (sum(output_size(e["payload"]) for e in own_turn(rows(trace))
                      if e["type"] == "response_item" and e["payload"].get("type")
                      in ("function_call_output", "custom_tool_call_output")) if trace else None)
    read_files = references([item["command"] for item in shells])
    answer = out / "answer.json"
    receipt = {"status": state, "cli_exit": proc.returncode, "lead_seconds": seconds, "limit_seconds": LIMIT,
               "thread": thread, "command": cmd, "version": subprocess.check_output([CLI, "--version"], text=True).strip(),
               "host": platform.platform(), "architecture": platform.machine(),
               "node": subprocess.check_output(["node", "--version"], text=True).strip(),
               "npm": subprocess.check_output(["npm", "--version"], text=True).strip(),
               "baseline_commit": "00b964f9d8a3cb844ff9fbc0bef5417df41410c7",
               "skill_commit": commit, "skill_tree": tree, "guidance_inventory_sha256": sha(out / "guidance-files.json"),
               "input_files": old["input_files"], "response_schema_sha256": sha(schema),
               "prompt_sha256": sha(prompt_path), "answer_sha256": sha(answer) if answer.is_file() else None,
               "protocol_sha256": sha(HERE / "protocol.md"), "runner_sha256": sha(Path(__file__)),
               "lead_tokens": usage, "startup_audit": startup, "shell_commands": shells,
               "shell_output_bytes": sum(item["output_bytes"] for item in shells), "tool_return_text_bytes": tool_bytes,
               "reference_read_mentions": read_files, "repeat_mentions": {k:v for k,v in Counter(read_files).items() if v>1},
               "child_sessions": extract_children(thread) if trace else None,
               "generation_render_repair_cycles": 0, "generation_status": "source delivery",
               "warnings": sorted({s.split(" WARN ")[-1][:300] for s in stderr.splitlines() if " WARN " in s})[:8]}
    dump(out / "receipt.json", receipt)
    print(state, seconds, thread)


def review(run_dir, app, out):
    out.mkdir(parents=True)
    old = baseline_files(app)
    receipt = json.loads((run_dir / "receipt.json").read_text())
    answer = run_dir / "answer.json"
    if receipt["input_files"] != old["input_files"] or sha(answer) != receipt["answer_sha256"]:
        raise ValueError("Input or delivery hash mismatch.")
    apply_files(app, json.loads(answer.read_text()))
    dump(out / "replay-files.json", inventory(app))
    commands = []
    for cmd in (["npm", "ci", "--no-audit", "--no-fund"], ["npm", "run", "typecheck"], ["npm", "run", "build"]):
        commands.append(measure(cmd, app))
        if cmd[1] == "ci" and commands[-1]["exit"] != 0:
            break
    dump(out / "build.json", commands)
    if commands[0]["exit"] == 0:
        graph = measure(["node", HERE / "source-graph.mjs", app, out / "source-graph.json"], app)
        if graph["exit"]:
            dump(out / "source-graph-error.json", graph)
    if not all(c["exit"] == 0 for c in commands):
        print("Build gate failed, see build.json")
        return
    extras = [measure(["npm", "run", "lint"], app), measure(["npm", "ls", "--all"], app)]
    dump(out / "lint-and-peers.json", extras)
    records = []
    for script, args in [("reviewer.mjs", ["recruitment"]), ("supplement.mjs", []), ("inspect_controls.mjs", [])]:
        records.append(measure(["node", INTEGRATED / script, *args, app, out], app))
    records.append(measure(["node", HERE / "records.mjs", app, out / "records.json"], app))
    dump(out / "reviewer-receipts.json", records)
    print("Reviewed", [x["exit"] for x in records], flush=True)


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    modes = p.add_subparsers(dest="action", required=True)
    g = modes.add_parser("generate")
    g.add_argument("commit")
    g.add_argument("tree")
    g.add_argument("output", type=Path)
    r = modes.add_parser("review")
    r.add_argument("run", type=Path)
    r.add_argument("app", type=Path)
    r.add_argument("output", type=Path)
    a = p.parse_args()
    if a.action == "generate":
        generate(a.commit, a.tree, a.output.resolve())
    else:
        review(a.run.resolve(), a.app.resolve(), a.output.resolve())
