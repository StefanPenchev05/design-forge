"""Independently check the matched inputs, archived first deliveries, telemetry and renders."""
import argparse
from pathlib import Path
import sys
import tempfile

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "efficiency"))
from metrics import metrics, read
from pilot import apply_answer, dump, git, prompt_for, sha
from verify import check_events, check_trace

CASES = ("A", "B", "C")
REVISIONS = {
    "8": ("503f33fb8e0a8e21511d69f72710ff69bd3837da", "95aba50366519d49f84f56e695a3f6f2c06c82e3"),
    "9-final": ("a780e9e4c6c0124eae3f38e36a45052e7adb1c88", "b6f88e9d4fb4daabf393c1e181604668d68f728e"),
    "9": ("072aeb5b68a6680767882da7a06bb2900da9b6ed", "dd83648e7c13001c27db2725933a293ecfbd6865"),
}


def evidence():
    paths = [HERE / "protocol.md", HERE / "publication.json"]
    for folder in ("runs", "reviews", "supplemental"):
        paths.extend(path for path in (HERE / folder).rglob("*") if path.is_file())
    return {str(path.relative_to(HERE)): sha(path) for path in sorted(paths)}


def collect():
    sessions = {}
    paired = {}
    for case in CASES:
        for arm in REVISIONS:
            name = f"{case}-{arm}"
            r = read(HERE / "runs" / name / "receipt.json")
            sessions[name] = metrics(
                name, r["tokens"], r["children"], r["trace"]["model_invocations_observed"],
                len(r["startup"]["calls"]), r["shell"], r["shell_output_bytes"],
                r["trace"]["model_tool_output_bytes"], r["reference_mentions"], r["seconds"],
            )
        for arm in ("9", "9-final"):
            name = f"{case}-{arm}"
            old, new = sessions[f"{case}-8"], sessions[name]
            paired[name] = {}
            for group in ("lead", "inclusive"):
                before, after = old[group], new[group]
                paired[name][group] = {
                    field: round(100 * (after[field] - before[field]) / before[field], 2)
                    if before[field] else None for field in before
                }
    pixel_files = {}
    for name in paired:
        old = HERE / "reviews" / f"{name[0]}-8"
        new = HERE / "reviews" / name
        files = sorted({p.name for p in old.glob("*.png")} & {p.name for p in new.glob("*.png")})
        pixel_files[name] = {file: sha(old / file) == sha(new / file) for file in files}
    return {
        "sessions": sessions, "percent_change_part9_minus_part8_over_part8": paired,
        "byte_identical_matched_pngs": pixel_files, "human_preference": None, "currency_cost": None,
    }


def flags(receipt):
    command = receipt["command"]
    # Only the temporary schema and per-arm destination differ.
    return [arg for i, arg in enumerate(command) if i == 0 or command[i - 1] not in ("-o", "--output-schema")]


def verify():
    names = {f"{case}-{arm}" for case in CASES for arm in REVISIONS}
    assert {path.name for path in (HERE / "runs").iterdir() if path.is_dir()} == names
    hashes = read(HERE / "evidence-sha256.json")
    assert evidence() == hashes, "evidence inventory or digest mismatch"
    ledger = read(HERE / "publication.json")["files"]
    for relative, export in ledger.items():
        assert sha(HERE / relative) == export["published_sha256"]
    assert collect() == read(HERE / "metrics.json")
    for case in CASES:
        arms = {}
        for arm in REVISIONS:
            name = f"{case}-{arm}"
            run = HERE / "runs" / name
            review = HERE / "reviews" / name
            r = read(run / "receipt.json")
            arms[arm] = r
            assert r["case"] == case and r["status"] == "completed" and r["exit"] == 0
            assert (r["commit"], r["skill_tree"]) == REVISIONS[arm]
            assert git("rev-parse", r["commit"] + ":skills/ui-architect").decode().strip() == r["skill_tree"]
            assert r["startup"]["cwd_matches"] and r["startup"]["prompt_found"]
            assert r["startup"]["turn"]["sandbox_policy"]["type"] == "read-only"
            assert r["startup"]["turn"]["model"] == "gpt-6.2-astra" and r["effort"] == "medium"
            assert (run / "prompt.txt").read_text() == prompt_for(case)
            assert sha(run / "prompt.txt") == r["prompt_sha256"]
            publication = run / "event-publication.json"
            original = r["events_sha256"]
            published = original
            if publication.exists():
                status = read(publication)
                assert status["original_events_sha256"] == original
                published = status["published_events_sha256"]
                for output in status["omitted_stdout"].values():
                    assert any(c["command"] == output["command"] and c["output_bytes"] == output["bytes"] for c in r["shell"])
            normalized = ledger.get(f"runs/{name}/events.jsonl.gz")
            if normalized:
                assert normalized["original_sha256"] == original
                if publication.exists():
                    assert normalized["after_content_omission_sha256"] == published
                published = normalized["published_sha256"]
            assert sha(run / "events.jsonl.gz") == published
            check_events(run, r["tokens"])
            check_trace(r["trace"], r["tokens"])
            with tempfile.TemporaryDirectory() as work:
                apply_answer(Path(work), run)
            child_ids = {child["thread"] for child in r["children"]}
            # The CLI's older startup child-ID field is empty on this build. The
            # generator discovers children from their explicit parent session IDs.
            assert len(child_ids) == sum(call["name"] == "spawn_agent" for call in r["startup"]["calls"])
            for child in r["children"]:
                check_trace(child["trace"], child["usage"])
            if case == "C":
                team = read(run / "team.json")
                assert {child["thread"] for child in team["child_records"]} == child_ids
                assert len(team["spawns"]) == 2 and len(child_ids) == 2
                assert team["child_records"][0]["completed_at"] <= team["child_records"][1]["started_at"]
            gates = read(review / "gates.json")
            if len(gates) == 7 and gates[-1]["exit"] == 0:
                result = read(review / "checks.json")
                states = result.get("widths", result.get("records"))
                assert [s["width"] for s in states] == [320, 768, 1440]
                for row in states:
                    for state in row.get("states", {}):
                        label = "task" if state == "active" else state
                        assert (review / f"{row['width']}-{label}.png").read_bytes()[:8] == b"\x89PNG\r\n\x1a\n"
            if case in ("B", "C"):
                extra = HERE / "supplemental" / name
                assert len(read(extra / "gates.json")) == 3
                observations = read(extra / "observations.json")
                assert [row["width"] for row in observations] == [320, 768, 1440]
                for row in observations:
                    if "interruption" in row:
                        continue
                    states = ("filtered", "empty") if case == "B" else ("two-pulls",)
                    for state in states:
                        assert (extra / f"{row['width']}-{state}.png").is_file()
        old = arms["8"]
        for arm in ("9", "9-final"):
            new = arms[arm]
            for field in ("case", "source_inputs", "schema_sha256", "prompt_sha256", "cli_version", "timeout_s"):
                assert old[field] == new[field], (case, field)
            for field in ("model", "effort", "sandbox_policy", "approval_policy"):
                assert old["startup"]["turn"][field] == new["startup"]["turn"][field]
            assert flags(old) == flags(new)
            first, second = (new, old) if case == "B" and arm == "9" else (old, new)
            assert first["ended_unix"] <= second["started_unix"], case
        assert arms["9"]["ended_unix"] <= arms["9-final"]["started_unix"]
    print(f"Verified nine first deliveries and six matched comparisons, their source replays, counters and {len(hashes)} evidence files.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--record", action="store_true", help="Write metric and evidence inventories after a new study.")
    args = parser.parse_args()
    if args.record:
        dump(HERE / "metrics.json", collect())
        dump(HERE / "evidence-sha256.json", evidence())
    verify()
