#!/usr/bin/env python3
"""Install approved One Health background into a Vet Pharm Quest repo checkout."""
from pathlib import Path
import sys, shutil
here = Path(__file__).resolve().parent
repo = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path.cwd()
index = repo/"index.html"
engine = repo/"specialist-clinic-wings.js"
asset = here/"one-health-room-20261129.png"
if not index.is_file() or not engine.is_file():
    raise SystemExit("ERROR: Target must be Vet Pharm Quest repo root (index.html and specialist-clinic-wings.js required).")
if "one-health-room-20261129.png" not in engine.read_text(encoding="utf-8"):
    raise SystemExit("ERROR: This checkout lacks the expected One Health image integration. Ask your coding assistant to wire it without replacing existing game behavior.")
if not asset.is_file():
    raise SystemExit("ERROR: Missing bundled approved background PNG.")
target = repo/asset.name
if target.exists() and target.read_bytes() == asset.read_bytes():
    print("Already installed:", target)
else:
    shutil.copy2(asset,target)
    print("Installed:",target)
print("One Health game interactions and Staff + were left unchanged.")
print("Commit and push the new image file so your deployed game can load it.")
