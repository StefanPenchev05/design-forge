"""One external counterfactual for the failed recruitment build. Outside the trial."""
import argparse
import json
from pathlib import Path
import subprocess
from inputs import HERE,dump,sha
from run import app_input,apply_files
from followup import command

def diagnose(app,out):
    app_input(app,"recruitment")
    apply_files(app,json.loads((HERE/"results/recruitment-B/answer.json").read_text()))
    src=app/"src/App.tsx"
    before=sha(src)
    original="'@fontsource-variable/inter/latin.css'"
    corrected="'@fontsource-variable/inter/index.css'"
    text=src.read_text()
    assert text.count(original)==1
    src.write_text(text.replace(original,corrected))
    out.mkdir(parents=True)
    records=[]
    for args in (["npm","ci","--no-audit","--no-fund"],["npm","run","build"],
                 ["node",str(HERE/"reviewer.mjs"),"recruitment",str(app),str(out)],
                 ["node",str(HERE/"supplement.mjs"),str(app),str(out)]):
        records.append(command(args,app))
        if records[-1]["exit"]:
            break
    dump(out/"counterfactual.json",{"original_import":original,"diagnostic_import":corrected,"original_source_sha256":before,
         "changed_source_sha256":sha(src),"checks":records})

if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("app",type=Path)
    p.add_argument("review",type=Path)
    a=p.parse_args()
    diagnose(a.app.resolve(),a.review.resolve())
