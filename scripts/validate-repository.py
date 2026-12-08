"""Validate the skill as a consumer would receive it. Requires Python 3 and PyYAML."""

import re
import shutil
import sys
import tempfile
from pathlib import Path
from urllib.parse import unquote, urlsplit

import yaml


ROOT = Path(__file__).resolve().parents[1]
NAME = "ui-architect"
SOURCE = ROOT / "skills" / NAME
GENERATED = shutil.ignore_patterns("node_modules", "dist", "test-results", "playwright-report", ".DS_Store")


def check_links(document, boundary):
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
        if not path.exists():
            raise ValueError(f"{document.name}: missing {target}")


def check_package(package):
    skill = package / "SKILL.md"
    match = re.match(r"\A---\n(.+?)\n---\n", skill.read_text(), re.S)
    if not match:
        raise ValueError("Missing YAML frontmatter in SKILL.md")
    metadata = yaml.safe_load(match.group(1))
    if not isinstance(metadata, dict) or metadata.get("name") != package.name or package.name != NAME:
        raise ValueError("Skill name and directory must both be ui-architect")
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
    with tempfile.TemporaryDirectory(prefix="ui-architect-install-") as temp:
        target = Path(temp).resolve() / ".agents" / "skills" / NAME
        shutil.copytree(SOURCE, target, ignore=GENERATED, symlinks=True)
        check_package(target)
    documents = [ROOT / "README.md", ROOT / "AGENTS.md"]
    for folder in ("docs", "evals"):
        documents.extend((ROOT / folder).rglob("*.md"))
    for path in documents:
        check_links(path, ROOT)
    print("Validated metadata, copied skill resources, starter entry points and repository documentation links.")


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, yaml.YAMLError) as error:
        sys.exit(str(error))
