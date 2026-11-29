# Vet Pharm Quest — Layered Rooms & Customization Standard (Cat Lounge Pilot)
**Status:** Design specification; pilot unimplemented. **Date:** 2026-11-29.
**Parent visual standard:** [Approved Game Design Format Guide v2](GAME_DESIGN_FORMAT_GUIDE_V2_APPROVED.md). That guide controls style, proportions and UI. This specification adds layered customization conventions; it does not supersede the guide.
**Pilot:** Cat Studio / Cozy Cat Lounge / Catio. Preserve all current catalog entries, prices, ownership, active room stations, earning systems, and companion behavior.

## 1. Non-destructive requirements
- No replacement of game state, save keys, educational station IDs, course content, coins, EXP, owned furniture, player avatars or companion records.
- Keep the current renderer intact as a fallback; gate the new visual engine behind a per-room feature flag and enable only the pilot room after verification.
- Back up current layout state before any migration; migrate old placement/slot selections without silently overwriting them.
- New graphics must never hide clickable stations, bottom navigation, help (?) controls, avatar, or accessible paths.
- Educational content is never gated by customization levels; cosmetic objects/themes may be level-gated.

## 2. Approved visual style
- Match the approved 2.5D cartoon, pastel lavender/lilac/pink/cream/mint/teal palette, warm wood and medium soft outlines. Avoid realism, painterly texture, harsh 3D, flat placeholder boxes, duplicate labels, floating signs and clutter.
- Images for custom objects: **one object per transparent PNG**, consistent 2.5D viewpoint, art scale, lighting and soft ground shadows (where appropriate), no baked price text, UI, background or other objects.
- A single coordinated room illustration contains architecture, floor, windows and genuinely built-in features only.
- Theme variants may change decorative/background layers, not station IDs, navigation logic or structural geometry.

## 3. Render layer and depth model
1. Backdrop: architecture, wall/ceiling, floor, structural window/door.
2. Fixed functional fixtures that are not user-swappable (or separate fixture images, if appropriate).
3. Decorative wall/upper-zone slots: hanging furniture, art, bridges, perches.
4. Floor decor: purchasable hideaways, beds, scratchers, toys, rugs, planters and functional furniture skins.
5. Dynamic entities: avatar, following companion, selected owned patient (default NONE), optional staff.
6. Foreground occluders: fences/counter fronts/rails/planters, split where necessary for correct avatar masking.
7. Interaction/UI: data-driven hotspots tied to existing station IDs; bottom-nav and '?' controls stay usable.
- Actual draw order of moveable objects uses footpoint/baseline depth rather than one global z-index per category. Avoid covering clickable targets with purely decorative layers.
- All objects use a shared normalized design-space coordinate system. Scale/letterboxing must be identical for art, actors, anchors, occlusion and hotspots on desktop/tablet.
- Hitboxes and collision geometry are separate from decorative PNG alpha bounds.

## 4. Asset manifest contract
Every scene or placed object must have:
`id, source, type, roomIds, themeTags, layer, anchor(x,y), scale, baselineY, bounds, collisionBounds, slotId, allowMultiple, replacesSlot, visibleWhen, interactiveStationId(optional), availabilityRule(optional)`.
- Explicit `slotId` means equipment variants replace each other and cannot double-render.
- Each asset must have both an inventory identity and a render identity mapping; never silently break ownership or rename a saved item.
- Disallowed placement falls back to safe preview/return-to-inventory, **not** deletion or consumption.
- Supports preview before commit; save, cancel, reset layout, and restore prior layout.
- Avoid image assets that contain pets/patients when pets/patients are intended to be separately selected.

## 5. Catio room zones (initial candidate mapping; adjust against approved new art)
- Zone A / Upper wall: bridge or wall climber slots, max safe visual density; leave window and station cues unobstructed.
- Zone B / Left floor: hideaway or resting furniture; one large hide per anchor.
- Zone C / Right floor: cat tower or window perch; tall items cannot overlap the window/door.
- Zone D / Front floor: small enrichment toys/puzzle mats and optional floor rug; preserve a continuous walk lane for avatar + follower.
- Zone E / Accent decor: baskets, plants and wall art with pet-safe visual choices.
- Zone F / Animal placement: separate purchased cat companion anchors and following companion/patient locations; no default owned patient.
- Zone G / Fixed stations: behavioral lessons, feeding/environmental enrichment activities, cat care and room navigation; ID mapping from current game to be audited before changes.
- Do not bake the oversized room sign, competing climbing systems, purchasable hideaway, purchasable tower or duplicated companions into the new background.

## 6. Existing store categories to retain
Cat hides (strawberry mushroom, fairy cottage, harvest pumpkin); access/climbing (puffy cloud steps, rainbow ladder, stairs, non-slip ramp); bridges (blossom, midnight star, cloud canopy); hammocks; puzzle-feeding, wand display, tunnel, scratch mat; cat companion types; scratching tower, window, basket, beds, carriers, theme towers and specialty cat nooks.
- This is a category/sample audit, not a replacement catalog. The live catalog remains authoritative on item IDs, cost, unlocks and ownership.
- Items in the same functional position replace one another; multiple independent slots only where space and safety allow.
- Existing shop previews should transition to individual transparent assets gradually; no repurchase requirement.

## 7. Cat-room test procedure and acceptance criteria
1. Capture screenshots of **current** room and current shop, and inventory/placed objects (baseline).
2. Render the empty new base room with no optional objects. Confirm architecture, clear depth, and a complete appearance without placeholders.
3. Render fixed station markers/hotspots, including keyboard/touch and bottom UI.
4. Test one transparent item per category, then combinations; check scaling, occlusion, anchor, preview, purchase, place, swap, hide and reload.
5. Reopen an existing cloud save with previously purchased decor and selected cats: verify exact ownership, no duplicate renders, placements mapped or safely unplaced.
6. Walk avatar/following companion across permitted room depth; test pointer/touch interactions and overlap; patient remains none unless selected.
7. Verify all cat-care/enrichment/behavior educational activities work and awards/progression remain unchanged.
8. Test desktop and tablet viewport size, reload, room exit/entry, device sync, feature-flag rollback.
9. Present actual in-game screenshots beside approved art for visual sign-off **before** rolling out to other rooms.

**Fail / block rollout if:** purchased items vanish or require repurchase; activity stations fail; clickable UI is hidden; companions duplicate; meaningful collisions or depth errors persist; new art departs from v2 style; or real screenshots have not been visually reviewed.

## 8. Pilot stages
A. Lock guide + inventory/current renderer audit.
B. Approve cat-room visual composition showing empty background and reserved slots.
C. Produce separate transparent assets and a layer manifest.
D. Implement pilot renderer behind a flag, mapping existing catalog and IDs.
E. Perform save/movement/station regression checks.
F. Obtain visual approval and only then plan expansion to dog yard, student lounge, barn, and other rooms.

**Scope of this document:** official proposed implementation rules only. No gameplay source code, live scene, prices, ownership, or cloud saves changed by this document.
