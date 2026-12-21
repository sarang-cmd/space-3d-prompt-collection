import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
errors = []

def read(name):
    with open(os.path.join(ROOT, name), "r", encoding="utf-8") as f:
        return f.read()

COMMIT_MSG = "Add 30 space 3D prompts for GPT-6.3 Astra with analysis and revision notes"
files = ["README.md", "prompts.json", "ANALYSIS.md"]
for name in files:
    t = read(name)
    for bad in ("\u2014", "\u2013"):
        if bad in t:
            errors.append("dash %r found in %s" % (bad, name))
    non = sorted(set(c for c in t if ord(c) > 127))
    if non:
        errors.append("non-ASCII chars in %s: %r" % (name, non))
for bad in ("\u2014", "\u2013"):
    if bad in COMMIT_MSG:
        errors.append("dash in commit message")

data = json.loads(read("prompts.json"))
if set(data.keys()) != {"title", "prompts"}:
    errors.append("prompts.json keys are %r" % sorted(data.keys()))
prompts = data["prompts"]
if len(prompts) != 30:
    errors.append("prompt count is %d, expected 30" % len(prompts))
for i, p in enumerate(prompts, 1):
    if set(p.keys()) != {"title", "prompt"}:
        errors.append("prompt %d keys are %r" % (i, sorted(p.keys())))
    n = len(p["prompt"])
    if n < 3500 or n > 7000:
        errors.append("prompt %d length %d outside 3500..7000" % (i, n))
    for need in ("Create a maximum-ambition", "This must not be",
                 'mapping "three" and "three/addons/" to the same pinned version',
                 "Everything procedural; no external assets",
                 "#### FIRST FRAME", "#### MOTION IN MANY SYSTEMS",
                 "#### LIVING DETAIL AND SCALE", "#### CONTROLS AND CAMERAS",
                 "#### PERFORMANCE AS A FIRST-CLASS FEATURE",
                 "devicePixelRatio clamped to 2. The outcome:"):
        if need not in p["prompt"]:
            errors.append("prompt %d missing %r" % (i, need))

readme = read("README.md")
summaries = re.findall(r"<summary><strong>(\d\d)\. (.+?)</strong></summary>", readme)
if len(summaries) != 30:
    errors.append("README has %d prompt summaries" % len(summaries))
for i, (num, title) in enumerate(summaries, 1):
    if int(num) != i:
        errors.append("README summary order broken at %s" % num)
    if title != prompts[i - 1]["title"]:
        errors.append("README title mismatch at %d: %r vs %r" % (i, title, prompts[i - 1]["title"]))

blocks = re.findall(r"```text\n(.*?)\n```", readme, flags=re.S)
if len(blocks) != 30:
    errors.append("README has %d prompt code blocks" % len(blocks))
for i, b in enumerate(blocks, 1):
    if i <= len(prompts) and b != prompts[i - 1]["prompt"]:
        errors.append("README prompt body differs from JSON at %d" % i)

index_titles = re.findall(r"^\| (\d+) \| \[(.+?)\]\(#prompt-\d\d\) \|$", readme, flags=re.M)
if len(index_titles) != 30:
    errors.append("README index has %d rows" % len(index_titles))
for i, (num, title) in enumerate(index_titles, 1):
    if int(num) != i or title != prompts[i - 1]["title"]:
        errors.append("README index mismatch at %d" % i)

for need in ("## Why these prompts work", "## Revision pass", "## Honest limits", "## Files"):
    if need not in readme:
        errors.append("README missing section %r" % need)

lengths = [len(p["prompt"]) for p in prompts]
print("prompts:", len(prompts), "min:", min(lengths), "max:", max(lengths), "total:", sum(lengths))
print("README chars:", len(readme), "JSON chars:", len(read("prompts.json")), "ANALYSIS chars:", len(read("ANALYSIS.md")))
if errors:
    print("FAILED")
    for e in errors:
        print(" -", e)
    sys.exit(1)
print("ALL CHECKS PASSED")
