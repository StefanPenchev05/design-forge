"""Line and sentence selections refer only to the immutable Part 5 Git blob."""
import re
import shutil
from inputs import extract

def edit(path, transform):
    lines = path.read_text().splitlines()
    path.write_text("\n".join(out for n, line in enumerate(lines, 1)
                              if (out := transform(n, line)) is not None) + "\n")

def condition(destination, arm):
    if arm == "A":
        return
    extract(destination)
    if arm == "D":
        return
    refs = destination / "references"
    for name in ("creative-discovery", "design-team", "design-research", "designer-prompts"):
        (refs / (name + ".md")).unlink()
    adaptive = arm == "C"
    if not adaptive:
        shutil.rmtree(refs / "libraries")
        shutil.rmtree(destination / "assets/fixtures")
        for name in ("prompt-recipes", "library-selection"):
            (refs / (name + ".md")).unlink()

    def entry(n, line):
        if n == 3:
            return 'description: Design, implement, improve or review web UI and UX in Codex.'
        if n == 8 and not adaptive:
            return line.replace("Skip the recipe index, discovery and library catalog on this path. ", "")
        if n == 10:
            lead, rest = line.split(" Choose the smallest")
            return lead + (" Find the matching heading" + rest.split(" Find the matching heading")[1] if adaptive else "")
        if n == 12:
            return line[line.index("Carry the decision"):]
        if not adaptive and n == 14:
            return line[line.index("Derive [visual direction]"):]
        if not adaptive and n == 16:
            return line[line.index("For a styled foundation"):]
        return line
    edit(destination / "SKILL.md", entry)

    def contract(n, line):
        if n in (14, 15, 21) or (n in (16,30) and not adaptive):
            return None
        if n == 19:
            return line[line.index("Keep confirmed facts"):]
        if n == 27 and not adaptive:
            return line[:line.index("Use the [selected profile]")] + line[line.index("A second theme"):]
        return line
    edit(refs / "design-contract.md", contract)
    if adaptive:
        def recipe(n, line):
            if n == 3:
                return line[line.index("The recipe"):line.index(" Specialist participation")]
            if n == 34:
                return "- **Apply.** Derive navigation" + line.split(" Derive navigation")[1]
            if n == 40:
                return "- **Apply.** Compare structural" + line.split(" Compare structural")[1]
            return line
        edit(refs / "prompt-recipes.md", recipe)
    else:
        # Exact sentence boundaries avoid splitting Markdown paths at their .md suffix.
        for name in ("components","direction-and-assets","interaction-and-reflow","data-and-discovery"):
            def remove_profile(n, line):
                return ". ".join(s for s in line.split(". ") if "libraries/" not in s)
            edit(refs / (name + ".md"), remove_profile)

    for path in destination.rglob("*.md"):
        for target in re.findall(r'\[[^\]]+\]\(([^)# ]+)(?:#[^)]*)?\)', path.read_text()):
            if "://" not in target and not (path.parent / target).exists():
                raise ValueError(f"{path.name}: missing {target}")
