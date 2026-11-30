# Vet Pharm Quest — Reception visual test package v2

## Start here
Open `reception_preview.html` in a browser (or serve the folder with `python -m http.server 8000`) to review the art, hotspot locations, and preliminary avatar occlusion. **No GitHub game files were changed.**

## Assets
- `assets/reception/approved_furnished_reference.png`: exact approved furnished artwork, 1672×941.
- `assets/reception/bare_architecture_latest_TEST.png`: newest bare-background illustration, 1672×941. This has DIFFERENT geometry from the furnished reference; do not mix the furnished foreground sprites with it or deploy it as the permanent base yet.
- Five foreground alpha-masked images: cut directly from the approved furnished scene.
- `foreground_placement.json`: exact bounding coordinates for the masked pieces in 1672×941 reference space.
- `reception_hotspots.json`: suggested nine interactive click targets and action identifiers.
- `reception_object_level_zone_manifest.json` / CSV: proposed independent customization zones.
- `reception_level_reward_slot_plan.csv`: mapping proposal for existing level reward IDs.

## Testing instructions
1. Default view uses the approved furnished source with placement aligned by exact crop bounding boxes. Move with WASD/arrow keys; click/press E near a station.
2. Toggle hotspot zones to see proposed interactive regions; click to see the demo dialog (not actual game navigation).
3. Toggle bare background to check the latest uncluttered architectural idea. Foreground pieces are hidden in this mode because they do NOT align to its geometry.
4. Test the avatar behind the desk and kids partition. The front-facing cutouts are experimental and are not complete collision masks.

## Remaining before live release
- Produce a truly pixel-matched bare base by painting/removing all furniture from the approved source WITHOUT changing perspective or architecture; alternatively approve the bare image as a NEW canonical design and rebuild all foreground layers/coords to its geometry.
- Split independent chairs, table, rugs, plants, coffee equipment, and cabinet finishes into isolated transparent art; current preview has experimental foreground cutouts only.
- Integrate click actions with existing `doAction` and `changeRoom` APIs, movement bounds and depth sorting, and existing persistence.
- Test cloud save, keyboard, on-screen controls, responsive layouts, pets, access to clinical spaces.
- Avoid overwrite of existing purchase / level reward data.

Do not upload this archive directly into the repo root and expect a production game update: it is a local visual-integration test.
