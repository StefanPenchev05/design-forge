"""Publish a generator event log with selected package stdout replaced by digests."""
import argparse
import gzip
import hashlib
import json
from pathlib import Path


def publish(directory, ids):
    path = directory / "events.jsonl.gz"
    receipt = json.loads((directory / "receipt.json").read_text())
    original = path.read_bytes()
    digest = lambda data: hashlib.sha256(data).hexdigest()
    if digest(original) != receipt["events_sha256"]:
        raise ValueError("Expected the original event stream from the generator")
    rows = [json.loads(line) for line in gzip.decompress(original).splitlines()]
    omitted = {}
    for row in rows:
        item = row.get("item", {})
        if row["type"] != "item.completed" or item.get("id") not in ids:
            continue
        if item["type"] != "command_execution":
            raise ValueError("Only completed shell stdout can be omitted")
        payload = item["aggregated_output"].encode()
        omitted[item["id"]] = {
            "bytes": len(payload), "sha256": digest(payload), "command": item["command"],
        }
        item["aggregated_output"] = "[Package output omitted. See event-publication.json.]"
    if set(omitted) != set(ids):
        raise ValueError("One or more selected shell items were missing")
    sanitized = gzip.compress(b"".join((json.dumps(row, ensure_ascii=False) + "\n").encode() for row in rows), mtime=0)
    record = {
        "reason": "Omit shell output containing third-party package source or metadata.",
        "original_events_sha256": digest(original), "published_events_sha256": digest(sanitized),
        "omitted_stdout": omitted,
    }
    (directory / "event-publication.json").write_text(json.dumps(record, indent=2) + "\n")
    path.write_bytes(sanitized)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("run", type=Path)
    parser.add_argument("item_ids", nargs="+")
    args = parser.parse_args()
    publish(args.run, args.item_ids)
