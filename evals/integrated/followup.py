"""Preserve original build failures and inspect reachable frozen source separately."""
from pathlib import Path
import argparse
import subprocess
import shutil
import json
from inputs import HERE,dump

def command(args,cwd):
    r=subprocess.run(args,cwd=cwd,text=True,capture_output=True)
    return {"command":[str(x) for x in args],"exit":r.returncode,"log":r.stdout+r.stderr}

def follow(app,out):
    log=json.loads((out/"build.json").read_text())
    bundle=next(x for x in log if x["command"]==["npm","run","build"])
    extra=[]
    if bundle["exit"]!=0:
        # Keep the required script's failure. Inspect exactly the same submitted sources
        # through the bundler stage alone to distinguish TS diagnostics from runtime failures.
        r=command([str(app/"node_modules/.bin/vite"),"build"],app)
        extra.append(r)
        if r["exit"]==0:
            extra.append(command(["node",str(HERE/"reviewer.mjs"),app.name.split("-")[0],str(app),str(out)],app))
        else:
            dump(out/"followup.json",extra)
            return
    if app.name.startswith("recruitment-"):
        extra.append(command(["node",str(HERE/"supplement.mjs"),str(app),str(out)],app))
    dump(out/"followup.json",extra)

if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("applications",type=Path)
    p.add_argument("reviews",type=Path)
    p.add_argument("names",nargs="*")
    a=p.parse_args()
    for app in sorted(a.applications.resolve().iterdir()):
        if not a.names or app.name in a.names:
            follow(app,a.reviews.resolve()/app.name)
