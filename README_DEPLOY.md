# Vet Pharm Quest — Reception standalone test (fixed paths)

## What this fixes
The ZIP is intentionally **flat** because the files previously uploaded to GitHub are all at repository root. The HTML now loads image paths such as `approved_furnished_reference.png` from its own folder instead of missing `assets/reception/...` paths.

## Test it
- Locally: extract this whole ZIP into one folder and open `reception_preview.html` in a browser. All PNGs must stay next to the HTML.
- On GitHub: upload/extract the contents into the *same folder* as `reception_preview.html` (currently your repository root), then open `https://amppet22-prog.github.io/Vet-Pharm-Quest-/reception_preview.html` once GitHub Pages has deployed.
- Default furnished mode is the ONLY scene whose foreground occlusion pieces are aligned to the background. The "Compare bare concept" button merely displays a different, **not pixel-matched** bare illustration; no desk layers are shown in this mode.
- W/A/S/D or arrow keys move the demonstration avatar. E or the interact button demonstrates hotspot actions. The on-screen controls can also be used. Toggle hotspot outlines to inspect the mapped clickable areas.

## Known limits — not production-ready
- This is a standalone page, NOT integrated into `index.html` or any existing game save/currency/level system.
- Hotspots are demo dialogs, not real clinic navigation.
- The bare draft has different architecture and CANNOT be used as a swap-compatible background with the supplied furniture masks.
- Existing foreground masks are preliminary cutouts, not independently replaceable furniture sprites.
- Real reception customization, collisions, polished avatar depth and save compatibility are still to be implemented.

## Files
- `reception_preview.html`: standalone interactive visual test.
- `approved_furnished_reference.png`: exact 1672 × 941 approved artwork.
- `bare_architecture_latest_TEST.png`: unaligned reference draft, comparisons only.
- `reception_counter_front.png`, `kids_partition_front.png`, `lounge_chair_left.png`, `lounge_chair_right.png`, `lounge_table.png`: experimental aligned overlays with the furnished source.
- `foreground_placement.json`, `reception_hotspots.json`, `reception_object_level_zone_manifest.json` and `.csv`, `reception_level_reward_slot_plan.csv`: implementation planning data.

Don't overwrite or replace the live game `index.html` with this preview.
