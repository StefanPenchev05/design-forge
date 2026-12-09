"""Dispatch frozen decision cases and retain first attempts. Requires Python 3.12+."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import gzip
import hashlib
import io
import json
import os
from pathlib import Path
import signal
import subprocess
import sys
import tarfile
import tempfile
import time

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[2]
# Import the unchanged Part 6 audit helpers. That runner imports its sibling 'run'.
sys.path.insert(0, str(REPO / 'evals/integrated'))
from cli import CLI, COMMAND
from inputs import dump, sha
from run import audit, inventory, session_path
from telemetry import extract_children, own_turn, output_size, references, rows

BASE = '00b964f'
SKILL = 'skills/ui-architect'
CASES = {
    '01-reading': 'starter', '02-library': 'starter', '03-bench': 'starter',
    '04-desk': 'redux', '05-viewings': 'query', '06-date': 'react-aria',
    '07-live': 'query', '08-parcel': 'starter', '09-duplicate': 'redux',
    '10-templates': None,
}
PILOT = ('01-reading', '03-bench', '04-desk', '06-date', '07-live')
LIMIT = 240


def git(*args):
    return subprocess.check_output(['git', *args], cwd=REPO)


def dependency_bytes(profile, filename):
    if profile in ('redux', 'query'):
        return (HERE / 'environments' / profile / filename).read_bytes()
    directory = 'starter' if profile == 'starter' else 'fixtures/react-aria'
    return git('show', f'{BASE}:{SKILL}/assets/{directory}/{filename}')


def registration():
    files = [HERE / 'common.txt', HERE / 'rubric.md', HERE / 'run.py',
             *sorted((HERE / 'cases').glob('*.md')), *sorted((HERE / 'environments').glob('*/*.json'))]
    return {
        'pilot': list(PILOT), 'all_cases': CASES, 'limit_seconds': LIMIT,
        'frozen_case_files': {p.relative_to(HERE).as_posix(): sha(p) for p in files},
        'baseline_dependency_commit': git('rev-parse', BASE).decode().strip(),
        'dependency_hashes': {
            p: {f: hashlib.sha256(dependency_bytes(p, f)).hexdigest()
                for f in ('package.json', 'package-lock.json')}
            for p in sorted(x for x in set(CASES.values()) if x)
        },
    }


def run_turn(app, args, prompt):
    start = time.monotonic()
    proc = subprocess.Popen(args, cwd=app, text=True, start_new_session=True,
                            stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    try:
        log, errors = proc.communicate(prompt, timeout=LIMIT)
        state = 'completed' if proc.returncode == 0 else 'cli-error'
    except subprocess.TimeoutExpired:
        os.killpg(proc.pid, signal.SIGTERM)
        log, errors = proc.communicate()
        state = 'time-limit'
    return state, proc.returncode, log, errors, round(time.monotonic() - start, 2)


def generate(case, commit, tree, result):
    out = result / case
    out.mkdir()
    with tempfile.TemporaryDirectory(prefix='architecture-decision-') as scratch:
        app = Path(scratch).resolve()
        source = HERE / 'cases' / f'{case}.md'
        (app / 'inspection.md').write_bytes(source.read_bytes())
        dependencies = CASES[case]
        setup = []
        if dependencies:
            for filename in ('package.json', 'package-lock.json'):
                (app / filename).write_bytes(dependency_bytes(dependencies, filename))
            for args in (['npm', 'ci', '--strict-peer-deps', '--no-audit', '--no-fund'],
                         ['npm', 'ls', '--all']):
                p = subprocess.run(args, cwd=app, capture_output=True, text=True)
                setup.append({'command': args, 'exit': p.returncode,
                              'tail': (p.stdout + p.stderr).splitlines()[-4:]})
                if p.returncode:
                    dump(out / 'receipt.json', {'status':'setup-failed', 'setup':setup})
                    return
        guidance = app / 'guidance'
        guidance.mkdir()
        archive = git('archive', tree)
        with tarfile.open(fileobj=io.BytesIO(archive)) as tar:
            tar.extractall(guidance, filter='data')
        package_before = inventory(guidance)
        sources = {p.name: sha(p) for p in app.iterdir() if p.is_file()}
        prompt = (HERE / 'common.txt').read_text()
        (out / 'prompt.txt').write_text(prompt)
        command = [*COMMAND, '-o', str(out / 'answer.txt'), '-']
        state, exit_code, log, errors, seconds = run_turn(app, command, prompt)
        events = [json.loads(line) for line in log.splitlines() if line.startswith('{')]
        (out / 'events.jsonl.gz').write_bytes(gzip.compress(log.encode(), mtime=0))
        thread = next((e.get('thread_id') for e in events if e['type'] == 'thread.started'), None)
        tools = [e['item'] for e in events if e['type'] == 'item.completed']
        shell = [{'command': i['command'], 'exit': i.get('exit_code'),
                  'output_bytes': len(i.get('aggregated_output', '').encode())}
                 for i in tools if i['type'] == 'command_execution']
        startup = audit(thread, app, prompt)
        trace = session_path(thread)
        text_bytes = None
        if trace:
            text_bytes = sum(output_size(e['payload']) for e in own_turn(rows(trace))
                             if e['type'] == 'response_item' and
                             e['payload'].get('type') in ('function_call_output', 'custom_tool_call_output'))
        mentions = references([x['command'] for x in shell])
        answer = out / 'answer.txt'
        receipt = {
            'case': case, 'commit': commit, 'skill_tree': tree, 'skill_files': len(package_before),
            'skill_inventory_sha256': hashlib.sha256(json.dumps(package_before, sort_keys=True).encode()).hexdigest(),
            'package_unchanged': inventory(guidance) == package_before,
            'source_files': sources, 'inputs_unchanged': sources == {p.name: sha(p) for p in app.iterdir() if p.is_file()},
            'unexpected_top_level_entries': sorted(p.name for p in app.iterdir()
                                                   if p.name not in {*sources, 'node_modules', 'guidance'}),
            'setup': setup, 'status': state, 'cli_exit': exit_code, 'thread': thread,
            'command': command, 'cli_version': subprocess.check_output([CLI, '--version'], text=True).strip(),
            'node': subprocess.check_output(['node','--version'],text=True).strip(),
            'npm': subprocess.check_output(['npm','--version'],text=True).strip(),
            'elapsed_seconds': seconds, 'limit_seconds': LIMIT, 'startup': startup,
            'completed_usage': next((e.get('usage') for e in reversed(events) if e['type'] == 'turn.completed'), None),
            'shell': shell, 'shell_output_bytes': sum(x['output_bytes'] for x in shell),
            'tool_return_text_bytes': text_bytes, 'guidance_mentions_in_read_commands': mentions,
            'repeated_mentions': {p: mentions.count(p) for p in set(mentions) if mentions.count(p) > 1},
            'child_sessions': extract_children(thread) if thread else None,
            'prompt_sha256': sha(out / 'prompt.txt'), 'answer_sha256': sha(answer) if answer.is_file() else None,
            'stderr_bytes': len(errors.encode()), 'cli_diagnostics': [i.get('message') for i in tools if i['type']=='error'],
        }
        dump(out / 'receipt.json', receipt)
        print(case, state, seconds, flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('action', choices=('register', 'verify', 'run'))
    parser.add_argument('--snapshot')
    parser.add_argument('--result', type=Path)
    parser.add_argument('--jobs', type=int, default=2)
    args = parser.parse_args()
    regfile = HERE / 'registration.json'
    if args.action == 'register':
        if regfile.exists():
            parser.error('registration.json already exists')
        dump(regfile, registration())
        return
    if json.loads(regfile.read_text()) != registration():
        parser.error('protocol inputs differ from the registration')
    if args.action == 'verify':
        print('Registered decision cases, dependencies, rubric and runner match.')
        return
    if not args.snapshot or args.result is None or args.jobs < 1:
        parser.error('run requires --snapshot and --result and at least one worker')
    commit = git('rev-parse', args.snapshot + '^{commit}').decode().strip()
    tree = git('rev-parse', f'{commit}:{SKILL}').decode().strip()
    result = args.result.resolve()
    result.mkdir(parents=True, exist_ok=False)
    dump(result / 'run.json', {'commit':commit, 'skill_tree':tree, 'registration_sha256':sha(regfile),
                                'case_order':PILOT, 'max_concurrent':args.jobs})
    with ThreadPoolExecutor(max_workers=args.jobs) as pool:
        futures = [pool.submit(generate, case, commit, tree, result) for case in PILOT]
        for future in futures:
            future.result()


if __name__ == '__main__':
    main()
