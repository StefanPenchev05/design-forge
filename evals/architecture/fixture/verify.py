"""Install and exercise only a clean copy of the portable service-dispatch fixture."""
import argparse
import hashlib
import json
from pathlib import Path
import platform
import shutil
import subprocess
import tempfile

HERE = Path(__file__).resolve().parent
SOURCE = HERE.parents[2] / "skills/ui-architect/assets/fixtures/service-dispatch"
IGNORE = shutil.ignore_patterns("node_modules", "dist", "test-results", "playwright-report", ".DS_Store")


def run(argv, cwd):
    result = subprocess.run(argv, cwd=cwd, capture_output=True, text=True, timeout=180)
    return {
        "argv": argv, "exit": result.returncode,
        "stdout": result.stdout.replace(str(cwd), "<fixture>"),
        "stderr": result.stderr.replace(str(cwd), "<fixture>"),
    }


def verify(destination):
    with tempfile.TemporaryDirectory(prefix="part7-service-") as work:
        app = Path(work) / "service-dispatch"
        shutil.copytree(SOURCE, app, ignore=IGNORE)
        files = {f.relative_to(app).as_posix(): hashlib.sha256(f.read_bytes()).hexdigest()
                 for f in sorted(app.rglob("*")) if f.is_file()}
        commands = [
            ["npm", "ci", "--strict-peer-deps", "--no-audit", "--no-fund"],
            ["npm", "ls", "--all"], ["npm", "run", "typecheck"], ["npm", "run", "lint"],
            ["npm", "run", "boundaries"], ["npm", "run", "test:unit"], ["npm", "run", "build"],
            ["npx", "playwright", "install", "chromium"], ["npm", "test"],
        ]
        rows = []
        for args in commands:
            row = run(args, app)
            rows.append(row)
            if row["exit"]:
                break
        manifest = json.loads((app / "package.json").read_text())
        resolved = {}
        for package in manifest["dependencies"] | manifest["devDependencies"]:
            local = app / "node_modules" / package / "package.json"
            if local.exists():
                metadata = json.loads(local.read_text())
                resolved[package] = {k: metadata[k] for k in ("version", "license", "peerDependencies", "peerDependenciesMeta") if k in metadata}
        receipt = {"source_files_sha256": files, "commands": rows, "installed_metadata": resolved,
                   "platform": platform.platform(), "architecture": platform.machine(),
                   "node": run(["node", "--version"], app)["stdout"].strip(),
                   "npm": run(["npm", "--version"], app)["stdout"].strip()}
        destination.write_text(json.dumps(receipt, indent=2) + "\n")
        return int(any(row["exit"] != 0 for row in rows))


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("receipt", type=Path)
    raise SystemExit(verify(parser.parse_args().receipt.resolve()))
