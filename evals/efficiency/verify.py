"""Verify retained inputs, snapshots, event counters, replayed files and signed comparisons offline."""
import gzip
import json
from pathlib import Path
import tempfile
from pilot import BASE, HERE, REPO, apply_answer, git, prompt_for, sha
from metrics import ARCHIVE, collect, read

EXPECTED = {"A-base","E-base","B-base","C-base","A-opt","E-opt","B-opt","C-opt","A-low","B-final","E-final"}


def check_events(directory, expected):
    events = [json.loads(line) for line in gzip.open(directory/"events.jsonl.gz","rt") if line.startswith("{")]
    observed = next((e.get("usage") for e in reversed(events) if e["type"]=="turn.completed"),None)
    assert observed == expected, directory


def check_trace(trace, expected):
    if not trace or trace["response_usage"] is None: return
    responses=trace["response_usage"]
    assert trace["model_invocations_observed"]==len(responses)
    for field in ("input_tokens","cached_input_tokens","output_tokens","reasoning_output_tokens"):
        assert sum(r[field] for r in responses)==expected[field],field


def verify():
    manifest = read(HERE/"evidence-sha256.json")
    for name,digest in manifest.items():
        assert sha(HERE/name)==digest,name
    frozen=read(HERE/"snapshot.json")
    baseline=read(REPO/"evals/architecture/snapshot.json")
    assert baseline["commit"]==BASE
    final=read(HERE/"final-snapshot.json")
    for snap in (baseline,frozen,final):
        assert git("rev-parse",snap["commit"]+":skills/ui-architect").decode().strip()==snap["skill_tree"]
    dirs={p.name for p in (HERE/"runs").iterdir() if p.is_dir()}
    assert dirs==EXPECTED
    rec={}
    for name in sorted(EXPECTED):
        p=HERE/"runs"/name
        r=read(p/"receipt.json")
        rec[name]=r
        case,arm=name.split("-")
        expected={"base":baseline,"opt":frozen,"low":frozen,"final":final}[arm]
        assert (r["commit"],r["skill_tree"])==(expected["commit"],expected["skill_tree"])
        assert r["case"]==case and r["startup"]["cwd_matches"] and r["startup"]["prompt_found"]
        assert r["startup"]["turn"]["sandbox_policy"]["type"]=="read-only"
        assert r["startup"]["turn"]["effort"]==("low" if arm=="low" else "medium")
        assert (p/"prompt.txt").read_text()==prompt_for(case) and sha(p/"prompt.txt")==r["prompt_sha256"]
        assert sha(p/"events.jsonl.gz")==r["events_sha256"]
        check_events(p,r["tokens"])
        if r["tokens"] is not None: check_trace(r["trace"],r["tokens"])
        for c in r["children"] or []:
            if c["usage"]: check_trace(c["trace"],c["usage"])
        if r["answer_sha256"]:
            with tempfile.TemporaryDirectory() as work: apply_answer(Path(work),p)
    for case in "ABCE":
        before,after=rec[case+"-base"],rec[case+"-opt"]
        for field in ("source_inputs","schema_sha256","prompt_sha256","cli_version","timeout_s"):
            assert before[field]==after[field],(case,field)
        assert before["command"][:before["command"].index("--output-schema")]==after["command"][:after["command"].index("--output-schema")]
        assert before["startup"]["turn"]["model"]==after["startup"]["turn"]["model"]
    for test,control in (("A-low","A-opt"),("B-final","B-opt"),("E-final","E-opt")):
        for field in ("source_inputs","prompt_sha256","schema_sha256","cli_version","timeout_s"):
            assert rec[test][field]==rec[control][field]
        assert rec[test]["startup"]["turn"]["model"]==rec[control]["startup"]["turn"]["model"]
    current=HERE/"decision-repeat/04-desk"
    new,old=read(current/"receipt.json"),read(ARCHIVE/"receipt.json")
    for field in ("source_files","prompt_sha256","cli_version","node","npm","limit_seconds"):
        assert new[field]==old[field],field
    assert (new["commit"],new["skill_tree"])==(frozen["commit"],frozen["skill_tree"])
    assert old["commit"]==BASE and new["package_unchanged"] and new["inputs_unchanged"]
    for key in ("model","effort","sandbox_policy","approval_policy"):
        assert new["startup"]["turn"][key]==old["startup"]["turn"][key]
    assert (current/"prompt.txt").read_bytes()==(ARCHIVE/"prompt.txt").read_bytes()
    assert sha(current/"answer.txt")==new["answer_sha256"]
    check_events(current,new["completed_usage"])
    check_trace(read(current/"response-usage.json"),new["completed_usage"])
    assert collect()==read(HERE/"metrics.json")
    history=read(HERE/"history.json")
    for phase in ("part6","part7"):
        for record in history[phase]:
            raw=read(REPO/record["receipt"])
            usage=raw.get("turn_usage",raw.get("completed_usage",raw.get("lead_tokens")))
            assert usage==record["usage"] and raw["thread"]==record["thread"]
    print(f"Verified all three skill trees, {len(rec)} source sessions, architecture control, historical counters and {len(manifest)} evidence files.")


if __name__=="__main__":
    verify()
