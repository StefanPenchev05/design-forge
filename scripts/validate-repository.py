"""Validate the skill as a consumer would receive it. Requires Python 3 and PyYAML."""

import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path
from urllib.parse import unquote, urlsplit

import yaml


ROOT = Path(__file__).resolve().parents[1]
NAME = "design-forge"
HISTORICAL = "861cfe7"
SOURCE = ROOT / "skills" / NAME
GENERATED = shutil.ignore_patterns("node_modules", "dist", "test-results", "playwright-report", ".DS_Store")


def check_links(document, boundary, archived_paths=None):
    # The maintained docs use inline Markdown links. Code samples are examples.
    prose = re.sub(r"^`{3,}.*?^`{3,}[^\n]*", "", document.read_text(), flags=re.M | re.S)
    prose = re.sub(r"`[^`\n]*`", "", prose)
    for target in re.findall(r"!?\[[^\]\n]*\]\(([^)\n]+)\)", prose):
        parsed = urlsplit(target.strip("<>"))
        if parsed.scheme in {"http", "https"} or not parsed.path:
            continue
        path = (document.parent / unquote(parsed.path)).resolve()
        if path != boundary and boundary not in path.parents:
            raise ValueError(f"{document.name}: resource escapes package: {target}")
        relative = path.relative_to(boundary).as_posix()
        if relative.startswith("skills/ui-architect/") and archived_paths is not None:
            if relative in archived_paths:
                continue
            # A source ZIP or shallow clone may lack the historical Git object.
            successor = boundary / "skills/design-forge" / relative.removeprefix("skills/ui-architect/")
            if not archived_paths and successor.exists():
                continue
        if not path.exists():
            raise ValueError(f"{document.name}: missing {target}")


def check_package(package, expected_name=None):
    # Archived copy-check harnesses call this function with an old installation.
    expected_name = expected_name or package.name
    if expected_name not in (NAME, "ui-architect"):
        raise ValueError(f"Unknown skill name: {expected_name}")
    skill = package / "SKILL.md"
    match = re.match(r"\A---\n(.+?)\n---\n", skill.read_text(), re.S)
    if not match:
        raise ValueError("Missing YAML frontmatter in SKILL.md")
    metadata = yaml.safe_load(match.group(1))
    if not isinstance(metadata, dict) or metadata.get("name") != package.name or package.name != expected_name:
        raise ValueError(f"Skill name and directory must both be {expected_name}")
    if not isinstance(metadata.get("description"), str) or not metadata["description"].strip():
        raise ValueError("A discovery description is required")
    for path in package.rglob("*"):
        if path.is_symlink() and (not path.exists() or package not in path.resolve().parents):
            raise ValueError(f"Unresolved or external symlink: {path}")
        if path.suffix == ".md" and path.is_file():
            check_links(path, package)
    starter = package / "assets" / "starter"
    for filename in ("package.json", "package-lock.json", "index.html"):
        if not (starter / filename).is_file():
            raise ValueError(f"Missing starter resource: {filename}")


def main():
    if sorted((ROOT / "skills").glob("*/SKILL.md")) != [SOURCE / "SKILL.md"]:
        raise ValueError(f"Expected exactly one active skill at {SOURCE}")
    with tempfile.TemporaryDirectory(prefix="design-forge-install-") as temp:
        target = Path(temp).resolve() / ".agents" / "skills" / NAME
        shutil.copytree(SOURCE, target, ignore=GENERATED, symlinks=True)
        check_package(target, NAME)
    documents = [p for p in ROOT.glob("*.md") if p.name not in {
        "lovable-ui-systems-investigation.md", "ui-architect-implementation-plan.md"}]
    historical_tree = subprocess.run(
        ["git", "ls-tree", "-r", "-t", "--name-only", HISTORICAL], cwd=ROOT, text=True, capture_output=True
    )
    archived_paths = set(historical_tree.stdout.splitlines())
    for folder in ("docs", "evals"):
        documents.extend((ROOT / folder).rglob("*.md"))
    for path in documents:
        historical = not archived_paths or path.relative_to(ROOT).as_posix() in archived_paths
        evidence = path.is_relative_to(ROOT / "evals") or path == ROOT / "docs/preview-review.md"
        check_links(path, ROOT, archived_paths if historical and evidence else None)
    print("Validated metadata, copied skill resources, starter entry points and repository documentation links.")


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, yaml.YAMLError) as error:
        sys.exit(str(error))
