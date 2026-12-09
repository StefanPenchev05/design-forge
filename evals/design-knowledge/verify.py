"""Verify the frozen skill, its reachable references, and retained release checks offline."""
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path
from urllib.parse import unquote, urlsplit

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
PACKAGE = "skills/ui-architect"
BASE = "485da9b93ad7858991a338674b11dc9890b20364"


def git(*args):
    return subprocess.check_output(["git", *args], cwd=ROOT, text=True).strip()


def load(name):
    return json.loads((HERE / name).read_text())


def check_references(package, files):
    """Check local inline links including fragments. Walk the skill's index to each profile."""
    markdown = {name: (package / name).read_text() for name in files if name.endswith(".md")}
    links = {}
    headings = {}
    for name, content in markdown.items():
        prose = re.sub(r"^```.*?^```[^\n]*", "", content, flags=re.M | re.S)
        slugs = set()
        for heading in re.findall(r"^#{1,6}\s+(.+)$", prose, re.M):
            slug = re.sub(r"[^\w\s-]", "", heading.strip().lower()).replace(" ", "-")
            suffix = 1
            base = slug
            while slug in slugs:
                slug = f"{base}-{suffix}"
                suffix += 1
            slugs.add(slug)
        headings[name] = slugs
        prose = re.sub(r"`[^`\n]*`", "", prose)
        links[name] = re.findall(r"!?\[[^\]\n]*\]\(([^)\n]+)\)", prose)

    routes = {name: set() for name in markdown}
    fragments = 0
    for name, targets in links.items():
        for target in targets:
            link = urlsplit(target.strip("<>"))
            if link.scheme or link.netloc:
                continue
            path = package / name
            if link.path:
                path = (path.parent / unquote(link.path)).resolve()
            dest = path.relative_to(package).as_posix()
            if not path.exists():
                raise ValueError(f"{name}: missing {target}")
            if dest not in markdown:
                continue
            routes[name].add(dest)
            if link.fragment:
                if unquote(link.fragment) not in headings[dest]:
                    raise ValueError(f"{name}: missing heading {target}")
                fragments += 1

    reachable = {"SKILL.md"}
    pending = list(reachable)
    while pending:
        for dest in routes[pending.pop()] - reachable:
            reachable.add(dest)
            pending.append(dest)
    for name in markdown:
        if name.startswith(("references/design-knowledge/", "references/libraries/", "references/architecture/")):
            if name not in reachable:
                raise ValueError(f"No route from the skill entry to {name}")
    return fragments, len(reachable)


def main():
    initial = load("initial-snapshot.json")
    final = load("snapshot.json")
    for filename in ("initial-snapshot.json", "snapshot.json"):
        subprocess.run([sys.executable, "-B", "evals/architecture/snapshot.py", "--manifest", HERE / filename],
                       cwd=ROOT, check=True)
    # Historical artifacts and all other original package content must match the initial checkout.
    allowed = {"SKILL.md", "references/design-contract.md", "references/design-research.md",
               "references/designer-prompts.md", "references/visual-review.md"}
    changed = git("diff", "--name-only", BASE, final["commit"]).splitlines()
    for path in changed:
        if path.removeprefix(PACKAGE + "/") not in allowed and not path.startswith(PACKAGE + "/references/design-knowledge/"):
            raise ValueError(f"Unexpected historical or package change in the frozen commit: {path}")

    with tempfile.TemporaryDirectory() as work:
        package = Path(work).resolve()
        archived = subprocess.Popen(["git", "archive", final["skill_tree"]], stdout=subprocess.PIPE, cwd=ROOT)
        subprocess.run(["tar", "-xf", "-", "-C", package], stdin=archived.stdout, check=True)
        archived.stdout.close()
        if archived.wait():
            raise ValueError("Skill archive failed")
        fragments, reachable = check_references(package, final["files"])

    for manifest, name in ((final, "package-checks.json"), (initial, "initial-package-checks.json")):
        checks = load(name)
        assert checks["skill_tree"] == manifest["skill_tree"] and checks["clean_package"]
        for rows in checks["checks"].values():
            assert rows and all(row["exit"] == 0 for row in rows)
    dispatch = load("dispatch-checks.json")
    assert all(row["exit"] == 0 for row in dispatch["commands"])
    for filename, digest in dispatch["source_files_sha256"].items():
        assert final["files"]["assets/fixtures/service-dispatch/" + filename] == digest

    browser = load("interop/rendered/checks.json")
    assert [row["width"] for row in browser["states"]] == [320, 768, 1440]
    for row in browser["states"]:
        assert row["recovered"] and row["validLabel"] and row["keyboardRejectionFocus"]
        assert not (row["overlay"] or row["horizontalOverflow"] or row["diagnostics"])
        assert (HERE / "interop/rendered" / f'{row["width"]}-invalid.png').read_bytes().startswith(b"\x89PNG")
    sources = {s["subject"]: s for s in load("interop/material-render.json")["observations"]}
    for subject in ("layout", "roles", "interaction", "motion"):
        assert sources[subject]["status"] == 200 and sources[subject]["foundSubjectInContent"]
    print(f"Checked {fragments} internal heading links, {reachable} reachable Markdown files, both clean builds and the dispatch and browser receipts.")


if __name__ == "__main__":
    main()
