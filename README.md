# Vet Pharm Quest — Diagnostic Imaging Room Asset Kit

## Included files
- `diagnostic_imaging_room_background.png` — approved background art with no characters or floating UI.
- `diagnostic_imaging_room_hotspots.json` — suggested interactive regions in pixels and percentages.
- `diagnostic_imaging_room_hotspots.js` — simple JS object version of the hotspot map.

## Naming / terminology
- The large gantry machine in the room is best labeled **CT Scanner**.
- **Cross-sectional imaging** is the broader category and is medically correct, but it includes both **CT** and **MRI**.
- MRI can remain accessible in the game through the **Imaging Modalities** selector rather than needing a second large machine in the art.

## Suggested clickable stations
1. Imaging Modalities
2. X-Ray
3. Positioning Aids
4. Ultrasound
5. CT Scanner
6. Shielded Control Area
7. Reading Desk
8. Radiation Safety / ALARA

## Implementation notes
- These hotspot coordinates are approximate but aligned to the approved final art.
- The shielded reading space is intentionally separated from the imaging equipment so the reading desk feels safer and more realistic.
- If you later want question-mark overlays or custom labels, place them as separate game layers rather than baking them into the background art.
