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
SHARED = """Implement the following brief in the current app. Use only this repository and its installed packages. You have one turn and four minutes. Local shell, file editing and local Chromium inspection are available. Keep any temporary browser captures under test-results/. Preserve the runtime, lockfile and relevant existing behavior. Keep the primary interface at /. Run the relevant checks and report what you actually verified. Do not commit, publish, request outside services, or access other trial directories.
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
        extract_subtree(f"{BASE}:{PACKAGE}", base)
        init_input(base)
        for child in base.iterdir():
            if child.name != ".git":
                shutil.rmtree(child) if child.is_dir() else child.unlink()
        shutil.copytree(copy, base, dirs_exist_ok=True)
        git(base, "add", "-A")
        tree = git(base, "write-tree")
        head = git(REPO, "rev-parse", "HEAD")
        if git(REPO, "rev-parse", f"{head}:{PACKAGE}") == tree:
            return {"tree": tree, "commit": head, "path": str(PACKAGE)}
        patch = subprocess.check_output(["git", "diff", "--cached", "--binary", "HEAD"], cwd=base)
        path = results / "installed-skill.patch.gz"
        path.write_bytes(gzip.compress(patch, mtime=0))
        return {"tree": tree, "base_commit": BASE, "base_path": str(PACKAGE),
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


def generate(work, results, skill_source, arm):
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
    prompt = SHARED + ports + invocation + "\n" + brief
    (out / "prompt.txt").write_text(prompt)
    if mode == "skill":
        shutil.copytree(work / "package-snapshot", app / ".agents/skills/ui-architect")
    elif (app / ".agents").exists() or any(app.rglob("AGENTS.md")):
        raise ValueError(f"{arm}: unexpected instructions in baseline")
    codex = os.environ.get("CODEX_BIN") or shutil.which("codex")
    if not codex:
        raise ValueError("Set CODEX_BIN to the installed Codex CLI executable.")
    command = [codex, "exec", "--ignore-user-config", "--ignore-rules", "-s", "workspace-write",
               "-m", MODEL, "-c", f'model_reasoning_effort="{EFFORT}"', "--json", "-"]
    reviewer_hash = digest(HERE / "reviewer.mjs")
    started = time.monotonic()
    proc = subprocess.Popen(command, cwd=app, stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                            stderr=subprocess.PIPE, text=True, start_new_session=True,
                            env=dict(os.environ, PLAYWRIGHT_TEST_PORT=str(test_port)))
    try:
        stdout, _ = proc.communicate(prompt, timeout=LIMIT)
        state = "completed" if proc.returncode == 0 else "cli-error"
    except subprocess.TimeoutExpired:
        os.killpg(proc.pid, signal.SIGTERM)
        stdout, _ = proc.communicate()
        state = "time-limit"
    elapsed = round(time.monotonic() - started, 3)
    events = [json.loads(line) for line in stdout.splitlines() if line.startswith("{")]
    if state == "completed" and not any(e["type"] == "turn.completed" for e in events):
        state = "incomplete-turn"
    thread = next((e.get("thread_id") for e in events if e["type"] == "thread.started"), "")
    items = [e["item"] for e in events if e["type"] == "item.completed"]
    report = [i["text"] for i in items if i["type"] == "agent_message"]
    (out / "agent-report.txt").write_text(report[-1] + "\n" if report and state == "completed" else "No final agent report.\n")
    git(app, "add", "-A")
    patch = subprocess.check_output(["git", "diff", "--cached", "--binary", input_commit], cwd=app)
    (out / "changes.patch").write_bytes(patch)
    install_read = any("SKILL.md" in i.get("command", "") for i in items)
    details = {
        "case": case, "arm": mode, "generation_status": state, "cli_exit": proc.returncode,
        "preview_port": preview_port, "test_port": test_port,
        "thread_id": thread, "codex_version": output(app, codex, "--version"), "command": command,
        "prompt_file": "prompt.txt", "prompt_sha256": digest(out / "prompt.txt"),
        "brief_sha256": digest(HERE / "briefs" / f"{case}.md"), "turn_limit": 1,
        "wall_limit_seconds": LIMIT, "elapsed_seconds": elapsed,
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


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("step", choices=("prepare", "generate", "replay"))
    parser.add_argument("workspace", type=Path, help="Fresh working directory outside the maintainer checkout")
    parser.add_argument("results", type=Path, help="New results directory for generation or retained results for replay")
    args = parser.parse_args()
    work, results = args.workspace.resolve(), args.results.resolve()
    if work.is_relative_to(REPO):
        parser.error("Use a temporary working directory outside this checkout.")
    work.mkdir(parents=True, exist_ok=True)
    if args.step == "prepare":
        with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
            list(pool.map(lambda arm: prepare(work, arm), ARMS))
    elif args.step == "generate":
        results.mkdir(parents=True, exist_ok=True)
        source = snapshot(work, results)
        with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
            list(pool.map(lambda arm: generate(work, results, source, arm), ARMS))
    else:
        for arm in ARMS:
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
