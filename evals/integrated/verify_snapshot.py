"""Verify frozen inputs, ablations, retained responses and anonymous captures offline."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess
import tempfile
from inputs import HERE, BASE, REPO, SKILL, sha
from run import ARMS, CASES, SHARED, inventory, app_input, apply_files
from variants import condition

def git(*args):
    return subprocess.check_output(["git",*args],cwd=REPO,text=True).strip()

def read(p):
    return json.loads(p.read_text())

def verify(complete):
    manifest=read(HERE/"baseline.json")
    assert git("rev-parse",BASE+"^{tree}")==manifest["tree"]
    assert git("rev-parse",SKILL)==manifest["skill_tree"]
    for name,digest in manifest["protocol"].items():
        assert sha(HERE/name)==digest,name
    with tempfile.TemporaryDirectory() as work:
        root=Path(work)
        for arm in ARMS:
            variant=root/arm
            condition(variant,arm)
            files=inventory(variant)
            for case in CASES:
                receipt=HERE/"results"/(case+"-"+arm)
                if (receipt/"guidance-files.json").exists():
                    assert files==read(receipt/"guidance-files.json"),(case,arm)
            if arm!="A":
                profiles=variant/"references/libraries"
                assert len(list(profiles.glob("*.md")))==(0 if arm=="B" else 17)
                assert (variant/"references/design-team.md").exists()==(arm=="D")
            if arm in ("C","D"):
                index=(profiles/"README.md").read_text()
                linked=set(re.findall(r"\]\(([a-z-]+\.md)\)",index))
                assert linked=={p.name for p in profiles.glob("*.md") if p.name!="README.md"}
            if arm=="D":
                for doc in variant.rglob("*.md"):
                    prose=re.sub(r"```.*?```","",doc.read_text(),flags=re.S)
                    for target,anchor in re.findall(r"\]\(([^ )]*?)#([^ )]+)\)",prose):
                        if "://" in target:
                            continue
                        ref=doc.parent/target if target else doc
                        titles=re.findall(r"^#{1,6}\s+(.+)$",ref.read_text(),re.M)
                        slugs={re.sub(r"[^\w -]","",title.lower()).replace(" ","-") for title in titles}
                        assert anchor in slugs,(doc.name,target,anchor)
                assert len(files)==manifest["skill_file_count"]
                assert hashlib.sha256(json.dumps(files,sort_keys=True).encode()).hexdigest()==manifest["skill_sha256"]
                # Build a Git tree from just this copied package to verify all paths and modes.
                subprocess.run(["git","init","-q"],cwd=variant,check=True)
                subprocess.run(["git","add","-f","."],cwd=variant,check=True)
                tree=subprocess.check_output(["git","write-tree"],cwd=variant,text=True).strip()
                assert tree==manifest["skill_tree"]
                local=REPO/"skills/ui-architect"
                assert all(sha(local/p)==v for p,v in files.items())
            if not complete:
                continue
            for case in CASES:
                out=HERE/"results"/(case+"-"+arm)
                record=read(out/"receipt.json")
                common=SHARED+("Use the assigned guidance starting at guidance/SKILL.md. Read relevant local references.\n" if arm!="A" else "")
                exact=common+"\n"+(HERE/"briefs"/(case+".md")).read_text()+"\n"+(HERE/"briefs/clarifications.md").read_text()
                assert exact==(out/"prompt.txt").read_text() and record["prompt_sha256"]==sha(out/"prompt.txt")
                app=root/(case+arm)
                app_input(app,case)
                assert inventory(app)==record["input_files"]
                if "answer_sha256" in record:
                    assert sha(out/"answer.json")==record["answer_sha256"]
                    apply_files(app,read(out/"answer.json"))
                assert (out/"events.jsonl.gz").is_file()
        if complete:
            key=read(HERE/"results/anonymous-key.json")
            public=json.loads((HERE/"gallery/capture-index.js").read_text().removeprefix("const captures = ").removesuffix(";\n"))
            for case in CASES:
                assert public[case]["pairs"]==key[case]["pairs"]
                assert len(set(tuple(sorted(p)) for p in public[case]["pairs"]))==6
                for arm,view in key[case]["ids"].items():
                    assert view in public[case]["views"]
                    for path in public[case]["views"][view].values():
                        assert (HERE/"gallery"/path).is_file()
            stored=read(HERE/"results/evidence-sha256.json")
            for path,digest in stored.items():
                assert sha(HERE/path)==digest,path
    print("Verified commit, tree, package digest, condition contents and protocol"+(", plus run inputs, deliveries, evidence digests and anonymous gallery." if complete else "."))

if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("--complete",action="store_true")
    verify(p.parse_args().complete)
