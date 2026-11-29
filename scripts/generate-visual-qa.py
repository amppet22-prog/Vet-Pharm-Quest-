#!/usr/bin/env python3
"""Create a self-contained contact sheet index for CI room screenshots.

No cloud/user data: all filenames come from the isolated browser smoke test.
"""
from pathlib import Path
from datetime import datetime, timezone
import html
import sys

ROOT = Path("artifacts/game-visual-smoke")
ROOT.mkdir(parents=True, exist_ok=True)
EXPECTED = (
    ("reception", "Reception"),
    ("reception-start-activity", "Reception activity launcher"),
    ("student-lounge", "NAVLE Student Study Lounge"),
    ("lounge-arcade-drug-match", "Student Lounge: Arcade Drug Match"),
    ("treatment-ward", "Treatment Ward"),
    ("imaging-suite", "Imaging: radiography, ultrasound, CT and MRI"),
    ("necropsy-lab", "Necropsy"),
    ("surgery-suite", "Surgery and Anesthesia"),
    ("cat-studio", "Cat Studio"),
    ("dog-sensory-yard", "Dog Sensory Yard"),
    ("clinical-skills", "Clinical Skills"),
    ("examination-room", "Examination"),
    ("pharmacy-room", "Pharmacy"),
    ("clinical-pathology-lab", "Clinical Pathology"),
    ("one-health-isolation", "One Health / Isolation"),
    ("mechanism-lab", "Mechanism and Physiology"),
    ("clinical-hallway", "Clinical Hallway"),
    ("farm-hub", "Large Animal Campus"),
    ("poultry-center", "Poultry Center"),
    ("farm-patient-selector", "Farm patient selector"),
    ("mobile-study-lounge", "Mobile: Student Lounge"),
    ("mobile-control-help", "Mobile: walking help"),
    ("mobile-dog-yard", "Mobile: Dog Yard"),
    ("mobile-my-collection", "Mobile: My Collection"),
)
rows = []
missing = []
for filename, label in EXPECTED:
    if not (ROOT / (filename + ".png")).is_file():
        missing.append(label)
        rows.append(f'<article><h2>{html.escape(label)}</h2><p class="missing">Screenshot unavailable — smoke test may have stopped early.</p></article>')
        continue
    rows.append(
        '<article><h2>'+html.escape(label)+'</h2>'
        '<a href="'+html.escape(filename)+'.png"><img loading="lazy" src="'
        +html.escape(filename)+'.png" alt="'+html.escape(label)+' screenshot"></a>'
        '<p><a href="'+html.escape(filename)+'.png">View at full size</a></p></article>'
    )
stamp=datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
head='''<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Vet Pharm Quest — Visual QA</title>
<style>body{font:15px/1.5 system-ui,sans-serif;background:#f6f2fb;color:#334756;margin:0;padding:22px}
h1{margin:0 0 6px}header{max-width:960px;margin:auto auto 22px}
main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,370px),1fr));gap:18px;max-width:1500px;margin:auto}
article{background:#fff;border:1px solid #c3d4dd;border-radius:16px;padding:13px;box-shadow:0 5px 16px #435c7920}
article h2{font-size:16px;margin:0 0 9px}img{display:block;width:100%;border-radius:9px;border:1px solid #dae1e9}
a{color:#345d9c}.missing{color:#a15a4e;font-weight:700}
</style><header><h1>Vet Pharm Quest — Room-by-room visual QA</h1>'''
head+='<p>Generated '+html.escape(stamp)+'. This gallery records browser screenshots; visual mockup matching and save/login acceptance require human review.</p>'
head+='<p>Expected '+str(len(EXPECTED))+' scenes · Captured '+str(len(EXPECTED)-len(missing))+' · Missing '+str(len(missing))+'.</p></header>'
(ROOT / "index.html").write_text(head+'<main>'+''.join(rows)+'</main></html>',encoding="utf-8")
print(f"Generated QA gallery: {len(EXPECTED)-len(missing)} / {len(EXPECTED)} scenes; missing: {', '.join(missing) or 'none'}")
if "--strict" in sys.argv and missing:
    raise SystemExit("FAIL: missing visual QA screenshots: " + ", ".join(missing))
