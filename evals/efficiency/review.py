"""Install, build, and exercise an unchanged generation in a fresh consumer."""
import argparse
from pathlib import Path
import os
import socket
import subprocess
import tempfile
from pilot import HERE, INTEGRATED, apply_answer, dump


def review(run_dir, out):
    out.mkdir(parents=True)
    with tempfile.TemporaryDirectory(prefix="press-review-") as directory:
        app = Path(directory)
        apply_answer(app, run_dir)
        case = (run_dir / "prompt.txt").read_text()
        kind = next(k for k in "ABCE" if (HERE / "cases" / f"{k}.md").read_text() in case)
        with socket.socket() as sock:
            sock.bind(("127.0.0.1",0))
            port = sock.getsockname()[1]
        env = {**os.environ,"PLAYWRIGHT_TEST_PORT":str(port)}
        results = []
        def check(argv):
            proc = subprocess.run(argv,cwd=app,env=env,capture_output=True,text=True,timeout=140)
            results.append({"command":[str(x) for x in argv], "exit":proc.returncode,
                            "output":(proc.stdout+proc.stderr).replace(str(app),"<consumer>")})
            dump(out / "gates.json",results)
            return proc.returncode == 0
        if not check(["npm","ci","--strict-peer-deps","--no-audit","--no-fund"]):
            return
        check(["npm","ls","--depth=0"])
        check(["npm","run","lint"])
        check(["npm","run","typecheck"])
        if not check(["npm","run","build"]):
            return
        check(["npm","test"])
        if kind == "C":
            check(["node",INTEGRATED / "reviewer.mjs","editorial",app,out])
        else:
            check(["node",HERE / "check-ui.mjs",kind,app,out])
        print(run_dir.name, [(r["command"][1],r["exit"]) for r in results],flush=True)


if __name__ == "__main__":
    p=argparse.ArgumentParser()
    p.add_argument("run",type=Path)
    p.add_argument("out",type=Path)
    a=p.parse_args()
    review(a.run.resolve(),a.out.resolve())
