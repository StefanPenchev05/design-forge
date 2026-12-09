"""Install a frozen skill into fresh consumers, run registered decisions and verify retained evidence."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import gzip
import hashlib
import io
import json
import os
from pathlib import Path
import re
import shutil
import signal
import subprocess
import tarfile
import tempfile
import time

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[2]
INSTALL = Path(".agents/skills/ui-architect")
PROTOCOL = json.loads((HERE / "protocol.json").read_text())
CLI = os.environ.get("CODEX_BIN") or shutil.which("codex") or "/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex"
TARGETS = ("ui-architect", "imagegen")


def digest(data):
    return hashlib.sha256(data).hexdigest()


def read(path):
    return json.loads(path.read_text())


def dump(path, obj):
    path.write_text(json.dumps(obj, indent=2, ensure_ascii=False) + "\n")


def git(*args):
    return subprocess.check_output(["git", *args], cwd=REPO)


def unpack(tree, directory):
    directory.mkdir(parents=True, exist_ok=True)
    with tarfile.open(fileobj=io.BytesIO(git("archive", tree))) as tape:
        tape.extractall(directory, filter="data")


def inventory(root):
    return {p.relative_to(root).as_posix(): digest(p.read_bytes()) for p in sorted(root.rglob("*"))
            if p.is_file() and ".git" not in p.relative_to(root).parts}


def verify_inputs():
    files = read(HERE / "registration.json")["inputs_sha256"]
    expected = {"common.txt", "protocol.json", "rubric.md", *("cases/" + c + ".md" for c in PROTOCOL["cases"])}
    expected.update(p.relative_to(HERE).as_posix() for folder in ("consumer", "materials")
                    for p in (HERE / folder).rglob("*") if p.is_file())
    if set(files) != expected or any(digest((HERE / p).read_bytes()) != sha for p, sha in files.items()):
        raise ValueError("The registered decision inputs differ")


def stage(app, case, tree):
    subprocess.run(["git", "init", "--quiet", str(app)], check=True)
    source = PROTOCOL["consumer_sources"].get(case)
    if source == "consumer_fixture":
        unpack(git("rev-parse", PROTOCOL["consumer_base"] + ":" + PROTOCOL["consumer_fixture"]).decode().strip(), app)
    elif source:
        shutil.copytree(HERE / source, app, dirs_exist_ok=True)
    shutil.copyfile(HERE / "cases" / (case + ".md"), app / "inspection.md")
    if (app / ".agents").exists() or (app / "AGENTS.md").exists():
        raise ValueError("Expected a fresh consumer")
    inputs = inventory(app)
    unpack(tree, app / INSTALL)
    return inputs


def locations(app):
    entries = {"package/" + p.relative_to(app / INSTALL).as_posix(): p
               for p in [app / INSTALL / "SKILL.md", *(app / INSTALL / "references").rglob("*.md")]}
    external = Path.home() / ".codex/skills/.system/imagegen"
    for name in ("SKILL.md", "references/prompting.md", "references/sample-prompts.md"):
        if (external / name).is_file():
            entries["host/imagegen/" + name] = external / name
    return entries


def clean(text, app):
    return text.replace(str(app), "<consumer>").replace(str(Path.home()), "~")


def catalog(rows, app, prompt, entries):
    result = {"prompt_found": False, "catalog": [], "skill_content_injections": [], "turn": {},
              "tool_return_text_bytes": 0, "model_tool_calls": [], "child_count_observed": 0}
    seen = set()
    for row in rows:
        p = row.get("payload", {})
        if row["type"] == "turn_context":
            result["turn"] = {"cwd_matches": Path(p["cwd"]).resolve() == app,
                              "model": p.get("model"), "effort": p.get("effort"),
                              "sandbox": p.get("sandbox_policy", {}).get("type"), "approval": p.get("approval_policy")}
        if row["type"] == "event_msg" and p.get("new_agent_thread_id"):
            seen.add(p["new_agent_thread_id"])
        if row["type"] != "response_item":
            continue
        if p.get("type") in ("function_call", "custom_tool_call", "web_search_call"):
            result["model_tool_calls"].append(p.get("name", p["type"]))
        if p.get("type") in ("function_call_output", "custom_tool_call_output"):
            out = p.get("output")
            s = out if isinstance(out, str) else "".join(x.get("text", "") for x in out or [] if isinstance(x, dict))
            result["tool_return_text_bytes"] += len(s.encode())
        if p.get("role") not in ("system", "developer", "user"):
            continue
        s = "\n".join(x.get("text", "") for x in p.get("content", []))
        is_prompt = prompt.strip() in s
        # The startup catalog has used both direct paths and an alias-to-root table.
        aliases = dict(re.findall(r"(?m)^\s*-\s*`(r\d+)`\s*=\s*`([^`]+)`", s))
        for name in TARGETS:
            pattern = r"(?m)^\s*-\s+(?:[\w.-]+:)?" + name + r"\s*:[^\n]*?\(file:\s*([^)\n]+)\)"
            for match in re.finditer(pattern, s):
                path = match[1].strip()
                first, _, rest = path.partition("/")
                if first in aliases:
                    path = str(Path(aliases[first]) / rest)
                result["catalog"].append({"name": name, "locator": clean(path, app),
                                          "before_request": not (result["prompt_found"] or is_prompt)})
        for key in ("package/SKILL.md", "host/imagegen/SKILL.md"):
            path = entries.get(key)
            if path and path.read_text().strip() in s:
                result["skill_content_injections"].append({"locator": key, "sha256": digest(path.read_bytes())})
        result["prompt_found"] |= is_prompt
    result["child_count_observed"] = len(seen)
    return result


def summarize(events, app, entries):
    files = {key: (digest(path.read_bytes()), {line.strip() for line in path.read_text().splitlines()
                                                if len(line.strip()) > 35}) for key, path in entries.items()}
    for event in events:
        item = event.get("item", {})
        e = {"event": event["type"]}
        if event["type"] == "item.completed":
            e["item"] = item["type"]
            if item["type"] == "command_execution":
                cmd = item["command"]
                output = item.get("aggregated_output", "")
                e.update(exit=item.get("exit_code"), command_sha256=digest(cmd.encode()),
                         output_sha256=digest(output.encode()), output_bytes=len(output.encode()))
                # Never export shell output. Large/inline commands are identified by their digest.
                if len(cmd) < 800 and "\n" not in cmd and not re.search(r"auth\.json|config\.toml|\.codex/sessions|api[_-]?key", cmd, re.I):
                    e["command"] = clean(cmd, app)
                lines = {line.strip() for line in output.splitlines()}
                e["read_content"] = [{"locator": k, "sha256": sha, "matching_long_lines": len(matches)}
                                     for k, (sha, known) in files.items() if len(matches := (known & lines)) >= 2]
            elif item["type"] == "mcp_tool_call":
                e.update(tool=item.get("tool"), server=item.get("server"))
            elif item["type"] == "agent_message":
                e["text_sha256"] = digest(item.get("text", "").encode())
        elif event["type"] == "turn.completed":
            e["usage"] = event["usage"]
        elif event["type"] == "thread.started":
            e["thread"] = event["thread_id"]
        yield e


def execute(out, case, tree):
    out.mkdir()
    with tempfile.TemporaryDirectory(prefix="ui-decision-") as directory:
        app = Path(directory).resolve()
        source = stage(app, case, tree)
        before = inventory(app)
        entries = locations(app)
        prompt = (HERE / "common.txt").read_text()
        (out / "prompt.txt").write_text(prompt)
        command = [CLI, "exec", "--ignore-user-config", "-m", PROTOCOL["model"], "-c",
                   'model_reasoning_effort="' + PROTOCOL["effort"] + '"', "--json", "-o", str(out / "answer.txt"), "-"]
        start = time.time()
        proc = subprocess.Popen(command, cwd=app, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.PIPE,
                                start_new_session=True)
        try:
            stdout, stderr = proc.communicate(prompt.encode(), timeout=PROTOCOL["limit_seconds"])
            status = "completed" if proc.returncode == 0 else "cli-error"
        except subprocess.TimeoutExpired:
            os.killpg(proc.pid, signal.SIGTERM)
            stdout, stderr = proc.communicate()
            status = "time-limit"
        end = time.time()
        raw = [json.loads(l) for l in stdout.splitlines() if l.startswith(b"{")]
        events = list(summarize(raw, app, entries))
        stream = "\n".join(json.dumps(e) for e in events) + "\n"
        (out / "events.jsonl.gz").write_bytes(gzip.compress(stream.encode(), mtime=0))
        thread = next((e["thread"] for e in events if "thread" in e), None)
        trace = next((Path.home() / ".codex/sessions").glob("*/*/*/*" + thread + ".jsonl"), None) if thread else None
        startup = catalog((json.loads(l) for l in trace.read_text().splitlines()), app, prompt, entries) if trace else None
        answer = out / "answer.txt"
        dump(out / "receipt.json", {
            "case": case, "status": status, "exit": proc.returncode, "thread": thread, "start_unix": start,
            "seconds": round(end - start, 2), "command": ["codex" if n == 0 else "<result>/answer.txt" if arg == str(answer) else arg
                                                          for n, arg in enumerate(command)],
            "source": source, "installed_inventory_sha256": digest(json.dumps(inventory(app / INSTALL), sort_keys=True).encode()),
            "unchanged": before == inventory(app), "prompt_sha256": digest(prompt.encode()),
            "answer_sha256": digest(answer.read_bytes()) if answer.exists() else None, "events_sha256": digest((out / "events.jsonl.gz").read_bytes()),
            "raw_stdout_bytes": len(stdout), "raw_stdout_sha256": digest(stdout), "stderr_bytes": len(stderr),
            "stderr_sha256": digest(stderr), "trace": startup
        })
        print(case, status, round(end-start, 2), flush=True)


def run(snapshot, result):
    commit = git("rev-parse", snapshot + "^{commit}").decode().strip()
    tree = git("rev-parse", commit + ":skills/ui-architect").decode().strip()
    result.mkdir(parents=True, exist_ok=False)
    with tempfile.TemporaryDirectory() as directory:
        unpack(tree, Path(directory))
        dump(result / "package-files.json", inventory(Path(directory)))
    dump(result / "run.json", {"commit": commit, "skill_tree": tree, "selected": PROTOCOL["selected"],
                               "cli_version": subprocess.check_output([CLI, "--version"], text=True).strip(),
                               "runner_sha256": digest(Path(__file__).read_bytes()),
                               "registration_sha256": digest((HERE / "registration.json").read_bytes()),
                               "package_manifest_sha256": digest((result / "package-files.json").read_bytes())})
    with ThreadPoolExecutor(max_workers=PROTOCOL["max_concurrent"]) as pool:
        list(pool.map(lambda case: execute(result / case, case, tree), PROTOCOL["selected"]))


def verify(result):
    run_info = read(result / "run.json")
    tree = git("rev-parse", run_info["commit"] + ":skills/ui-architect").decode().strip()
    assert tree == run_info["skill_tree"]
    assert run_info["selected"] == PROTOCOL["selected"]
    assert run_info["registration_sha256"] == digest((HERE / "registration.json").read_bytes())
    assert run_info["package_manifest_sha256"] == digest((result / "package-files.json").read_bytes())
    files = read(result / "package-files.json")
    for case in run_info["selected"]:
        folder = result / case
        receipt = read(folder / "receipt.json")
        with tempfile.TemporaryDirectory() as directory:
            app = Path(directory)
            assert receipt["source"] == stage(app, case, tree)
            assert inventory(app / INSTALL) == files
        assert receipt["installed_inventory_sha256"] == digest(json.dumps(files, sort_keys=True).encode())
        assert receipt["unchanged"]
        assert (folder / "prompt.txt").read_bytes() == (HERE / "common.txt").read_bytes()
        assert receipt["prompt_sha256"] == digest((folder / "prompt.txt").read_bytes())
        assert receipt["events_sha256"] == digest((folder / "events.jsonl.gz").read_bytes())
        events = [json.loads(l) for l in gzip.open(folder / "events.jsonl.gz", "rt")]
        assert receipt["thread"] == next((e["thread"] for e in events if "thread" in e), None)
        if receipt["status"] == "completed":
            assert receipt["exit"] == 0 and any(e["event"] == "turn.completed" for e in events)
            assert receipt["answer_sha256"] == digest((folder / "answer.txt").read_bytes())
            assert any(e.get("text_sha256") == digest((folder / "answer.txt").read_text().rstrip("\n").encode()) for e in events)
    print(f"Verified {len(files)} frozen package files, ten registered inputs and {len(run_info['selected'])} first attempts.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=("preflight", "run", "verify"))
    parser.add_argument("--snapshot")
    parser.add_argument("--result", type=Path)
    args = parser.parse_args()
    verify_inputs()
    if args.action == "run":
        if not (args.result and args.snapshot):
            parser.error("run requires --result and --snapshot")
        run(args.snapshot, args.result.resolve())
    elif args.action == "verify":
        if not args.result:
            parser.error("verify requires --result")
        verify(args.result.resolve())
    else:
        print("Ten cases, selected subset, review criteria and consumer inputs match registration.")
