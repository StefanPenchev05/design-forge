"""Reconstruct the common application and condition documents from the frozen Git tree."""
import hashlib
import io
import json
from pathlib import Path
import subprocess
import tarfile

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[1]
BASE = "8f89a33a211f2d2626a7e7e6ff01e945301d5ed7"
SKILL = BASE + ":skills/ui-architect"

def blob(path):
    return subprocess.check_output(["git", "show", SKILL + "/" + path], cwd=REPO)

def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def dump(path, value):
    path.write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n")

def starter(app):
    app.mkdir(parents=True, exist_ok=True)
    (app / "src").mkdir()
    for name in ("package.json", "package-lock.json", "tsconfig.json", "vite.config.ts", "biome.json"):
        data = blob("assets/starter/" + name)
        if name.startswith("package"):
            data = data.replace(b'"ui-architect-starter"', b'"pilot-application"')
        (app / name).write_bytes(data)
    (app / "index.html").write_text('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Collection</title></head><body style="margin:0"><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>\n')
    (app / "src/main.tsx").write_text('import { createRoot } from "react-dom/client";\nimport App from "./App";\ncreateRoot(document.getElementById("root")!).render(<App />);\n')
    (app / "src/App.tsx").write_text('export default function App() { return <main />; }\n')

def extract(destination):
    archive = subprocess.check_output(["git", "archive", SKILL], cwd=REPO)
    destination.mkdir(parents=True)
    with tarfile.open(fileobj=io.BytesIO(archive)) as stream:
        stream.extractall(destination, filter="data")
