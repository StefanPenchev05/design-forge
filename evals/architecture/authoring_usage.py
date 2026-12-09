"""Read host counters for the three authoring agents, outside the experimental lead costs."""
import json
from pathlib import Path
import sys


ROLES = {
    "01a2584f-f3c4-7cf1-a649-4b6c8a85d6cb": "fixture author",
    "01a25850-0886-7942-a478-6b279a0ab2f1": "decision evaluation coordinator",
    "01a25850-1f2a-7a91-a11a-583f221a67a0": "recruitment repeat coordinator",
}


def inspect(thread):
    sessions = Path.home() / ".codex" / "sessions"
    source = next(sessions.glob(f"*/*/*/*{thread}.jsonl"), None)
    if source is None:
        return {"available": False, "thread": thread}

    # The host can replay the parent transcript before the child starts its turn.
    rows = [json.loads(line) for line in source.read_text().splitlines()]
    starts = [
        index for index, row in enumerate(rows)
        if row["type"] == "event_msg" and row["payload"].get("type") == "task_started"
    ]
    if not starts:
        return {"available": False, "thread": thread}

    usage = None
    context = {}
    elapsed = None
    tool_calls = 0
    returned_bytes = 0
    completed = False
    for row in rows[starts[-1]:]:
        payload = row["payload"]
        kind = payload.get("type")
        if row["type"] == "turn_context":
            context = {key: payload.get(key) for key in ("model", "effort")}
        elif row["type"] == "event_msg" and kind == "token_count" and payload.get("info"):
            usage = payload["info"].get("total_token_usage")
        elif row["type"] == "event_msg" and kind == "task_complete":
            completed = True
            elapsed = payload.get("duration_ms")
        elif row["type"] == "response_item":
            if kind in ("custom_tool_call", "function_call", "web_search_call"):
                tool_calls += 1
            if kind in ("custom_tool_call_output", "function_call_output"):
                output = payload.get("output")
                if isinstance(output, str):
                    returned_bytes += len(output.encode())
                elif isinstance(output, list):
                    returned_bytes += sum(
                        len(item.get("text", "").encode()) for item in output if isinstance(item, dict)
                    )

    return {
        "available": True,
        "thread": thread,
        **context,
        "completed": completed,
        "elapsed_ms": elapsed,
        "reported_session_usage": usage,
        "own_turn_tool_calls": tool_calls,
        "own_turn_tool_output_text_bytes": returned_bytes,
    }


if __name__ == "__main__":
    data = {role: inspect(thread) for thread, role in ROLES.items()}
    Path(sys.argv[1]).write_text(json.dumps(data, indent=2) + "\n")
