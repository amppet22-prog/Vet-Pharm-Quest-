# Vet Pharm Quest — APPROVED LAYERED EXAM ROOM upload ZIP

This is an **installable asset pack**, not merely a picture. Give the ZIP as-is to the coding assistant managing the repository and have it extract it and run:

```bash
python install_exam_room.py /path/to/Vet-Pharm-Quest-
```

Then commit and push all changes (`index.html`, `exam-room-traditional.js`, three new assets). An unopened ZIP cannot be deployed directly by GitHub Pages.

## Included layers
- `exam-room-approved-background.png`: complete original 1670×941 approved pastel Exam Room (empty of characters)
- `exam-room-table-foreground.png`: **real transparent table-only mask** cut from precisely the same pixels as the background. Designed to avoid covering the avatar outside the furniture.
- `exam-room-live-depth.js`: uses your existing 2.5D depth value; at back depth (<0.44) the table covers the avatar; at front depth the avatar covers the table. Same depth switch affects equipped follower. No second walking system.
- `exam-room-layout.json`: editable layer and patient placement coordinates.
- `install_exam_room.py`: backups + idempotent integration with your existing Exam Room.

## Existing game features retained
Staff +, clinical patient picker (uploaded artwork collection), patient charts, medical cases, Clinical Skills, Protocols, return to Reception, movement and cloud saves. Patient images appear at the adjusted table placement. Nothing is re-created as a nonfunctional fake button.

## Testing checklist
1. Load Examination Room. Background is new pastel scene.
2. Walk toward the back behind table: tabletop/front edge covers the walking avatar when overlapping the table.
3. Walk toward the front: your avatar appears in front of table, **fully visible**.
4. Choose an exam animal and use *Place on exam table*; check patient scale and alignment.
5. Test Staff +, Patient Charts, Examine Patient, Protocols, Clinical Skills and Reception exit.
6. Change rooms then return; unrelated rooms and saved state remain unchanged.

**Caveat:** The tabletop foreground is an artistically traced polygon over the approved image, not a manually painted all-object alpha extraction. It is intentionally limited to the exam table so the bench, posters, people and equipment outside it are never masked. Fine edge alignment and patient seating may benefit from a screenshot after deploying. The dog yard foreground is unchanged.
