# Vet Pharm Quest — Advanced Clinical Pathology Layered Kit

**Artwork:** Last approved pastel diagnostic lab with two microscopes and centered/wider island. Source is 1672 × 941 PNG.

## Contents
- `assets/clinical_pathology_approved_background.png`: approved untouched room art.
- `assets/central_island_foreground.png`: transparent PNG with tabletop + structural cabinet fronts from the same source image (full-canvas aligned, 1672 × 941).
- `preview/table_outline_and_collision.jpg`: teal traced table overlay and orange floor obstacle guide.
- `preview/walk_behind_test.html`: interactive local walk-behind demonstration. Open from extracted ZIP. Arrow keys or WASD.
- `integration/manifest.json`: world coordinates, walking paths, approximate clickable station regions.
- `integration/clinical_pathology_layer.js`: example browser JavaScript for avatar depth occlusion and cleanup.

## Placement / movement design
- Render background at the room's image aspect ratio **1672:941**, avoiding any `object-fit:fill` stretching between unequal aspect ratios.
- Table layer aligns *pixel-for-pixel* with the background. Never re-center / separately scale foreground.
- Avatar moving behind the tabletop: foreground composited **over** avatar when avatar feet are north of the table's ~734px baseline, within table horizontal range (x = 445–1466).
- When walking in front, foreground occlusion is disabled; the already-drawn table remains visible in the background.
- Treat island floor footprint (approximately x=484..1425, y=562..741) as blocked. Walk around the **left or right side** to reach back aisle. This avoids walking *through* the cabinet.
- Left side between table and library is tight: confirm whether player collider fits and adjust room scale or movement bounds accordingly.

## Integration cautions
This ZIP does **not** modify GitHub, game actions, save data or current study stations. The interactive preview uses a simplified avatar placeholder for depth QA. Reconnect the existing Reference Map / library, CBC, Chemistry, Coag, Blood Gas, Urinalysis, Specialty Assays, Fecal Diagnostics, Microscopy and Referral Cases through existing real handlers, rather than generating new dead buttons. All hotspots are first-pass rectangles and require in-game visual review.

**Artwork limitation:** Foreground was extracted from a flattened image. It is *not* a freely movable furniture asset; the identical cabinet remains beneath it in the background. Soft edges were added to reduce hard cut lines. Very close inspection may show traces at the mask contour, and a future genuine layer-ready redraw could improve those contours.
