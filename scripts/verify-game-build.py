#!/usr/bin/env python3
"""Static regression verification for Vet Pharm Quest's navigable hospital rooms."""
from pathlib import Path
import re, subprocess, tempfile, xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / "index.html").read_text(encoding="utf-8")
errors = []
def require(condition, description):
    if not condition:
        errors.append(description)

def check_js(path):
    result = subprocess.run(["node", "--check", str(path)], capture_output=True, text=True)
    require(result.returncode == 0, f"JS syntax: {path.name}: {result.stderr.strip()[:240]}")

changed_files = [
    "collection-v2.js", "owner-collection-qa.js", "farm-campus-live.js",
    "study-lounge-phase-a3.js", "study-lounge-decor.js",
    "reception-shadowbox-phase-a.js", "hospital-depth-movement.js",
    "level-reward-art.js", "reception-hallway-and-habitats.js",
    "walkable-clinic-rooms-treatment-v7.js", "necropsy-room-art.js",
    "cat-corner-art.js", "surgery-room-art.js",
    "mechanism-lab-phase-a4.js", "clinpath-hybrid-room-art.js",
    "pharmacy-nutrition-room.js", "exam-room-traditional.js",
    "one-health-room-polish.js"
]
for name in changed_files:
    p = ROOT / name
    require(p.exists(), f"Missing required script: {name}")
    if p.exists():
        check_js(p)
    require(name in HTML, f"index.html must load {name}")

scripts = [
    m.group(2) for m in re.finditer(
        r"<script([^>]*)>([\s\S]*?)</script>", HTML, re.IGNORECASE
    ) if "src=" not in m.group(1) and m.group(2).strip()
]
with tempfile.TemporaryDirectory() as temp:
    for i, js in enumerate(scripts, start=1):
        p = Path(temp) / f"inline_{i:02d}.js"
        p.write_text(js, encoding="utf-8")
        check_js(p)

require("vpqFarmTravel" in HTML, "Missing farm navigation")
require('id="vpqShiftGuide"' not in HTML, "Removed Learning Journey strip unexpectedly present")
require('id="roomnav"' in HTML, "Room navigation missing")
require('id="interactBtn"' in HTML, "Existing Interact (E) control missing")
require("vpqStartBtn" in HTML, "Reception-to-learning start button missing")
require("vpqFarmNearestEntrance" in HTML and "Math.min(53" in HTML, "Farm depth-aware doorway navigation missing")
require((ROOT / "scripts/test-collection-state.js").exists(), "Missing ownership-preserving collection unit test")
require((ROOT / "scripts/generate-visual-qa.py").exists(), "Missing visual review gallery generator")
require("Shared coordinate" in (ROOT / "owner-collection-qa.js").read_text(encoding="utf-8"),
        "Owner collection review must flag suspicious coordinate reuse")
require("vpqStartActions" in HTML, "Existing station action mapping missing")
require("vpqFarmPatients" in HTML, "Missing farm patient selection state")
require("window.VPQ_FARM_OWNED_ANIMALS" in HTML, "Missing purchased-companion farm source")
require("vpqKeysHeld" in HTML, "Missing keyboard input-state fix")
require("farm_" in HTML, "Missing farm subroom registration")
require("VPQ_OPEN_MY_COLLECTION" in HTML, "Missing unified inventory launcher")
require("VPQ_OPEN_OWNER_COLLECTION_AUDIT" in HTML, "Missing owner QA launcher")
require("window.VPQ_STOP_WALK=stopHold" in HTML, "Modal/room transition movement reset missing")
require("window.VPQ_STOP_WALK?.();modalVisible=true" in HTML, "Modals do not cancel movement")
for path, snippet in (
    ("collection-v2.js", "x.type==='dogBed'"),
    ("collection-v2.js", "x.type==='catBed'"),
    ("owner-collection-qa.js", "x.type==='dogBed'"),
    ("owner-collection-qa.js", "x.type==='catBed'"),
):
    require(snippet in (ROOT / path).read_text(encoding="utf-8"),
            f"Animal room inventory classification absent: {path} {snippet}")
require("game-experience-polish.css" in HTML, "Missing shared styling")
for control in ("leftBtn", "rightBtn", "depthBackBtn", "depthFrontBtn", "interactBtn", "controlHelpBtn"):
    require(f'id="{control}"' in HTML, f"Missing usable control: {control}")
require("if(a==='imagingMRI')" in HTML, "MRI must route to its own activity")
require("action:'imagingMRI'" in HTML, "MRI keyboard station missing")
require("aria-current=\"page\"" in HTML, "Active room is not represented in navigation")
for path, feature in (
    ("study-lounge-phase-a3.js", "vpqLoungeLibrary"),
    ("walkable-clinic-rooms-treatment-v7.js", "data-vpq25act"),
    ("reception-hallway-and-habitats.js", "vpqYardButtonQuestion"),
    ("farm-campus-live.js", "farm_poultry"),
):
    data = (ROOT / path).read_text(encoding="utf-8")
    require(feature in data, f"Expected in-room feature missing from {path}: {feature}")


# Retired SVGs are retained for archival reference but are not active room assets.
# The active image-background module uses Clinical Skills and Clinical Hallway.
for name in ("clinical-skills.svg", "clinical-hallway.svg"):
    path = ROOT / "assets" / "rooms" / name
    try:
        ET.parse(path)
    except Exception as exc:
        errors.append(f"Invalid live SVG XML: {name}: {exc}")

for filename in ("farm-campus-live.js", "game-experience-polish.css"):
    require((ROOT / filename).exists(), f"Missing {filename}")

arcade_test = subprocess.run(["node", str(ROOT / "scripts/test-arcade-phase11.cjs")], capture_output=True, text=True)
require(arcade_test.returncode == 0, "Arcade regression: " + arcade_test.stderr.strip()[:1500])
if arcade_test.stdout:
    print(arcade_test.stdout.strip())

if errors:
    print("Game build verification FAILED:")
    for issue in errors:
        print(" -", issue)
    raise SystemExit(1)
print(f"PASS: {len(changed_files)} JavaScript modules, {len(scripts)} inline scripts, "
      "farm/navigation/inventory bindings and room SVG XML.")
