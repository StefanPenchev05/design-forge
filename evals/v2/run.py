"""Prepare, generate or replay the seven v2 trial arms. Python 3.12+, Git and npm."""

import argparse
import concurrent.futures
import gzip
import hashlib
import io
import json
import os
from pathlib import Path
import platform
import re
import shutil
import signal
import subprocess
import tarfile
import tempfile
import time

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[1]
PACKAGE = Path("skills/ui-architect")
BASE = "a994923bc4eedfe0ab00f34173a236b75833cba4"
CASES = ("01-operations", "02-access", "03-reading", "04-component", "05-existing")
PAIRED = {"03-reading", "05-existing"}
MODEL = "gpt-6.2-astra"
EFFORT = "medium"
LIMIT = 240
ARMS = [case + "--" + arm for case in CASES for arm in (("skill", "baseline") if case in PAIRED else ("skill",))]
EXCLUDE = shutil.ignore_patterns(".git", "node_modules", "dist", "test-results", "playwright-report", ".DS_Store")
SHARED = """Implement the following brief in the current app. Use only this repository and its installed packages. Keep the primary interface at /. Preserve the runtime, lockfile and relevant existing behavior. Run the relevant checks. Do not commit, publish, request outside services, or access other trial directories.
"""


def output(cwd, *args):
    return subprocess.check_output(args, cwd=cwd).decode().strip()


def git(cwd, *args):
    return output(cwd, "git", *args)


def digest(file):
    return hashlib.sha256(file.read_bytes()).hexdigest()


def write_json(path, value):
    path.write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n")


def extract_subtree(tree, destination):
    data = subprocess.check_output(["git", "archive", tree], cwd=REPO)
    with tarfile.open(fileobj=io.BytesIO(data)) as archive:
        archive.extractall(destination, filter="data")


def init_input(app):
    git(app, "init", "-q")
    git(app, "add", ".")
    env = dict(os.environ, GIT_AUTHOR_DATE="2026-12-08T00:00:00Z", GIT_COMMITTER_DATE="2026-12-08T00:00:00Z")
    subprocess.run(["git", "-c", "user.name=Evaluation", "-c", "user.email=eval@localhost",
                    "commit", "-qm", "Trial input"], cwd=app, env=env, check=True)


def prepare(work, arm):
    app = work / arm
    app.mkdir(parents=True)
    extract_subtree(f"{BASE}:{PACKAGE}/assets/starter", app)
    if not arm.startswith("05-existing"):
        shutil.rmtree(app / "src")
        shutil.rmtree(app / "tests")
        (app / "playwright.config.ts").unlink()
        (app / "src").mkdir()
        (app / "src/main.tsx").write_text('import { createRoot } from "react-dom/client";\n\nconst root = document.getElementById("root");\nif (root) createRoot(root).render(<main />);\n')
        p = app / "index.html"
        p.write_text(p.read_text().replace("Arrival board · Alder House", "Preview"))
        for name in ("package.json", "package-lock.json"):
            path = app / name
            manifest = json.loads(path.read_text())
            manifest["name"] = "interface-trial"
            if name == "package.json":
                manifest["scripts"]["lint"] = "biome lint src *.ts"
            else:
                manifest["packages"][""]["name"] = manifest["name"]
            write_json(path, manifest)
    init_input(app)
    with (app / ".git/info/exclude").open("a") as ignore:
        ignore.write("\n/.agents/\n")
    subprocess.run(["npm", "ci", "--no-audit", "--no-fund"], cwd=app, check=True, stdout=subprocess.DEVNULL)
    print(f"Prepared {arm} at {git(app, 'rev-parse', 'HEAD^{tree}')}", flush=True)


def snapshot(work, results):
    # Keep one archival delta for a dirty source package, never a second maintained skill.
    copy = work / "package-snapshot"
    shutil.copytree(REPO / PACKAGE, copy, ignore=EXCLUDE)
    with tempfile.TemporaryDirectory() as temp:
        base = Path(temp)
        head = git(REPO, "rev-parse", "HEAD")
        extract_subtree(f"{head}:{PACKAGE}", base)
        init_input(base)
        for child in base.iterdir():
            if child.name != ".git":
                shutil.rmtree(child) if child.is_dir() else child.unlink()
        shutil.copytree(copy, base, dirs_exist_ok=True)
        git(base, "add", "-A")
        tree = git(base, "write-tree")
        if git(REPO, "rev-parse", f"{head}:{PACKAGE}") == tree:
            return {"tree": tree, "commit": head, "path": str(PACKAGE)}
        patch = subprocess.check_output(["git", "diff", "--cached", "--binary", "HEAD"], cwd=base)
        path = results / "installed-skill.patch.gz"
        path.write_bytes(gzip.compress(patch, mtime=0))
        return {"tree": tree, "base_commit": head, "base_path": str(PACKAGE),
                "delta": path.name, "delta_sha256": digest(path)}


def audit(thread, app, prompt, baseline):
    sessions = Path(os.environ.get("CODEX_HOME", str(Path.home() / ".codex"))) / "sessions"
    matches = list(sessions.glob(f"*/*/*/*{thread}.jsonl"))
    if not matches:
        return {"verified": False, "reason": "No retained CLI session found"}
    inherited = []
    actual = {}
    seen_prompt = False
    for line in matches[0].read_text().splitlines():
        row = json.loads(line)
        p = row.get("payload", {})
        if row["type"] == "turn_context":
            actual = {k: p.get(k) for k in ("cwd", "model", "effort")}
        if row["type"] == "response_item" and p.get("role") in ("developer", "user", "system"):
            t = "\n".join(c.get("text", "") for c in p.get("content", []))
            if prompt.strip() in t:
                seen_prompt = True
                break
            inherited.append(t)
    leaked = any("ui-architect" in t or "For UI work, use this repository" in t for t in inherited)
    same_context = (Path(actual.get("cwd", "/")).resolve() == app.resolve() and
                    actual.get("model") == MODEL and actual.get("effort") == EFFORT)
    return {"verified": seen_prompt and same_context and (not baseline or not leaked),
            "dispatch_found": seen_prompt, "actual_turn": actual,
            "prior_messages_containing_skill_name_or_maintainer_guidance": leaked}


def agent_turn(app, command, env, prompt, limit):
    started = time.monotonic()
    proc = subprocess.Popen(command, cwd=app, stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                            stderr=subprocess.PIPE, text=True, start_new_session=True,
                            env=env)
    try:
        stdout, _ = proc.communicate(prompt, timeout=limit)
        state = "completed" if proc.returncode == 0 else "cli-error"
    except subprocess.TimeoutExpired:
        os.killpg(proc.pid, signal.SIGTERM)
        stdout, _ = proc.communicate()
        state = "time-limit"
    elapsed = round(time.monotonic() - started, 3)
    events = [json.loads(line) for line in stdout.splitlines() if line.startswith("{")]
    if state == "completed" and not any(e["type"] == "turn.completed" for e in events):
        state = "incomplete-turn"
    return events, state, elapsed, proc.returncode


def tool_actions(items):
    return [{k: item[k] for k in ("type", "command", "path", "exit_code") if k in item}
            for item in items if item["type"] not in ("agent_message", "reasoning")]


def preflight(app, out, command, env, port, skill_source):
    probe = app / "test-results/preflight"
    probe.mkdir(parents=True)
    script = shutil.copy(HERE.parent / "visual-loop/probe.mjs", probe)
    prompt = (f"Capability preflight only. Run node test-results/preflight/probe.mjs {port} once "
              "in the current repository using the normal shell tool. It builds the app and tests "
              "Vite preview and Playwright Chromium. If it saves test-results/preflight/preview.png, "
              "open that file with your image-view tool and report the eight-character code visible "
              "in the image. Otherwise report the failed step and reason. Keep current permissions; "
              "do not request approvals, try other launch flags, edit files, or implement the brief.")
    events, state, elapsed, exit_code = agent_turn(app, command, env, prompt, 180)
    items = [e["item"] for e in events if e["type"] == "item.completed"]
    reply = next((i["text"] for i in reversed(items) if i["type"] == "agent_message"), "")
    thread = next((e["thread_id"] for e in events if e["type"] == "thread.started"), "")
    receipt = probe / "steps.json"
    data = json.loads(receipt.read_text()) if receipt.exists() else {}
    steps = data.get("steps", {})
    for key in ("build", "preview", "chromium", "navigation", "screenshot"):
        steps.setdefault(key, {"outcome": "unverified"})
    image = probe / "preview.png"
    seen = image.is_file() and any(
        hashlib.sha256(code.upper().encode()).hexdigest() == data.get("codeSha256")
        for code in re.findall(r"\b[0-9a-fA-F]{8}\b", reply))
    steps["open_image"] = {"outcome": "pass" if seen else "unverified"}
    startup = audit(thread, app, prompt, skill_source is None) if thread else {"verified": False}
    passed = state == "completed" and startup["verified"] and all(
        steps.get(key, {}).get("outcome") == "pass"
        for key in ("build", "preview", "chromium", "navigation", "screenshot", "open_image"))
    if image.is_file():
        shutil.copy(image, out / "preflight.png")
    write_json(out / "preflight.json", {
        **data, "steps": steps, "verified": passed, "prompt": prompt, "agent_report": reply,
        "command": command, "codex_version": output(app, command[0], "--version"),
        "startup_audit": startup, "thread_id": thread, "tools": tool_actions(items),
        "cli_status": state, "cli_exit": exit_code, "elapsed_seconds": elapsed,
        "wall_limit_seconds": 180, "test_port": env["PLAYWRIGHT_TEST_PORT"],
        "input_tree": git(app, "rev-parse", "HEAD^{tree}"), "skill_source": skill_source,
        "probe_sha256": digest(Path(script)),
    })
    return passed


def generate(work, results, skill_source, arm, limit):
    app = work / arm
    out = results / arm
    out.mkdir()
    case, mode = arm.split("--")
    input_commit = git(app, "rev-parse", "HEAD")
    input_tree = git(app, "rev-parse", "HEAD^{tree}")
    if git(app, "status", "--porcelain"):
        raise ValueError(f"{arm}: launch requires a clean input snapshot.")
    lock_hash = digest(app / "package-lock.json")
    fixture = app / "src/data/arrivals.json"
    fixtures = {"src/data/arrivals.json": digest(fixture)} if fixture.exists() else {"inline": "fixed brief"}
    brief = (HERE / "briefs" / f"{case}.md").read_text()
    invocation = ("Use $ui-architect from .agents/skills/ui-architect/SKILL.md. Read the installed "
                  "skill and the references relevant to the brief.\n") if mode == "skill" else ""
    index = ARMS.index(arm)
    preview_port, test_port = 4510 + index, 4530 + index
    ports = f"Use port {preview_port} for a local preview. PLAYWRIGHT_TEST_PORT={test_port} is set for tests.\n"
    if mode == "skill":
        shutil.copytree(work / "package-snapshot", app / ".agents/skills/ui-architect")
    elif (app / ".agents").exists() or any(app.rglob("AGENTS.md")):
        raise ValueError(f"{arm}: unexpected instructions in baseline")
    codex = os.environ.get("CODEX_BIN") or shutil.which("codex")
    if not codex:
        raise ValueError("Set CODEX_BIN to the installed Codex CLI executable.")
    command = [codex, "exec", "--ignore-user-config", "--ignore-rules", "-s", "workspace-write",
               "-m", MODEL, "-c", f'model_reasoning_effort="{EFFORT}"', "--json", "-"]
    env = dict(os.environ, PLAYWRIGHT_TEST_PORT=str(test_port))
    if not preflight(app, out, command, env, preview_port, skill_source if mode == "skill" else None):
        print(f"{arm}: visual trial unexecuted. See {out}/preflight.json", flush=True)
        return False
    if git(app, "status", "--porcelain"):
        raise ValueError(f"{arm}: preflight modified the app input")
    coverage = ("Review both callers at 320px, a content-driven intermediate width and desktop. "
                "Include invalid and corrected states.\n") if case == "04-component" else ""
    prompt = (SHARED + f"You have one turn and {limit} seconds. The preflight verified local Vite, "
              "Playwright Chromium and opening a saved screenshot in this environment. "
              "Use these tools within the current permissions. Keep screenshots you actually open in "
              "test-results/views/, including before and after any observed repair. Report the viewed "
              "filenames, states, widths and findings.\n" + ports + invocation + coverage + "\n" + brief)
    (out / "prompt.txt").write_text(prompt)
    reviewer_hash = digest(HERE / "reviewer.mjs")
    events, state, elapsed, exit_code = agent_turn(app, command, env, prompt, limit)
    thread = next((e.get("thread_id") for e in events if e["type"] == "thread.started"), "")
    items = [e["item"] for e in events if e["type"] == "item.completed"]
    report = [i["text"] for i in items if i["type"] == "agent_message"]
    (out / "agent-report.txt").write_text(report[-1] + "\n" if report and state == "completed" else "No final agent report.\n")
    write_json(out / "tool-actions.json", tool_actions(items))
    if (app / "test-results/views").is_dir():
        shutil.copytree(app / "test-results/views", out / "views")
    git(app, "add", "-A")
    patch = subprocess.check_output(["git", "diff", "--cached", "--binary", input_commit], cwd=app)
    (out / "changes.patch").write_bytes(patch)
    install_read = any("SKILL.md" in i.get("command", "") for i in items)
    details = {
        "case": case, "arm": mode, "generation_status": state, "cli_exit": exit_code,
        "preview_port": preview_port, "test_port": test_port,
        "thread_id": thread, "codex_version": output(app, codex, "--version"), "command": command,
        "prompt_file": "prompt.txt", "prompt_sha256": digest(out / "prompt.txt"),
        "brief_sha256": digest(HERE / "briefs" / f"{case}.md"), "turn_limit": 1,
        "wall_limit_seconds": limit, "elapsed_seconds": elapsed,
        "usage": next((e.get("usage") for e in reversed(events) if e["type"] == "turn.completed"), None),
        "completed_shell_commands": sum(i["type"] == "command_execution" for i in items),
        "skill_source": skill_source if mode == "skill" else None, "skill_read_command": install_read,
        "startup_audit": audit(thread, app, prompt, mode == "baseline") if thread else {"verified": False},
        "source_commit": BASE, "source_path": str(PACKAGE / "assets/starter"), "input_transform": "prepare in run.py",
        "runner_sha256": digest(Path(__file__)), "fixture_inputs": fixtures,
        "patch_replay_commit": input_commit, "input_tree": input_tree,
        "output_tree": git(app, "write-tree"), "input_lockfile_sha256": lock_hash,
        "output_lockfile_sha256": digest(app / "package-lock.json"),
        "patch_file": "changes.patch", "patch_sha256": digest(out / "changes.patch"),
        "runtime": {"os": platform.platform(), "arch": platform.machine(), "node": output(app, "node", "-v"),
                    "npm": output(app, "npm", "-v"), "playwright": output(app, "node_modules/.bin/playwright", "--version")},
        "review_command": f"node evals/v2/reviewer.mjs {case} <app-root> <arm-results>/review",
        "reviewer_sha256_at_dispatch": reviewer_hash,
    }
    write_json(out / "manifest.json", details)
    print(f"{arm}: {state} in {elapsed}s; input verified={details['startup_audit']['verified']}; patch {len(patch)} bytes", flush=True)
    return state == "completed" and details["startup_audit"]["verified"]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("step", choices=("prepare", "generate", "replay"))
    parser.add_argument("workspace", type=Path, help="Fresh working directory outside the maintainer checkout")
    parser.add_argument("results", type=Path, help="New results directory for generation or retained results for replay")
    parser.add_argument("--arm", choices=ARMS, help="Prepare, generate or replay just this arm")
    parser.add_argument("--seconds", type=int, default=LIMIT, help="Generation wall-time budget per arm")
    args = parser.parse_args()
    if args.seconds <= 0:
        parser.error("--seconds must be positive")
    arms = [args.arm] if args.arm else ARMS
    work, results = args.workspace.resolve(), args.results.resolve()
    if work.is_relative_to(REPO):
        parser.error("Use a temporary working directory outside this checkout.")
    work.mkdir(parents=True, exist_ok=True)
    if args.step == "prepare":
        with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
            list(pool.map(lambda arm: prepare(work, arm), arms))
    elif args.step == "generate":
        results.mkdir(parents=True, exist_ok=True)
        if any(results.iterdir()):
            parser.error("Choose an empty results directory to preserve previous evidence.")
        source = snapshot(work, results)
        with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
            outcomes = list(pool.map(lambda arm: generate(work, results, source, arm, args.seconds), arms))
        if not all(outcomes):
            raise SystemExit(1)
    else:
        for arm in arms:
            app = work / arm
            manifest = json.loads((results / arm / "manifest.json").read_text())
            if git(app, "rev-parse", "HEAD^{tree}") != manifest["input_tree"]:
                raise ValueError(f"{arm}: replay input mismatch")
            patch = results / arm / "changes.patch"
            if digest(patch) != manifest["patch_sha256"]:
                raise ValueError(f"{arm}: patch checksum mismatch")
            if patch.stat().st_size:
                git(app, "apply", "--index", str(patch))
            if git(app, "write-tree") != manifest["output_tree"]:
                raise ValueError(f"{arm}: replay output mismatch")
            print(f"Replayed {arm}", flush=True)


if __name__ == "__main__":
    main()
