#!/usr/bin/env python3
"""Safe, repeatable installer for the approved Vet Pharm Quest Exam Room.
Required: repo root containing index.html and exam-room-traditional.js.
Edits only exam-room-traditional.js and index.html; creates backups before edits.
"""
import pathlib,sys,shutil
source=pathlib.Path(__file__).resolve().parent
repo=pathlib.Path(sys.argv[1]).expanduser().resolve() if len(sys.argv)>1 else pathlib.Path.cwd().resolve()
for name in ('index.html','exam-room-traditional.js'):
 if not (repo/name).is_file():raise SystemExit('ERROR: missing '+name+' in repo root '+str(repo))
for name in ('exam-room-approved-background.png','exam-room-table-foreground.png','exam-room-live-depth.js'):
 shutil.copy2(source/name,repo/name)
jsfile=repo/'exam-room-traditional.js';s=jsfile.read_text(encoding='utf-8')
marker='function drawing(){'
insert="""function drawing(){
 // Approved illustration: stations, buttons and chosen patient remain live.
 return '<svg class="vpqExamRoomArt" viewBox="0 0 1000 500" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pastel veterinary examination room, client bench and treatment table">'+
 '<image href="exam-room-approved-background.png" width="1000" height="500" preserveAspectRatio="none" pointer-events="none"/>'+
 examPatientArt()+
 '</svg>';
"""
if 'exam-room-approved-background.png' not in s:
 if s.count(marker)!=1:raise SystemExit('ERROR: unexpected Exam Room implementation. No source code changed.')
 s=s.replace(marker,insert,1)
 # Adjust the original existing patient-on-table SVG position to the newly drawn right exam table.
 target='x="442" y="208" width="190" height="130"'
 replacement='x="625" y="195" width="145" height="116"'
 if s.count(target)!=1:raise SystemExit('ERROR: expected patient position missing. No code changed.')
 s=s.replace(target,replacement,1)
 shutil.copy2(jsfile,jsfile.with_suffix('.js.bak'))
 jsfile.write_text(s,encoding='utf-8')
htmlfile=repo/'index.html';html=htmlfile.read_text(encoding='utf-8')
script='<script src="exam-room-live-depth.js?v=20261129-exam-depth-v1"></script>'
if 'exam-room-live-depth.js' not in html:
 anchor='<script src="exam-room-traditional.js'
 i=html.find(anchor)
 if i<0:raise SystemExit('ERROR: Exam Room script tag not found. No index edits.')
 end=html.find('</script>',i)
 if end<0:raise SystemExit('ERROR: malformed Exam Room script tag.')
 end+=len('</script>')
 html=html[:end]+'\n'+script+html[end:]
 shutil.copy2(htmlfile,htmlfile.with_suffix('.html.bak'))
 htmlfile.write_text(html,encoding='utf-8')
print('Installed approved exam artwork and transparent table-depth layer.')
print('Existing patient choices, Staff +, cases, charts, skills and other rooms remain in place.')
print('Commit/push changed files and new PNGs/JS to deploy.')
