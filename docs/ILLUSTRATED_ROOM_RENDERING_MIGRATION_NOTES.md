# Illustrated Room Rendering — Migration and Debugging Notes

Updated: 2026-11-30 (EST)
Status: Surgery Suite footer regression resolved and visually confirmed by project owner.
Reference fix: commit `2830bf5fcb3f4152ad1564ebbdabd487f496b015`.

## Why the old code conflicted with the redesigned game

Vet Pharm Quest originally used a side-view room UI, with station buttons and controls arranged in regular columns or a footer. New rooms use approved full-scene illustrations (e.g., 1672 × 941 images), with transparent equipment-aligned hotspot overlays.

The legacy layout in `game-experience-polish.css` forced Surgery `#vpqSpecHits` into a bottom-aligned flex row. Its `!important` rules changed each `.vpqSpecHit` into a relative-positioned 44px-tall footer button, overriding the x/y/width/height coordinates supplied by `specialist-clinic-wings.js`. Hiding station label spans and changing their JS coordinates did not fix the layout and instead left empty panels over the bottom of the artwork.

**Confirmed remedy:** remove the obsolete Surgery-specific footer layout at its source; return `#vpqSpecHits` to an absolute overlay and `.vpqSpecHit` to absolute, transparent click zones using positions from the illustrated scene. Keep original `data-vpqspecact` actions and E-key mappings, and provide restrained ? markers as nonblocking visual affordances.

## Rules for all future room updates

1. **Audit before editing.** Identify the exact room renderer (`window.VPQ_SCENERY.roomArt` and wrappers), dynamically created hotspot DOM, loaded stylesheet order, relevant `!important` overrides, existing foreground images, and image native dimensions.
2. **One layout owner per room.** Keep hotspot geometry in a single room-specific configuration. Do not simultaneously use footer flex layouts and positioned room overlays. Consolidate conflicting styles rather than adding a new override at the end.
3. **Approved artwork is the visual baseline.** Use native aspect ratios, consistent coordinate mapping, no duplicate illustration, and explicitly separate background / avatar and companion / occluding furniture / interactive hotspots.
4. **Preserve functionality.** Never alter actions, cases, reward logic, save data, login, cloud sync, navigation, or other rooms while performing a cosmetic room correction. Keep buttons keyboard accessible with useful aria-label/title.
5. **Markers and visual clarity.** Prefer subtle white or transparent selection outlines and compact ? markers. No yellow glowing blocks or oversized station captions over avatars. Do not bake UI overlays into background art.
6. **Verify at the right level.** JS syntax tests and cache-version updates prove only that files load/parse; they do not prove that CSS/DOM renders correctly. Visual inspection at desktop and narrow widths, plus click/E-key and avatar walk-behind tests, is necessary. Be explicit about which checks were actually performed.
7. **Preserve room isolation.** Avatar size changes must be scoped to the target room (especially Exam Room); avoid global avatar, companion, or stage rules unless deliberately reviewed for every room.
8. **Control resource use.** Reuse approved PNGs and source ZIP assets; audit before regenerating artwork or introducing new files.

## Relevant files

- `game-experience-polish.css` — source of the removed Surgery footer flex layout, now the Surgery overlay CSS owner.
- `specialist-clinic-wings.js` — Surgery/Necropsy station definitions, overlay DOM, click handlers, nearest-E interaction.
- `clinical-room-art-proportions.js` — native room ratios; avoid adding duplicate Surgery station rules.
- `approved-surgery-treatment-room-layers.js` — illustrated background and furniture masking.
- `necropsy-room-layers.js` — approved necropsy image and conditional foreground table.
- `walkable-clinic-rooms-treatment-v7.js` — Treatment Ward hotspot geometry and interactive information markers.
- `index.html` — script order, renderer activation and cache versions.

## Future room work

Apply this audit-first approach to Treatment Ward, Necropsy Lab, Reception, Advanced Lab, Pharmacy, barn and companion rooms as they are revised. Their issues are not automatically fixed by the Surgery commit; test each room separately.

## Anti-pattern to avoid

Do **not** respond to a visible regression by repeatedly adding narrower CSS selectors or `!important` rules without finding the earlier layout declaration. That produced the blank Surgery button row and unnecessary revisions. Remove the obsolete rule and keep the corrected structure simple.

## 2026-11-30 conservative legacy cleanup — first staged pass

Branch: `maintenance/illustrated-room-legacy-cleanup-20261130`.

- `walkable-clinic-rooms-treatment-v7.js` now owns its Treatment Ward hotspot styles, including hidden oversized labels, transparent resting state, white interaction outlines, and the informational marker styling.
- `clinical-room-art-proportions.js` no longer duplicates Treatment hotspot styling. Its remaining purpose is background aspect ratios and fit rules for the illustrated Surgery and Treatment rooms.
- Existing click actions, near/E-key matching, approved art assets, room sizes, reward logic, state, and navigation were not intentionally changed.
- `scripts/verify-illustrated-room-layout.cjs` is a static and mocked-DOM regression check. Run it from the repository root using `node scripts/verify-illustrated-room-layout.cjs`.
- A mock initialization check also validates the dynamically constructed Treatment stylesheet in full, since successful JavaScript parsing alone did not catch the earlier string-join mistake.

**Do not treat this as a full migration.** No room code was deleted simply because its name or artwork looked old. The remaining layered backgrounds and occluders still have visual responsibilities. Future removal requires explicit proof that it has no interactive, movement, save, or accessibility dependency, plus in-browser inspection.

### Next high-value audits

1. Treatment: verify approved background, six activity zones, eight small help markers, keyboard nearest-station interaction, and avatar occlusion.
2. Necropsy: verify native ratio, separate central-table foreground, companion depth, matching gross/histology/case buttons and their help markers.
3. Surgery: keep the successful overlay solution and confirm on desktop and mobile widths, including tool board/airway board.
4. Other redesigned hospital and barn rooms: inventory legacy art fallbacks and CSS specificity in isolation; remove only after confirming each replacement.
