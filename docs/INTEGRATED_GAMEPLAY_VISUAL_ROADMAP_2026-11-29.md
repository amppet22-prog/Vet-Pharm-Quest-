# Vet Pharm Quest — Integrated Gameplay & Aesthetics Implementation Roadmap

Status: Planning baseline, 2026-11-29. The user's uploaded 11m49s walkthrough was visually reviewed; its spoken narration was **not** transcribed. The user's written feedback is authoritative for "not cute enough," movement sometimes fails, navigation lacks a clear flow, and the request for substantive large implementation passes rather than tiny repeated fixes. Do not label inferred observations as spoken quotes.

## Product requirements
- Educational learning resources are always available; only cosmetics unlock by level.
- Retain all established room stations, actions, source-aligned lessons, stored ownership, coins, XP, cloud save, avatar and chosen companion.
- No permanent baked-in patient animals. User-owned selected companions appear only in appropriate empty placements.
- Use fixed art with separate hotspots / movable avatars / companions. No arbitrary drag-to-place décor.
- Owner must have a true authenticated QA dashboard, not a public client toggle. Avoid new duplicate image assets where originals exist.
- Preserve **Vet Pharm Arcade**, Clinical Skills machine and NAVLE Study Center in the Study Lounge.
- Do not rename or remove rooms without reconciling links and saving a route map.

## Evidence
Written user feedback: "visuals arent cute", "movements dont always work", "Lack of a clear flow", unworkable place-anywhere décor, long/bouncing My Collection, equipping must be direct, classic rewards generic, requested large campus (horses, cattle, pigs, sheep, goats, chickens), approved lounge/cat studio/dog yard/one-health/surgery visual targets.

Visible walk-through: multiple inconsistent modal catalogs, repeated headers and menus, rooms ranging from detailed to schematic, still sparse approved lounge, large mechanical/imaging equipment that looks flat, busy overlap-prone small labels, substantial blank areas in some laboratories. Refer to `docs/VISUAL_WALKTHROUGH_AUDIT_2026-11-29.md` for approximate visual timestamps. Do not infer spoken words from video without a transcript.

## Phase 0 — Snapshot and audit
- Baseline current live Pages build with commit SHA, screenshots at the same viewport, room inventory and active CSS/JS renderer, state-save format, and owners' approved mockup references.
- Verify which recent Collection/Reception fixes have deployed before changing them. Keep source inventory in `COLLECTION_MASTER_AUDIT_2026-11-29.md`.
- Create a regression check for cloud-saving, login, owned items, XP and avatar before editing furniture positions.
**Exit:** complete route inventory, per-room station map and baseline screenshots.

## Phase 1 — Movement and interface correctness
- One reliable interaction model: A/D/left-right for horizontal, W/S/up-down for depth, E for near station, mouse/touch click always works on a station.
- Test entrance proximity and arrival coordinates, avatar speed/axis, room changes, walk indicators, hotspots, click-through layers and modal keyboard focus.
- Separate static art hitboxes from walking collision and station hotspots.
- Keep bottom controls consistently placed and reachable; minimize duplicate top nav.
- Verify on desktop narrow-browser and tablet viewports; never place decorative layers above UI clicks.
**Exit:** all entry points work, station hotspots match visible objects, no lost avatar, no unexpected movement/teleport, no overlapping controls.

## Phase 2 — Shared aesthetic style guide
- Adopt the approved bright illustrated 2.5D storybook veterinary world (pastel purple/teal with room-appropriate color), consistent dimensional doorframes, shadow-bearing furniture, believable medical tools, warm lighting.
- Every fixed background includes architecture, furniture and room-specific equipment only. Dynamic companions, avatar, staff and actionable overlays remain separate.
- Set consistent device dimensions, typography and help '?' visibility; audit all headings and tiny labels.
- Images are faithful source artwork/approved mockup elements, never cosmetic-only images that promise unsupported learning features.
**Exit:** reference room style board and reusable CSS/component tokens; visual baseline diff checked at standard screen size.

## Phase 3 — Player journey & orientation
- Reception = welcome + check-in; a single clear Start/Continue Next Activity and destination shortcuts.
- Student Lounge = study home/NAVLE, shared navigator and working arcade.
- Decide whether Clinical Hallway is a meaningful corridor or optional shortcut, without deleting any entrance. Avoid redundant hallway transition if it contributes no station/learning function.
- Clinical stations launch existing content, offer Learn → Observe/Describe → Practice → Review, then return to a clear continue action.
- Tooltips clarify interactions; no inert 'Welcome click here'.
**Exit:** newcomer can navigate Reception → chosen learning room → case/quiz → answer/review → rewards → lounge without guidance or dead ends.

## Phase 4 — Approved Study Lounge
- Preserve left library/reptile display, central study board and computer area, cozy seating, right-side Clinical Skills and Vet Pharm Arcade; expand books with actual shelf sections, NAVLE targets, large/small tables, kitchenette, correct perspective.
- Keep actual fixed lounge slots, accurate thumbnail image for each furniture item, one-click equip/unequip, never auto-change an unrelated area.
**Exit:** approved mockup matched visually, both arcade machines and NAVLE menus functional.

## Phase 5 — My Collection and Rewards
- Consolidate room-specific inventory filters, search, owned/equipped states, sort/group by category, real item images and current coin/level information.
- Remove fake preview handoffs and free drag/percentage positioning; fixed slot swaps by category with safe fallback and no unexpected stacking.
- Classic rewards must depict the actual distinct item, not identical chairs or emoji placeholders; assess all original Reception items and 155 themed reward entries, six named botanicals, 11 core lounge upgrades.
- Read-only owner QA full catalog with ID, name, theme, source art, level, cost, room/slot, ownership, missing artwork and collision state; require existing verified owner gate.
**Exit:** equip/unequip is one click, inventory scroll stays put, owned always stays owned, expected item actually appears in chosen room.

## Phase 6 — Hospital learning room art passes
- Imaging: clearly separate radiography, US, CT, MRI; visible viewboxes/teaching films; improve 2.5D machinery but do not corrupt cases, report-writing or figure/caption mapping.
- Surgery: detailed anesthesia apparatus, monitor, ET board, supplies and sterile boundaries, recovery kennels; preserve skill interactions.
- Clinical Skills: believable injection/sample equipment, anatomy visual coherence, practice module.
- Necropsy: cabinets, tables, microscopy, histology and specimen logic with readably labeled stations.
- Advanced Clinical Pathology: smear/UA/CBC/blood-gas/coags stations and microscope are clear and aligned with existing learning.
- Treatment: kennels/oxygen/ICU/monitor/cart visual hierarchy with patient placeholders empty until selected.
- One Health, Pharmacy, Exam, Mechanism Lab: improve architecture and labeling while retaining source-based activities.
**Exit:** room-by-room before/after screenshot, original station map unchanged unless an intentional movement fix is justified.

## Phase 7 — Animal room expansions
- Cat Studio: actual multilevel cat structures, safe-looking access, hides, interactive enrichment, selected owned cats only.
- Dog Yard: approved fenced sensory garden, agility, open field, 3D tunnel and shaded quiet space; select dogs; no overlapping or floating furnishings.
- Farm: central hub with branches to horse, bovine, sheep/goats, swine, poultry/chickens; farrier, exams, handling, grooming, pasture; largest room/campus, not a tiny pen. All selected companions start empty and can be placed only in appropriate species areas.
**Exit:** every approved area is visually coherent and linked from main hub; placement and navigational tests pass.

## Phase 8 — Quality assurance and readiness
- Sequential first-time-player walkthrough with no instructions; verify start, learn, quiz, review, rewards, equip and next area.
- Regression test desktop/mobile/tablet, avatar walking, proximity, mouse/touch targets, empty patient slots, owned items, level cosmetics only, case/radiology content, cloud save/restore and no duplicate overlapping art.
- Compare every room at identical viewport to approved mockup, record unresolved issues with screenshots and commit SHA.
- Ship in larger work packages per phase, rather than requesting separate approval for every small correction. Do not call a phase visually complete merely because JS syntax compiles.
**Exit:** no high-severity navigation, display or ownership regressions; remaining medium/low art polish triaged.

## Work package discipline
Each pass must document: sources checked, renderer edited, screens before/after, tests attempted/results, bugs remaining, commit IDs and deployment verification. Existing source-first rules: check repository, uploaded lectures/figures and prior assets before external research or new art. The user's spoken video notes require transcription before quote-level integration; this roadmap currently reflects written feedback + visually witnessed scenes only.
