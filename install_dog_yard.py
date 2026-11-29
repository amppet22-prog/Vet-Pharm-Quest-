#!/usr/bin/env python3
"""Safe, idempotent installer for Vet Pharm Quest dog yard customization.
Run from the project root or: python3 install_dog_yard.py /path/to/Vet-Pharm-Quest-
Install the included assets at the same directory level as index.html first.
"""
from pathlib import Path
import sys,shutil,re
here=Path(__file__).resolve().parent
repo=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else here
index=repo/'index.html'
if not index.exists():raise SystemExit('ERROR: index.html not found. Specify repository root directory as argument.')
source=here/'assets'/'dog-yard-custom'
if not source.exists():raise SystemExit('ERROR: missing packaged assets folder')
for p in source.rglob('*'):
 if p.is_file():
  to=repo/p.relative_to(here)
  to.parent.mkdir(parents=True,exist_ok=True)
  if p.resolve()!=to.resolve():shutil.copy2(p,to)
if (here/'dog-yard-customization.js').resolve()!=(repo/'dog-yard-customization.js').resolve():shutil.copy2(here/'dog-yard-customization.js',repo/'dog-yard-customization.js')
html=index.read_text(encoding='utf-8')
script='<script src="dog-yard-customization.js?v=20261129-implement-v1"></script>'
if 'dog-yard-customization.js' not in html:
 anchor='<script src="reception-hallway-and-habitats.js'
 pos=html.find(anchor)
 if pos<0:raise SystemExit('ERROR: cannot locate reception-hallway-and-habitats.js script. Do not modify index manually.')
 html=html[:pos]+script+'\n'+html[pos:]
call="const vpqYardCustom=window.VPQ_DOG_YARD_CUSTOM_CREATE({state,persist,updateHUD,renderRoom,showModal,levelThreshold:LEVEL_THRESH});"
if 'VPQ_DOG_YARD_CUSTOM_CREATE({state' not in html:
 anchor='const vpqReceptionWings=window.VPQ_RECEPTION_WINGS('
 pos=html.find(anchor)
 if pos<0:raise SystemExit('ERROR: cannot locate VPQ_RECEPTION_WINGS initialization. Review version compatibility.')
 end=html.find(';',pos)
 html=html[:end+1]+'\n'+call+html[end+1:]
backup=index.with_name('index.html.before-dog-yard-customization.bak')
if not backup.exists():backup.write_text(index.read_text(encoding='utf-8'),encoding='utf-8')
index.write_text(html,encoding='utf-8')
print('Installed dog-yard-customization.js and assets; patched index.html. Backup:',backup)
