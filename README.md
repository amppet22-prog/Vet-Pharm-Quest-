# Vet Pharm Quest — Treatment Ward layered scene kit

## What is included
- Final selected full-size Treatment Ward image as unchanged background (1671 × 941)
- Transparent **foreground occlusion copies** for left and right exam tables, central treatment supply cart, left/right stools and IV/infusion pole
- `layer_manifest.json` with image coordinates, first-pass depth thresholds, and clickable zones
- `treatment_depth_and_hotspots.js` — example drawing-order and hotspot conversion functions
- `previews/foreground_alpha_check.png` and `previews/scene_with_hotspots.png` for placement verification

## How to integrate safely
1. Import PNGs/JSON into game assets, without removing or replacing activity logic, user data, or save systems.
2. Render the background first, then foreground overlays and avatar by **avatar footY**, not the head/character center. In this rendering scheme, when avatar footY is behind a table's depthY, the cutout paints over it; in front, avatar paints on top.
3. Ensure the avatar can enter rear and side aisles; map a walkable polygon/collision boundary in the *actual* game engine. Do not allow walking through a cage, desk or oxygen unit.
4. Bind hotspot IDs in the JSON to existing activities (Patient Journey, Monitoring, Crash Cart, In-House Lab, Patient Records) and new activities as appropriate. These are proposed clickable rectangles, NOT wired game handlers.
5. Maintain existing navigation bars and E-to-interact mechanic; actions should not trigger when the user just walks past a hotspot.
6. Use one uniform image scale for all layers, avatar positions, and hotspots. Do NOT zoom only the foreground cutouts.
7. Test avatar feet at `depthY - 30`, `depthY`, `depthY + 30` for each table/cart; check the feet stay on floor and no object edge masks neighboring objects.

### Limitations
These overlays are copied from a **single flattened illustration**. They correctly provide the painter-order visual trick for moving behind objects, but they are not standalone furniture that can be moved around the scene without ghosts. In particular a separate clean background would be needed for genuinely relocating tables or swapping décor. Masks are approximate and require in-game edge QA. The current ZIP does NOT edit GitHub or publish the game.

### Safety / care flow
Two oxygen enclosures remain fixed near the oxygen source, not near walking traffic. The existing render shows a small pet carrier-sized unit and a larger unit; their cartoon design should not be interpreted as clinical oxygen enclosure technical guidance. Exotic habitats remain separate along the right rear wall.
