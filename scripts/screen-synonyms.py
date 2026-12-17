#!/usr/bin/env python3
"""Screen pathology questions/cases for names that mean the same thing.

Input: a JSON list of items {src, lec, id, prompt, options[], ci?, cis?, best?, roles?}
(dump it in the browser: MCQ center collect(1..79), VPQ_NECROPSY_DIFFERENTIAL_CASES, published Final cards).
Synonym groups come from pathology-synonyms.js (loaded with node).

Flags
  A  two answer options are different names for the same disease (e.g. "Lymphoma" + "Lymphosarcoma").
     Highest priority when one of them is the correct answer: a student who picks the synonym is marked wrong.
  B  a case's "best" diagnosis has a synonym among its wrong options.
Report: markdown to stdout.

Usage: python3 scripts/screen-synonyms.py items.json > report.md
"""
import json, re, subprocess, sys, unicodedata, collections, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
groups = json.loads(subprocess.check_output(
    ['node', '-e', "global.window={};require('./pathology-synonyms.js');process.stdout.write(JSON.stringify(window.VPQ_PATH_SYNONYMS.groups))"],
    cwd=ROOT))

def strip(s):
    s = unicodedata.normalize('NFD', str(s or ''))
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    return s.replace('’', "'").replace('–', '-').replace('—', '-')
def norm(s):
    return re.sub(r'\s+', ' ', re.sub(r"[^a-z0-9' -]", ' ', strip(s).lower())).strip()
def is_acro(t):
    return ' ' not in t and len(t) <= 6 and re.fullmatch(r'[A-Za-z0-9-]+', t) and len(re.findall('[A-Z]', t)) >= 2

PAT = []
for gi, g in enumerate(groups):
    for t in g:
        if is_acro(t):
            PAT.append((gi, t, True, re.compile(r'(^|[^A-Za-z0-9])' + re.escape(t) + r'($|[^A-Za-z0-9])')))
        else:
            PAT.append((gi, t, False, re.compile(r'(^|[^a-z0-9])' + re.escape(norm(t)) + r'($|[^a-z0-9])')))

def names_in(text):
    """{group: set(of names used)} for one option."""
    raw, n, out = strip(text), norm(text), collections.defaultdict(set)
    for gi, t, acro, rx in PAT:
        if rx.search(raw if acro else n):
            out[gi].add(norm(t))
    # drop a name that is part of a longer matched name in the same group ("canker" inside "equine canker")
    for gi, s in out.items():
        out[gi] = {a for a in s if not any(a != b and a in b for b in s)}
    return out

items = json.load(open(sys.argv[1]))
flags = []
for it in items:
    opts = [str(o if not isinstance(o, dict) else o.get('text', o.get('name', ''))) for o in (it.get('options') or [])]
    correct = set(it.get('cis') or ([it['ci']] if isinstance(it.get('ci'), int) else []))
    if it.get('roles'):
        correct = {i for i, r in enumerate(it['roles']) if r == 'best'}
    found = [names_in(o) for o in opts]
    for i in range(len(opts)):
        for j in range(i + 1, len(opts)):
            for gi in set(found[i]) & set(found[j]):
                a, b = found[i][gi], found[j][gi]
                if a == b:            # same wording in both options -> qualifiers differ, not a synonym clash
                    continue
                if (a & b):            # share a name; the other option merely adds a synonym in brackets
                    continue
                sev = 'A1' if (i in correct) != (j in correct) else 'A2'
                flags.append((sev, it, groups[gi][0], opts[i], opts[j]))

order = {'A1': 0, 'A2': 1}
flags.sort(key=lambda f: (order[f[0]], f[1]['src'], str(f[1]['lec']), str(f[1]['id'])))
print('# Synonym screening report\n')
print(f'Items screened: {len(items)} ({dict(collections.Counter(i["src"] for i in items))}); synonym groups: {len(groups)}.\n')
print('**A1** = the correct answer and a wrong option are two names for the same thing (a student can be marked wrong for a correct answer). '
      '**A2** = two wrong options are the same thing (weak distractor).\n')
for sev in ('A1', 'A2'):
    fs = [f for f in flags if f[0] == sev]
    print(f'\n## {sev}: {len(fs)}\n')
    if fs:
        print('| Source | Lecture | Item | Group | Option | Option |\n|---|---|---|---|---|---|')
        for _, it, g, a, b in fs:
            esc = lambda x: str(x).replace('|', '/')[:90]
            print(f"| {it['src']} | {it['lec']} | {esc(it['id'])} | {g} | {esc(a)} | {esc(b)} |")

# ── C: the same disease named differently in different places (search/matching risk, not an error) ──
usage = collections.defaultdict(lambda: collections.defaultdict(collections.Counter))
for it in items:
    texts = [it.get('prompt') or ''] + [str(o) for o in (it.get('options') or [])] + [it.get('best') or '']
    for t in texts:
        for gi, names in names_in(t).items():
            for nm in names:
                usage[gi][nm][it['src']] += 1
multi = [(gi, u) for gi, u in usage.items() if len(u) > 1]
multi.sort(key=lambda x: -sum(sum(c.values()) for c in x[1].values()))
print(f'\n## C: diseases used under more than one name across the game: {len(multi)}\n')
print('Not errors. These are the places where a search or a photo/question match on one name would miss the others. '
      'The synonym list now links them, so atlas search finds every name.\n')
print('| Disease (preferred name) | Names in use (count by place) |\n|---|---|')
for gi, u in multi:
    parts = []
    for nm, c in sorted(u.items(), key=lambda kv: -sum(kv[1].values())):
        parts.append(f"{nm} ({', '.join(f'{k} {v}' for k, v in c.most_common())})")
    print(f"| {groups[gi][0]} | {'; '.join(parts)} |")

# ── D: likely synonyms not yet in the list: atlas titles written "Name A (Name B)" ──
known = {norm(t) for g in groups for t in g}
SKIP = re.compile(r'\b(dog|dogs|cat|cats|horse|horses|cattle|cow|calf|calves|sheep|goat|goats|pig|pigs|swine|bird|birds|chicken|poultry|'
                  r'ruminants?|camelids?|equine|canine|feline|bovine|ovine|porcine|caprine|young|adult|neonatal?|gross|histo|histology|'
                  r'cytology|type|grade|stage|left|right|acute|chronic|early|late|normal|review|practice|diagram|compare|example|'
                  r'and|vs|lecture|slide)\b', re.I)
cand = collections.OrderedDict()
for it in items:
    if it['src'] != 'atlas':
        continue
    m = re.match(r'^\s*([^()]{3,70}?)\s*\(([^()]{3,60})\)\s*$', it.get('prompt') or '')
    if not m:
        continue
    a, b = m.group(1).strip(' —-'), m.group(2).strip()
    if SKIP.search(b) or re.search(r'\d', b) or ',' in b or ';' in b:
        continue
    if norm(a) in known and norm(b) in known:
        continue
    cand.setdefault((a, b), it['lec'])
print(f'\n## D: possible synonyms to review ({len(cand)}), from atlas titles "Name A (Name B)"\n')
print('Some are true synonyms, some are causes or subtypes. Only true synonyms should be added to pathology-synonyms.js.\n')
print('| Lecture | Name A | Name B |\n|---|---|---|')
for (a, b), lec in cand.items():
    print(f'| {lec} | {a} | {b} |')
