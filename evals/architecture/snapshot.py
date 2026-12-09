"""Freeze or verify an addressed Git package and its standalone consumer copy."""
import argparse
import hashlib
import io
import json
from pathlib import Path
import subprocess
import tarfile
import tempfile

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[1]
PACKAGE = "skills/ui-architect"
BASE = "00b964f9d8a3cb844ff9fbc0bef5417df41410c7"

def git(*args):
    return subprocess.check_output(["git", *args], cwd=REPO).decode().strip()

def sha(data):
    return hashlib.sha256(data).hexdigest()

def freeze(commit):
    commit = git("rev-parse", "--verify", commit + "^{commit}")
    subprocess.run(["git","merge-base","--is-ancestor",BASE,commit], cwd=REPO, check=True)
    spec = commit + ":" + PACKAGE
    archive = subprocess.check_output(["git", "archive", spec], cwd=REPO)
    with tempfile.TemporaryDirectory() as temp:
        dest = Path(temp)/".agents/skills/ui-architect"
        dest.mkdir(parents=True)
        with tarfile.open(fileobj=io.BytesIO(archive)) as tar:
            tar.extractall(dest, filter="data")
        files = {f.relative_to(dest).as_posix():sha(f.read_bytes()) for f in sorted(dest.rglob("*")) if f.is_file()}
        subprocess.run(["git","init","-q"], cwd=dest, check=True)
        subprocess.run(["git","add","-f","."], cwd=dest, check=True)
        tree = subprocess.check_output(["git","write-tree"], cwd=dest, text=True).strip()
        if tree != git("rev-parse",spec):
            raise ValueError("unpacked consumer differs in contents or modes")
    return {"base":BASE, "commit":commit, "repository_tree":git("rev-parse",commit+"^{tree}"),
            "path":PACKAGE, "skill_tree":tree, "file_count":len(files),
            "digest_algorithm":"sha256 of Python json.dumps(path-to-file-sha256, sort_keys=True), UTF-8",
            "skill_sha256":sha(json.dumps(files,sort_keys=True).encode()), "files":files}

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--record",metavar="COMMIT",help="write a new manifest at a previously unused destination")
    parser.add_argument("--manifest",type=Path,default=HERE/"snapshot.json")
    args = parser.parse_args()
    if args.record:
        data=freeze(args.record)
        with args.manifest.open("x") as f:
            f.write(json.dumps(data,indent=2)+"\n")
    else:
        expected=json.loads(args.manifest.read_text())
        data=freeze(expected["commit"])
        if data!=expected: raise ValueError("snapshot verification failed")
    print(f'{data["file_count"]} files, tree {data["skill_tree"]}, SHA-256 {data["skill_sha256"]}')

if __name__ == "__main__":
    main()
