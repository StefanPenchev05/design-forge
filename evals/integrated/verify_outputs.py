"""Install and review replayed outputs, preserving first-build failures."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import subprocess
from inputs import HERE, dump
from run import replay

def review(app,dest):
    record=[]
    out=dest/app.name
    out.mkdir(parents=True)
    for cmd in (["npm","ci","--no-audit","--no-fund"],["npm","run","typecheck"],["npm","run","build"]):
        r=subprocess.run(cmd,cwd=app,capture_output=True,text=True)
        record.append({"command":cmd,"exit":r.returncode,"log":r.stdout+r.stderr})
    if record[-1]["exit"]==0:
        cmd=["node",str(HERE/"reviewer.mjs"),app.name.split("-")[0],str(app),str(out)]
        r=subprocess.run(cmd,capture_output=True,text=True)
        record.append({"command":["node","reviewer.mjs",app.name.split("-")[0],"<app>","<review>"],"exit":r.returncode,"log":r.stdout+r.stderr})
    dump(out/"build.json",record)
    print(app.name, [r["exit"] for r in record],flush=True)

if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("applications",type=Path)
    p.add_argument("reviews",type=Path)
    p.add_argument("--results",type=Path,default=HERE/"results")
    args=p.parse_args()
    replay(args.applications,args.results)
    with ThreadPoolExecutor(max_workers=2) as pool:
        list(pool.map(lambda app:review(app,args.reviews.resolve()),sorted(args.applications.resolve().iterdir())))
