# Vet Pharm Quest — approved Necropsy layered room kit

## What this contains

- `assets/necropsy_approved_background.png` — **unaltered, approved** final artwork, 1672 × 941.
- `assets/necropsy_main_table_foreground.png` — one transparent cutout of the main necropsy table (cropped at x=500, y=540, 605 × 220 pixels). Does not contain avatars or UI.
- `necropsy-room-layers.js` — stage-level display, responsive fitting, independent avatar/pet depth ordering, and existing interaction targets aligned to visible furniture.
- `layer_manifest.json` — image sizes, occlusion settings, and hotspot rectangles (native pixels).
- `preview/station_alignment_preview.jpg` — outlined station boundaries. These outlines are **not** in the game artwork.
- `preview/foreground_cutout_preview.jpg` — visual foreground mask preview.

## GitHub integration

1. Copy `assets/*` into an `assets/necropsy/` directory in the repository **or** keep the files next to the JS under `assets/` so the provided relative URLs work. The simplest option: place `necropsy-room-layers.js` in the repository root and copy the two image files to the repository root's `assets/` directory.
2. Add `<script src="necropsy-room-layers.js?v=20261130-1"></script>` near the end of `index.html`, **after** specialist room initialization scripts, immediately before `</body>`.
3. Do not remove the existing `specialist-clinic-wings.js` or any Necropsy education scripts: existing activity actions are retained.
4. In the Necropsy room, test the Specimen Atlas, Pathology Handbook, Diagnosis Challenge, Histopathology, Case Files, Specimen Collection, Tissue Processing, and PPE. Walk behind, beside and in front of the main table with both avatar and companion.
5. Confirm room exits and reentry, browser refresh, and mobile viewport do not break the background or hotspots.

## Important functional mapping

- **Specimen Atlas → `necroGross`** (the existing gross recognition activity).
- **Pathology Handbook → `necroShelf`** (existing study lessons).
- **Diagnosis Challenge → `necroDx`** (existing morphologic-diagnosis / gross practice).
- **Histopathology → `necroHisto`** (existing histology activity).
- **Case Files → `necroCases`** (existing differential cases). *Forensic pathology and necropsy procedure lessons planned here, not implemented by this visual package.*
- **Specimen Collection → `necroSpecPrep`**.
- **Tissue Processing → `necroSpecPrep`** (temporary same existing activity; dedicated lesson not yet created).
- **PPE → `necroBio`**.
- **Main necropsy table → `necroSpecPrep`** (same existing safe learning activity).

## Limitations

The main table is a flattened illustration. The mask allows a **visual** walk-behind effect by placing a copy of the table in front of sprites; it does **not** add physical collision. The supplied suggested footprint is for a future collision pass. The game remains responsible for player movement and learning content. Because the table cutout is traced from rendered art, it can need fine edge cleanup after real-game testing. No GitHub merge or published deployment is part of this ZIP.
