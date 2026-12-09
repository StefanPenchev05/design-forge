"""Run the declared checks on consumers copied from the optimized package."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import io
from pathlib import Path
import subprocess
import tarfile
import tempfile
from pilot import HERE, REPO, dump, git
from package_checks import check

def check_copy(commit, dest):
    tree = git("rev-parse",commit+":skills/ui-architect").decode().strip()
    with tempfile.TemporaryDirectory() as work:
        package = Path(work).resolve() / ".agents/skills/ui-architect"
        with tarfile.open(fileobj=io.BytesIO(git("archive",tree))) as tape:
            tape.extractall(package,filter="data")
        subprocess.run(["python3", "-c",
                        "import runpy,sys; from pathlib import Path; runpy.run_path(sys.argv[1])['check_package'](Path(sys.argv[2]))",
                        str(REPO / "scripts/validate-repository.py"), str(package)],check=True)
        blocked = {"node_modules","dist","test-results","playwright-report",".DS_Store","__pycache__"}
        assert not any(p.name in blocked or p.suffix==".log" for p in package.rglob("*"))
        assets = package / "assets"
        apps = [assets / "starter", *(assets / "fixtures" / name for name in ("react-aria","mantine","firing-journal"))]
        with ThreadPoolExecutor(max_workers=2) as pool:
            report = dict(pool.map(check,apps))
        dump(dest,{"skill_tree":tree,"clean_package":True,"checks":report})
        if any(row["exit"] for rows in report.values() for row in rows):
            raise SystemExit("Package regression check failed")
        print({name:rows[-1]["summary"][-1] for name,rows in report.items()})


if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("commit")
    p.add_argument("output",type=Path)
    args=p.parse_args()
    check_copy(args.commit,args.output)
