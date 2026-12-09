"""Remove machine-specific locations from supporting exports, keeping before/after hashes."""
import argparse
import gzip
import hashlib
import json
from pathlib import Path
import re

HERE = Path(__file__).resolve().parent


def digest(data):
    return hashlib.sha256(data).hexdigest()


def normalize(directory):
    ledger = directory / "publication.json"
    if ledger.exists():
        raise ValueError("This directory already has a publication ledger")
    replacements = {}
    for folder in ("runs", "reviews", "supplemental"):
        for path in sorted((directory / folder).rglob("*")):
            if path.name in ("answer.json", "prompt.txt") or path.suffix not in (".gz", ".json"):
                continue
            original = path.read_bytes()
            compressed = path.suffix == ".gz"
            raw = gzip.decompress(original) if compressed else original
            source = raw.decode()
            text = source.replace(str(HERE.parents[2]), "<repository>").replace(str(Path.home()), "<home>")
            text = re.sub(r"(?:/private)?/var/folders/[^/]+/[^/]+/T/(?:press-pilot|press-review|matched-observe)-[a-zA-Z0-9_-]+", "<consumer>", text)
            text = re.sub(r"(?:/private)?/var/folders/[^/]+/[^/]+/T/", "<temporary>/", text)
            text = text.replace(Path.home().name, "<account>")
            if text == source:
                continue
            modified = gzip.compress(text.encode(), mtime=0) if compressed else text.encode()
            relative = path.relative_to(directory).as_posix()
            record = {"original_sha256": digest(original), "published_sha256": digest(modified)}
            omission = path.parent / "event-publication.json"
            if compressed and omission.is_file():
                filtered = json.loads(omission.read_text())
                assert record["original_sha256"] == filtered["published_events_sha256"]
                record["after_content_omission_sha256"] = record["original_sha256"]
                record["original_sha256"] = filtered["original_events_sha256"]
            replacements[relative] = record
            path.write_bytes(modified)
    ledger.write_text(json.dumps({
        "scope": "Normalize local account, repository and temporary paths in supporting metadata. Lead answer and prompt files are byte-exact. Counters and original stdout byte counts remain as measured.",
        "files": replacements,
    }, indent=2) + "\n")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    args = parser.parse_args()
    normalize(args.directory.resolve())
