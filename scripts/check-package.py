"""Verify an addressed standalone package and exercise its five locked examples."""
import argparse
import io
import json
import runpy
from pathlib import Path
import subprocess
import sys
import tarfile
import tempfile

ROOT = Path(__file__).resolve().parents[1]
# Reuse the same commands used in the original regression suites.
sys.path.insert(0, str(ROOT / "evals/integrated"))
from package_checks import check


def verify(revision):
    paths = subprocess.check_output(
        ["git", "ls-tree", "-d", "--name-only", revision + ":skills"], cwd=ROOT, text=True
    ).splitlines()
    names = [name for name in paths if name in {"ui-architect", "design-forge"}]
    if len(names) != 1:
        raise ValueError(f"Expected one supported package at {revision}")
    name = names[0]
    spec = revision + ":skills/" + name
    tree = subprocess.check_output(["git", "rev-parse", spec], cwd=ROOT, text=True).strip()
    archive = subprocess.check_output(["git", "archive", tree], cwd=ROOT)
    with tempfile.TemporaryDirectory() as work:
        package = Path(work).resolve() / ".agents/skills" / name
        with tarfile.open(fileobj=io.BytesIO(archive)) as tar:
            tar.extractall(package, filter="data")
        subprocess.run(["python3", "-c",
                        "import runpy,sys; from pathlib import Path; "
                        "runpy.run_path(sys.argv[1])['check_package'](Path(sys.argv[2]), sys.argv[3])",
                        str(ROOT / "scripts/validate-repository.py"), str(package), name], check=True)
        files = list(package.rglob("*"))
        blocked = {"node_modules", "dist", "test-results", "playwright-report", "__pycache__", ".DS_Store", ".git"}
        if any(f.name in blocked or f.suffix in {".log", ".pyc"} for f in files):
            raise ValueError("Unexpected generated artifact in Git package")
        file_names = [f.relative_to(package).as_posix() for f in files if f.is_file()]
        reference_check = runpy.run_path(str(ROOT / "evals/design-knowledge/verify.py"))["check_references"]
        fragments, reachable = reference_check(package, file_names)
        stats = {"internal_fragments": fragments, "reachable_documents": reachable, "file_count": sum(f.is_file() for f in files),
                 "bytes": sum(f.stat().st_size for f in files if f.is_file())}
        apps = package / "assets"
        checks = {}
        for app in [apps / "starter", *sorted((apps / "fixtures").iterdir())]:
            if app.name == "service-dispatch":
                commands = [["npm", "ci", "--strict-peer-deps", "--no-audit", "--no-fund"],
                            ["npm", "ls", "--all"], ["npm", "run", "typecheck"], ["npm", "run", "lint"],
                            ["npm", "run", "boundaries"], ["npm", "run", "test:unit"], ["npm", "run", "build"],
                            ["npx", "playwright", "install", "chromium"], ["npm", "test"]]
                checks[app.name] = []
                for command in commands:
                    result = subprocess.run(command, cwd=app, text=True, capture_output=True)
                    checks[app.name].append({"command": command, "exit": result.returncode,
                                             "output": (result.stdout + result.stderr).replace(str(app), "<fixture>")})
                    if result.returncode:
                        break
            else:
                checks[app.name] = check(app)[1]
        return {"name": name, "tree": tree, **stats, "checks": checks}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("revision", nargs="?", default="HEAD", help="local commit containing the skill")
    parser.add_argument("receipt", nargs="?", type=Path, help="optional new JSON output path")
    args = parser.parse_args()
    if args.receipt and args.receipt.exists():
        parser.error("Choose a new receipt path")
    result = verify(args.revision)
    if args.receipt:
        with args.receipt.open("x") as f:
            json.dump(result, f, indent=2)
            f.write("\n")
    print(result["name"], result["tree"], result["file_count"], "files,", result["bytes"], "bytes")
    for name, rows in result["checks"].items():
        print(name, [row["exit"] for row in rows])
    raise SystemExit(any(row["exit"] for rows in result["checks"].values() for row in rows))
