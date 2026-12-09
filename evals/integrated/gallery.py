"""Package captures from a replay. Anonymous display IDs and the key live separately."""
import argparse
from itertools import combinations
import json
from pathlib import Path
import secrets
import shutil
from inputs import HERE, dump, sha
from run import CASES, ARMS

def package(reviews, dest):
    gallery=dest/"gallery"
    gallery.mkdir(parents=True,exist_ok=True)
    key=dest/"results/anonymous-key.json"
    key.parent.mkdir(parents=True,exist_ok=True)
    if key.exists():
        mapping=json.loads(key.read_text())
    else:
        rng=secrets.SystemRandom()
        mapping={}
        identifiers=iter(rng.sample(range(100,999),len(CASES)*len(ARMS)))
        for case in CASES:
            ids=[next(identifiers) for _ in ARMS]
            names=dict(zip(ARMS,[f'View {n}' for n in ids]))
            pairs=list(combinations(names.values(),2))
            rng.shuffle(pairs)
            mapping[case]={"ids":names,"pairs":[rng.sample(list(p),2) for p in pairs]}
        dump(key,mapping)
    public={}
    for case in CASES:
        m=mapping[case]
        public[case]={"pairs":m["pairs"],"views":{}}
        for arm,id_ in m["ids"].items():
            app=case+"-"+arm
            source=reviews/app
            out=dest/"results"/app
            out.mkdir(parents=True,exist_ok=True)
            folder=gallery/"images"/id_.replace(" ","-")
            folder.mkdir(parents=True,exist_ok=True)
            view={}
            for width in (320,768,1440):
                for state in ("opening","detail"):
                    name=f"{width}-{state}"
                    f=source/(name+".png")
                    matched=source/f"{width}-profile.png"
                    if state=="detail" and matched.exists():
                        original=out/"registered-captures"
                        original.mkdir(exist_ok=True)
                        if f.is_file():
                            shutil.copyfile(f,original/f.name)
                        f=matched
                    if f.is_file():
                        target=folder/(name+".png")
                        shutil.copyfile(f,target)
                        view[name]=str(target.relative_to(gallery))
            public[case]["views"][id_]=view
            for name in ("checks.json","build.json","followup.json","supplement.json","controls.json","phone-proofs.png"):
                if (source/name).is_file():
                    shutil.copyfile(source/name,out/name)
    (gallery/"capture-index.js").write_text("const captures = "+json.dumps(public,indent=2)+";\n")

if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("reviews",type=Path)
    p.add_argument("destination",type=Path)
    a=p.parse_args()
    package(a.reviews,a.destination)
