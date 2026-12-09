"""Reconstruct the recorded Parts 1–9 with their original names, inputs and verifiers."""
import gzip
import hashlib
import json
import os
import re
from pathlib import Path
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]
PACKAGE = "skills/ui-architect"
LAST_CHECKPOINT = "861cfe7"


def git(work, *args, **kwargs):
    return subprocess.check_output(["git", *args], cwd=work, **kwargs).decode().strip()


def rebuild(work, base, patch):
    with tempfile.TemporaryDirectory() as temp:
        env = dict(os.environ, GIT_INDEX_FILE=str(Path(temp) / "index"))
        git(work, "read-tree", base, env=env)
        git(work, "apply", "--cached", "--binary", "-", input=patch, env=env)
        return git(work, "write-tree", env=env)


def early(work):
    phases = [
        ("library-selection", "6f09a52"), ("prompt-recipes", "b822378"),
        ("component-profiles", "02da4a4"), ("styled-systems", "d0fd874"), ("specialists", "8f89a33")
    ]
    for phase, (folder, commit) in enumerate(phases, 1):
        directory = work / "evals" / folder / "runs/2026-12-09"
        manifest = json.loads((directory / "manifest.json").read_text())
        final = git(work, "rev-parse", commit + ":" + PACKAGE)
        expected = set()
        for row in manifest["runs"]:
            expected.add(row.get("installed_skill_tree", row.get("skill_tree")))
            answer = row.get("answer_file") or row["answer"]
            assert hashlib.sha256((directory / answer).read_bytes()).hexdigest() == row["answer_sha256"]
            if "prompt" in row:
                prompt = (directory / row["prompt"]).read_bytes()
            else:
                briefs = (work / "evals" / folder / "briefs.md").read_text()
                pattern = rf'^## {row["case"]} .*?(?=^## [0-9]|\Z)'
                brief = re.search(pattern, briefs, re.M | re.S).group().rstrip() + "\n"
                assert hashlib.sha256(brief.encode()).hexdigest() == row["brief_sha256"]
                prompt = (manifest["preamble"] + "\n\n" + brief).encode()
            assert hashlib.sha256(prompt).hexdigest() == row["prompt_sha256"]
        observed = {final}
        if "final_skill_tree" in manifest:
            assert final == manifest["final_skill_tree"]
        if phase == 1:
            observed.add(rebuild(work, final, manifest["patch_to_reconstruct_initial_skill"].encode()))
        elif phase == 2:
            for tree, patch in manifest["patches_from_final_skill"].items():
                assert rebuild(work, final, patch.encode()) == tree
                observed.add(tree)
        elif "snapshot_delta" in manifest:
            patch = gzip.decompress((directory / manifest["snapshot_delta"]).read_bytes())
            assert hashlib.sha256(patch).hexdigest() == manifest["snapshot_delta_uncompressed_sha256"]
            repo_tree = rebuild(work, manifest["base_commit"], patch)
            assert git(work, "rev-parse", repo_tree + ":" + PACKAGE) == manifest["skill_tree"] == final
        assert expected == observed, (phase, expected, observed)
        print(f"Part {phase}: {len(observed)} skill tree(s) reconstructed, {len(manifest['runs'])} answers checked.", flush=True)


def verify():
    # Replay at the original commits and also protect the retained files visible today.
    changed = git(ROOT, "diff", "--no-renames", "--diff-filter=DMT", "--name-only",
                  LAST_CHECKPOINT, "--", "evals", "docs/preview-review.md", "docs/preview.webp",
                  "lovable-ui-systems-investigation.md", "ui-architect-implementation-plan.md")
    if changed:
        raise ValueError(f"Retained historical evidence differs from its checkpoint:\n{changed}")
    with tempfile.TemporaryDirectory(prefix="design-forge-history-") as temp:
        archive = Path(temp) / "archive"
        subprocess.run(["git", "clone", "--quiet", "--no-checkout", "--no-hardlinks", str(ROOT), str(archive)], check=True)
        git(archive, "checkout", "--quiet", "--detach", LAST_CHECKPOINT)
        early(archive)
        jobs = {
            "00b964f": [["evals/integrated/verify_snapshot.py", "--complete"]],
            "016821c": [["evals/architecture/snapshot.py"], ["evals/architecture/decisions/verify-records.py",
                         "evals/architecture/decisions/runs/pilot"], ["evals/architecture/recruitment/verify.py"]],
            "485da9b": [["evals/architecture/snapshot.py", "--manifest", f"evals/efficiency/{m}.json"]
                        for m in ("snapshot", "final-snapshot")] + [["evals/efficiency/verify.py"]],
            LAST_CHECKPOINT: [["evals/design-knowledge/verify.py"],
                              ["evals/design-knowledge/matched/check.py"]] + [
                ["evals/design-knowledge/decisions/run.py", "verify", "--result",
                 "evals/design-knowledge/decisions/runs/" + cohort] for cohort in ("pilot", "final")]
        }
        for commit, commands in jobs.items():
            git(archive, "checkout", "--quiet", "--detach", commit)
            for args in commands:
                subprocess.run([sys.executable, "-B", *args], cwd=archive, check=True)
        assert not git(archive, "status", "--porcelain")
    print("All nine phases verified in an isolated local clone.")


if __name__ == "__main__":
    verify()
