"""Reinstall the unchanged first delivery to capture the stock and exhibition task states."""
import argparse
from pathlib import Path
import subprocess
import sys
import tempfile

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "efficiency"))
from pilot import apply_answer, dump
from metrics import read


def observe(run, out):
    out.mkdir(parents=True)
    case = read(run / "receipt.json")["case"]
    if case not in ("B", "C"):
        raise ValueError("Supplemental observation is registered for B and C only")
    with tempfile.TemporaryDirectory(prefix="matched-observe-") as work:
        app = Path(work)
        apply_answer(app, run)
        logs = []
        for args in (
            ["npm", "ci", "--strict-peer-deps", "--no-audit", "--no-fund"],
            ["npm", "run", "build"],
            ["node", str(HERE / "observe.mjs"), case, str(app), str(out)],
        ):
            proc = subprocess.run(args, cwd=app, capture_output=True, text=True, timeout=120)
            logs.append({"command": args, "exit": proc.returncode, "output": (proc.stdout + proc.stderr).replace(work, "<consumer>")})
            dump(out / "gates.json", logs)
            if proc.returncode:
                raise RuntimeError(f"Supplemental observation failed; see {out / 'gates.json'}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("run", type=Path)
    parser.add_argument("out", type=Path)
    args = parser.parse_args()
    observe(args.run.resolve(), args.out.resolve())
