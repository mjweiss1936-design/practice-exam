"""Check the practice exam question bank.

Usage:  python check_bank.py
Reads bank.js (domains, exams) and every bank-<author>.js, then reports
broken files, malformed questions, duplicate ids, domain and answer-position
balance, near-duplicate questions, and whether each exam matches the blueprint.
"""
import json, re, sys, itertools
from pathlib import Path
from collections import Counter

HERE = Path(__file__).parent
AUTHORS = {"claude": "cl-", "chatgpt": "gpt-", "grok": "grok-"}
problems = 0

def bad(msg):
    global problems
    problems += 1
    print("  ✕ " + msg)

setup = (HERE / "bank.js").read_text(encoding="utf-8")
domains = {k: (n, int(c)) for k, n, c in re.findall(r'^\s*(\w+):\s*\{name:"([^"]+)",\s*n:(\d+)\}', setup, re.M)}
exam_defs = re.findall(r'\{id:(\d+),\s*title:"([^"]+)",\s*from:\["(\w+)",(\d)\],\s*q:\[([^\]]*)\]\}', setup)

bank = {}
for author, pre in AUTHORS.items():
    f = HERE / f"bank-{author}.js"
    print(f"\n== {f.name}")
    if not f.exists():
        bad("file missing"); continue
    text = f.read_text(encoding="utf-8")
    m = re.search(r'addQuestions\(\s*"(\w+)"\s*,\s*(\[.*\])\s*\)\s*;?\s*$', text, re.S)
    if not m:
        bad('wrapper broken: expected addQuestions("%s", [ … ]); at the end of the file' % author); continue
    if m.group(1) != author:
        bad(f'wrapper names "{m.group(1)}", expected "{author}"')
    try:
        qs = json.loads(m.group(2))
    except json.JSONDecodeError as e:
        bad(f"not valid JSON: {e.msg} at line {text[:m.start(2)].count(chr(10)) + e.lineno}, column {e.colno}"); continue
    print(f"  {len(qs)} questions")
    doms, pos = Counter(), Counter()
    for k, q in enumerate(qs):
        qid = q.get("id", f"#{k+1}")
        # Most authors write exams 1 and 2; any other number must belong to an exam set up in bank.js.
        if q.get("exam") not in (1, 2) and (author, str(q.get("exam"))) not in {(a, n) for _, _, a, n, _ in exam_defs}:
            bad(f"{qid}: exam must be 1 or 2, or an exam number set up for {author} in bank.js")
        for field in ("id", "exam", "d", "topic", "stem", "opts", "ans", "why", "ref"):
            if field not in q: bad(f"{qid}: missing {field}")
        if not str(q.get("id", "")).startswith(pre): bad(f"{qid}: id must start with {pre}")
        if qid in bank: bad(f"{qid}: duplicate id")
        if q.get("d") not in domains: bad(f"{qid}: unknown domain {q.get('d')!r}")
        opts = q.get("opts")
        if not isinstance(opts, list) or len(opts) not in (4, 5): bad(f"{qid}: needs 4 choices (5 only for a full scale, like Schedule I–V)")
        elif len(set(o.strip().lower() for o in opts)) < len(opts): bad(f"{qid}: two choices are the same")
        a = q.get("ans")
        if not isinstance(a, int) or not isinstance(opts, list) or not 0 <= a < len(opts): bad(f"{qid}: ans out of range")
        if re.search(r"\b(all|none) of the above\b", " ".join(map(str, opts or [])), re.I): bad(f"{qid}: uses all/none of the above")
        if isinstance(opts, list) and isinstance(a, int) and 0 <= a < len(opts):
            longest = max(len(o) for o in opts)
            if len(opts[a]) == longest and len(opts[a]) > 1.6 * sorted(map(len, opts))[-2]:
                print(f"  ⚠ {qid}: the right answer is much longer than the others")
        bank[qid] = {**q, "by": author}
        doms[q.get("d")] += 1; pos[a] += 1
    print("  by domain: " + " · ".join(f"{k} {doms[k]}" for k in domains))
    print("  answer position: " + " · ".join(f"{'ABCDE'[i]} {pos[i]}" for i in range(5 if pos[4] else 4)))
    if qs and max(pos.values()) > 0.4 * len(qs): print("  ⚠ answer positions are lopsided")

# near-duplicates across all authors (shared-word overlap of stems)
def words(s): return set(w for w in re.findall(r"[a-z]{4,}", s.lower()))
items = list(bank.values())
dups = []
for x, y in itertools.combinations(items, 2):
    a, b = words(x["stem"]), words(y["stem"])
    if a and b and len(a & b) / len(a | b) > 0.55:
        dups.append((x["id"], y["id"]))
print("\n== Pool")
print(f"  {len(bank)} questions · " + " · ".join(f"{k} {sum(1 for q in items if q['d']==k)}" for k in domains))
for x, y in dups: print(f"  ⚠ {x} and {y} look very similar")

exams = []
for i, t, au, n, ids in exam_defs:
    hand = re.findall(r'"([^"]+)"', ids)
    exams.append((int(i), f"{t} ({au} exam {n})", hand or sorted(q["id"] for q in items if q["by"] == au and q.get("exam") == int(n))))
print("\n== Exams")
used = Counter()
for i, title, ids in exams:
    for q in ids: used[q] += 1
    missing = [q for q in ids if q not in bank]
    dc = Counter(bank[q]["d"] for q in ids if q in bank)
    pc = Counter(bank[q]["ans"] for q in ids if q in bank)
    line = f"  {title}: {len(ids)} questions"
    if ids: line += " · " + " · ".join(f"{k} {dc[k]}/{n}" for k, (_, n) in domains.items())
    if ids:
        line += " · answers " + " ".join(f"{'ABCDE'[k]}{pc[k]}" for k in range(5 if pc[4] else 4))
        if len(ids) >= 30 and any(dc[k] != n for k, (_, n) in domains.items()): line += "  ⚠ domain mix off"
    print(line)
    for q in missing: bad(f"{title}: {q} is not in the bank")
for q, c in used.items():
    if c > 1: bad(f"{q} is used in {c} exams")

print("\n" + ("✓ No problems found." if not problems else f"{problems} problem(s) found."))
sys.exit(1 if problems else 0)
