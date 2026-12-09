"""Run the documented checks in a fresh copy. Only writes the requested receipt."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import subprocess
import tempfile
from inputs import dump, extract

def check(app):
    commands=[["npm","ci","--no-audit","--no-fund"]]
    if app.name=="starter":
        commands.append(["npm","run","lint"])
    commands += [["npm","run","typecheck"],["npm","run","build"],["npx","playwright","install","chromium"],["npm","test"]]
    records=[]
    for cmd in commands:
        p=subprocess.run(cmd,cwd=app,capture_output=True,text=True)
        records.append({"command":cmd,"exit":p.returncode,"summary":[line.strip() for line in p.stdout.splitlines() if " passed (" in line or " failed" in line],
                        "tail":(p.stdout+p.stderr).strip().splitlines()[-12:]})
        if p.returncode:
            break
    return app.name,records

if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("receipt",type=Path)
    args=p.parse_args()
    with tempfile.TemporaryDirectory() as work:
        skill=Path(work)/".agents/skills/ui-architect"
        extract(skill)
        apps=[skill/"assets/starter",*sorted((skill/"assets/fixtures").iterdir())]
        with ThreadPoolExecutor(max_workers=2) as pool:
            result=dict(pool.map(check,apps))
        dump(args.receipt,result)
        print({name:[r["exit"] for r in rows] for name,rows in result.items()})
        raise SystemExit(any(r["exit"] for rows in result.values() for r in rows))
