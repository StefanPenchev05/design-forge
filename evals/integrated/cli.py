import os
import shutil

MODEL = "gpt-6.2-astra"
EFFORT = "medium"
CLI = os.environ.get("CODEX_BIN") or shutil.which("codex") or "/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex"
COMMAND = [CLI, "exec", "--ignore-user-config", "--ignore-rules", "--enable", "skip_host_skill_discovery",
           "--disable", "plugins", "--disable", "apps", "--skip-git-repo-check", "-m", MODEL,
           "-c", f'model_reasoning_effort="{EFFORT}"', "--json"]
