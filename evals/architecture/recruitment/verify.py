"""Verify retained evidence and replay the Part 7 first delivery without network access."""
import io
import json
from pathlib import Path
import tarfile
import tempfile
from repeat import HERE, REPO, BASELINE, apply_files, baseline_files, git, inventory, sha


def read(path):
    return json.loads(path.read_text())


def verify():
    receipt = read(HERE / "run/receipt.json")
    registration = read(HERE / "registration.json")
    for name, value in registration["artifacts_sha256"].items():
        assert sha(REPO / name) == value, name
    for name, value in read(HERE / "evidence-sha256.json").items():
        assert sha(HERE / name) == value, name
    assert sha(HERE / "run/prompt.txt") == sha(BASELINE / "prompt.txt") == receipt["prompt_sha256"]
    assert sha(HERE / "run/answer.json") == receipt["answer_sha256"]
    assert git("rev-parse", receipt["skill_commit"] + ":skills/ui-architect").decode().strip() == receipt["skill_tree"]
    with tempfile.TemporaryDirectory() as work:
        app = Path(work) / "app"
        guidance = Path(work) / "guidance"
        with tarfile.open(fileobj=io.BytesIO(git("archive", receipt["skill_tree"]))) as archive:
            archive.extractall(guidance, filter="data")
        assert inventory(guidance) == read(HERE / "run/guidance-files.json")
        baseline = baseline_files(app)
        assert baseline["input_files"] == receipt["input_files"]
        apply_files(app, read(HERE / "run/answer.json"))
        assert inventory(app) == read(HERE / "review/replay-files.json")
    print("Verified recruitment protocol, full skill, prompt, source replay and retained evidence.")

if __name__ == "__main__":
    verify()
