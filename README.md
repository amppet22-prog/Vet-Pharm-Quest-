# Surgery Suite layered occlusion kit — Vet Pharm Quest

This package uses the final approved **closer-cropped** surgery background (1672 × 941 pixels), and extracts transparent foreground cutouts for (1) the prep/exam table, (2) the wrap/instrument table, and (3) the central operating table behind the glass. The approved original is included unchanged.

## IMPORTANT — how this layering works
These overlays are **occlusion copies**, extracted from the flattened artwork. Because the underlying background contains the same tables, draw the avatar **above the background** and reorder the foreground overlays relative to the avatar based on its **footY (bottom center)**, as illustrated by `surgery_depth_plan.js`. The furniture's position is fixed. These are not assets for relocating the tables or removing the furniture from the scene.

Example: while walking behind the prep table the foreground cutout draws over the avatar; when walking in front the avatar draws on top. Repeat this for the wrap table. `depthY` coordinates are first-pass tuning values; test with existing avatar size and collision zones and adjust as needed.

## Files
- `assets/surgery_suite_background.png` — approved full-room image, 1672 × 941.
- `assets/prep_exam_table_foreground.png` — cropped transparent alpha foreground.
- `assets/wrap_instrument_table_foreground.png` — cropped transparent alpha foreground.
- `assets/operating_table_foreground.png` — OR foreground for use **only when OR access is implemented**.
- `layer_manifest.json` — exact image placements and depth sorting thresholds.
- `surgery_depth_plan.js` — non-invasive engine-independent reference implementation.
- `previews/occlusion_alpha_check.png` — transparent-layer overlays composited on a checker preview.

## Integration
1. Upload the files to the existing game asset folder (avoid overwriting other room files).
2. Set the surgery background to `surgery_suite_background.png`. Render it at **contain** / aspect-locked ratio, never independent x/y stretching.
3. Use the manifest's `left` / `top` values in the 1672×941 base coordinate space, preserving identical scale for avatar and layers.
4. Render the avatar using the game's existing system. Use its footY to sort foreground layers with `surgeryDrawPlan`.
5. Maintain existing clickable stations, buttons, and movement logic; remap hotspots to this image only after visual verification.
6. The glass OR doors are still painted shut in the background, so actual passage into the OR requires a separate door-open/OR-interior scene treatment. Otherwise the avatar appears in front of the glass; do not pretend the room is enterable from these extracted layers alone.
7. Test at desktop, tablet, and mobile dimensions, as well as left/right transitions at each table; test avatar overlap and ability to walk beside the scrub sink.

## Known limitations
- Object masks are manually estimated from a flattened image, and some outer edges may show adjacent artwork; a designer can refine the masks after an in-game test.
- The prep table and instrument table are copied from the existing background and are not independent clean-background moveable objects.
- No live GitHub files have been edited; this is an asset ZIP for implementation and verification.
