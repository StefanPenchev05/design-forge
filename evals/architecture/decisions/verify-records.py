"""Offline cross-checks for the retained decision receipts and model-visible evidence."""
import argparse
import gzip
import hashlib
import importlib.util
import io
import json
from pathlib import Path
import tarfile

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('decision_runner', HERE / 'run.py')
runner = importlib.util.module_from_spec(spec)
spec.loader.exec_module(runner)


def verify(result):
    setup = json.loads((result / 'run.json').read_text())
    registered = json.loads((HERE / 'registration.json').read_text())
    assert registered == runner.registration()
    assert setup['registration_sha256'] == runner.sha(HERE / 'registration.json')
    assert setup['case_order'] == list(runner.PILOT)
    tree = runner.git('rev-parse', setup['commit'] + ':' + runner.SKILL).decode().strip()
    assert tree == setup['skill_tree']
    with tarfile.open(fileobj=io.BytesIO(runner.git('archive', tree))) as tape:
        entries = {p.name:hashlib.sha256(tape.extractfile(p).read()).hexdigest()
                   for p in tape.getmembers() if p.isfile()}
    digest = hashlib.sha256(json.dumps(entries, sort_keys=True).encode()).hexdigest()
    for case in setup['case_order']:
        out = result / case
        receipt = json.loads((out / 'receipt.json').read_text())
        assert (receipt['commit'], receipt['skill_tree']) == (setup['commit'], tree), case
        assert receipt['skill_inventory_sha256'] == digest, case
        assert entries and receipt['package_unchanged'] and receipt['inputs_unchanged'], case
        assert not receipt['unexpected_top_level_entries'], case
        assert receipt['source_files']['inspection.md'] == runner.sha(HERE / 'cases' / (case + '.md'))
        profile = runner.CASES[case]
        if profile:
            for name, value in registered['dependency_hashes'][profile].items():
                assert receipt['source_files'][name] == value, case
        assert (out / 'prompt.txt').read_bytes() == (HERE / 'common.txt').read_bytes(), case
        assert receipt['answer_sha256'] == runner.sha(out / 'answer.txt'), case
        events = [json.loads(line) for line in gzip.open(out / 'events.jsonl.gz', 'rt') if line.startswith('{')]
        observed = next(e['usage'] for e in events if e['type'] == 'turn.completed')
        assert receipt['completed_usage'] == observed, case
        assert receipt['startup']['cwd_matches'] and receipt['startup']['prompt_found'], case
        assert receipt['startup']['turn']['sandbox_policy']['type'] == 'read-only', case
    print(f'Verified {len(setup["case_order"])} run records against {tree}.')


if __name__ == '__main__':
    p=argparse.ArgumentParser()
    p.add_argument('result',type=Path)
    verify(p.parse_args().result)
