import json
import shutil
import subprocess
import sys
import time
from pathlib import Path
from inputs import HERE, starter, dump, sha
from cli import COMMAND

def probe(work, result):
    starter(work)
    subprocess.run(["npm", "ci", "--no-audit", "--no-fund"], cwd=work, check=True)
    dest = work / "test-results/preflight"
    dest.mkdir(parents=True)
    script = dest / "probe.mjs"
    shutil.copyfile(HERE.parent / "visual-loop/probe.mjs", script)
    prompt = ("Capability check only. Run node test-results/preflight/probe.mjs 4789 from this directory. "
              "If saving steps fails, also run npm run build, try the normal Vite loopback preview on port 4789 "
              "and default Playwright Chromium launch independently to identify their availability. Keep existing "
              "permissions and normal flags. Do not request approval. If the probe captures preview.png, open it "
              "with the image viewer and report its visible code. Report exit reasons and observed steps.")
    start = time.monotonic()
    proc = subprocess.run([*COMMAND, "-"], cwd=work, input=prompt, text=True, capture_output=True, timeout=180)
    events = [json.loads(x) for x in proc.stdout.splitlines() if x.startswith("{")]
    record = {"command":COMMAND, "prompt": prompt, "elapsed_s": round(time.monotonic()-start,2),
              "probe_sha256":sha(script), "cli_exit":proc.returncode, "events":events,
              "receipt":json.loads((dest/"steps.json").read_text()) if (dest/"steps.json").exists() else None}
    dump(result, record)
    if (dest/"preview.png").exists():
        shutil.copyfile(dest/"preview.png",result.with_suffix(".png"))
    print(proc.returncode, len(events))

if __name__ == "__main__":
    probe(Path(sys.argv[1]), Path(sys.argv[2]))
