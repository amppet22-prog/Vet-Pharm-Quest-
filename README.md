# Vet Pharm Quest — Cat Studio & Catio asset pack (mockup stage)

## Included
- `background/catio_approved_base_reference.png`: latest discussed catio base illustration with reception doors, reduced central window, feeding spot and built-in shelves. **This image includes some illustrated shelving, hideouts, bowls and a rug**; a production-ready clean base will require separating/removing those if meant to be purchasable replacements.
- `assets/cat_towers/`: eight individually cropped, alpha-transparent color-theme tower sprites from the latest approved color sheet. Shapes are concept-stage and have not been tested against the game canvas.
- `source_sheets/`: two early cat-item sprite sheets and the colored tower sheet, preserved at original resolution. Early sheets are alpha-transparent but tightly packed, so **individual objects in them are NOT all separated**; do not integrate these as cropped shop items without reviewing overlap/boundaries.
- `previews/`: approximate image composites to check artwork scale. These are NOT screenshots of the game, collision tests or approved placements.
- `docs/manifest.json`: crop outputs, source grid positions and proposed rendering metadata.

## Important
- No GitHub gameplay files, assets, purchases, cloud saves, level unlocks or cat-studio code were changed for this ZIP.
- The pack does not contain the whole game ZIP or original game source. It is an artwork packaging deliverable.
- Preserve pre-existing shop IDs and prices; map concepts to existing items only after catalog audit.
- Use a shared coordinate reference, anchor/baseline depth sorting, distinct wall and floor slots, and optional foreground masking for props the avatar can pass behind.
- Food and water may be spaced separately in the final implementation for feline welfare.
- Asset alpha is genuine RGBA from source generation (not a painted checkerboard); sprites still need visual edge and perspective QA.

## Approval
Current art is the latest discussed concept; not a final production scene approval or license to merge to the live room. Verify actual in-game screenshots before deploy.
