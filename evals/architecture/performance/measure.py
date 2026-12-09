"""Reproduce the controls in disposable copies of the unchanged Part 6 fixture sources."""
import argparse
from collections import Counter
import gzip
import io
import json
from pathlib import Path
import subprocess
import tarfile
import tempfile

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[2]
BASE = "00b964f9d8a3cb844ff9fbc0bef5417df41410c7"
FIXTURES = "skills/ui-architect/assets/fixtures"

def run(args, cwd):
    proc = subprocess.run(args, cwd=cwd, text=True, capture_output=True)
    if proc.returncode:
        raise RuntimeError(f"{args} failed in {cwd}:\n{(proc.stdout+proc.stderr)[-3000:]}")
    return proc.stdout

def unpack(name, app):
    app.mkdir()
    raw = subprocess.check_output(["git","archive",f"{BASE}:{FIXTURES}/{name}"],cwd=REPO)
    with tarfile.open(fileobj=io.BytesIO(raw)) as archive:
        archive.extractall(app,filter="data")
    run(["npm","ci","--strict-peer-deps","--no-audit","--no-fund"],app)

def install_attribution(app):
    # A passive output hook records the bundler's module list without changing chunks.
    (app/"vite.config.mjs").write_text("""
import {writeFileSync} from "node:fs";
export default {plugins: [{ name:"measure-included-modules", generateBundle(_options, bundle) {
  const modules = Object.values(bundle).flatMap(chunk => chunk.type === "chunk"
    ? Object.entries(chunk.modules).map(([id,info])=>({id:id.split("node_modules/").pop(),rendered:info.renderedLength ?? null})) : []);
  writeFileSync("included.json",JSON.stringify(modules));
}}]};
""")

def build(app):
    run(["npm","run","typecheck"], app)
    run(["npm","run","build"], app)
    assets = sorted((app/"dist/assets").glob("*.js"))
    return {f.name: {"minified_bytes":f.stat().st_size,"gzip_bytes":len(gzip.compress(f.read_bytes(),compresslevel=6,mtime=0))} for f in assets}

def pickup_controls(app):
    orig=(app/"pickup.tsx").read_text()
    results={}
    for mode in ("original","native-date","native-select"):
        text=orig
        if mode=="native-date":
            first=text.index("          <DateField ")
            last=text.index("</DateField>",first)+len("</DateField>")
            text=text[:first]+'          <label>Pickup date<input type="date" name="pickupDate" defaultValue="2026-12-10" required /></label>'+text[last:]
            text=text.replace('  const [date, setDate] = useState<CalendarDate | null>(parseDate("2026-12-10"));\n','')
        elif mode=="native-select":
            first=text.index("          <Select ")
            last=text.index("</Select>",first)+len("</Select>")
            text=text[:first]+'''          <label>Collection desk<select value={String(desk ?? "")} onChange={event => setDesk(event.target.value)}>
            <option value="">Select a desk</option>{desks.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select></label>'''+text[last:]
        (app/"pickup.tsx").write_text(text)
        assets=build(app)
        modules=json.loads((app/"included.json").read_text())
        families=Counter()
        for module in modules:
            path=module["id"]
            if path.startswith(("/", "\0")) or "/" not in path: continue
            family="/".join(path.split("/")[:2]) if path.startswith("@") else path.split("/")[0]
            families[family]+=1
        results[mode]={"js":assets,"included_modules_by_package":dict(families.most_common())}
    return results

def plot_controls(app,out):
    journal=app/"journal.tsx"
    orig=journal.read_text()
    library=next(l for l in orig.splitlines() if 'from "recharts"' in l)
    start=orig.index('      <div className="plot"')
    end=orig.index('</div>',start)+len('</div>')
    (app/"plot.tsx").write_text(library+'\nimport { signed, type readings } from "./readings";\n'
        +'export default function Plot({ rows, limit }: { rows: ReturnType<typeof readings>; limit: number }) {\n  return (\n'
        +orig[start:end]+'\n  );\n}\n')
    results={}
    for mode in ("original","eager","deferred"):
        if mode!="original":
            imp='import Plot from "./plot";' if mode=="eager" else 'import { lazy, Suspense } from "react";\nconst Plot = lazy(() => import("./plot"));'
            slot='<Plot rows={rows} limit={limit} />'
            if mode=="deferred":
                slot='<Suspense fallback={<p role="status">Loading trace…</p>}>{'+slot+'}</Suspense>'
            text=(orig[:start]+'      <button aria-expanded={showPlot} onClick={() => setShowPlot(!showPlot)}>{showPlot ? "Hide plotted trace" : "Show plotted trace"}</button>\n      {showPlot && '+slot+'}'+orig[end:])
            text=text.replace(library,imp).replace('  const rows = readings(run, targets);','  const [showPlot, setShowPlot] = useState(false);\n  const rows = readings(run, targets);')
            journal.write_text(text)
        assets=build(app)
        run(["node",str(HERE/"stages.mjs"),str(app),mode,str(out/(mode+".json"))],app)
        stages=json.loads((out/(mode+".json")).read_text())
        phases={phase:sum(assets[f]["gzip_bytes"] for f in {r["file"] for r in stages[phase]}) for phase in ("entry","afterPlot")}
        results[mode]={"js":assets,"requested_gzip_bytes":phases,"browser_receipt":mode+".json"}
    return results

if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("out",type=Path)
    args=p.parse_args()
    out=args.out.resolve()
    out.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory() as temp:
        work=Path(temp)
        result={"base":run(["git","rev-parse",BASE],REPO).strip(),"gzip_level":6,
                "node":run(["node","--version"],REPO).strip(),"npm":run(["npm","--version"],REPO).strip()}
        for name in ("react-aria","firing-journal"):
            app=work/name
            unpack(name,app)
            if name=="react-aria":
                install_attribution(app)
                result[name]=pickup_controls(app)
            else:
                result[name]=plot_controls(app,out)
        (out/"sizes.json").write_text(json.dumps(result,indent=2)+"\n")
        print(result["firing-journal"])
