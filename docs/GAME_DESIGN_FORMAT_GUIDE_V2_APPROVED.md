# Vet Pharm Quest — Approved Game Design Format Guide v2

**Approved by the user: November 29, 2026.**  
**Source image:** User-provided “Vet Pharm Quest Design Guide (2)(1).png”, featuring the v2 Game-Aligned Style guide. This image is the controlling visual reference for the environment design.  
**Applies to:** Buildings, rooms, equipment, furniture, scene art, foreground overlays, interactive environment UI, and farm exteriors. Character and avatar artwork have separate rules.

When the user says “my game design” or “Vet Pharm Quest game design”, **follow this guide and the approved v2 reference image**. Do not substitute the painterly, overly detailed alternate farm concepts, and do not treat a mockup as approved for in-game replacement until the user explicitly approves that specific mockup.

## Core style
- Soft, clean **2.5D cartoon**, consistent with current Necropsy, Diagnostic Imaging, Referral Diagnostics, Student Lounge, Surgery, and Exam rooms.
- Rounded panels and buttons; clean, pastel illustrations; approachable educational and interactive visual language.
- Subtle shading and soft, moderately weighted outlines; recognizable equipment and architecture without excessive detail.
- Avoid photorealism, highly textured/painterly art, dramatic shadows, glossy 3D, and flat boxes posing as finished props.
- Purposeful, believable details; no clutter, arbitrary grates, duplicate labels, cramped furnishings, or floating signage unrelated to an activity.

## Color palette
Purple, lavender, pastel pink, cream, mint, teal, powder blue. Warm wood, muted brick red, pale grass green, and light tan may be used where appropriate for farming and interiors. Color roles should remain consistent across rooms.

## UI, furniture and scene assets
- Purple rounded primary buttons, white/cream secondary buttons, matching icon buttons and tabs/cards; legible headings.
- Rounded lilac lounge seating, simplified bookshelves, screens, desks, cabinets and plants.
- Medical rooms use recognizable monitors, microscopes, exam/surgery tables, counters and cabinets in the game's existing simplified illustrative style.
- Barns use distinct pastel-compatible rooflines, stall openings, timber framing, barn doors, fences, planters and walkable paths; do not switch to hyper-detailed rustic paintings.
- Appropriate object scale, visual depth and consistent perspective across rooms. Do not overlap equipment with labels, avatars or controls.

## Layout and interactive layers (Option B)
1. **Background:** architecture, walls, windows, floors, built-in structures.
2. **Functional objects:** illustrated equipment, furniture, stations.
3. **Interactive hotspots:** invisible or subtle clickable/tappable zones aligned exactly to relevant stations and building entrances; support keyboard E interactions where available.
4. **Player & following companion:** existing character system with appropriate walking/depth.
5. **Optional patient:** an owned, species-appropriate animal chosen by the player for an appropriate patient/handling station; **default none**.
Optional front-layer railings, fences, benches and plants can mask the player for depth, but cannot obscure interactions or cause clutter.

**Do not bake gameplay controls, small explanatory text, patient characters or large navigational panels into the scenery image.** Keep actual game logic, cloud saves, progression and educational modules separate from image layers.

## Farm and Large Animal Campus visual/layout reference
As shown in the v2 approved guide:
- **Rear row:** Equine Center left, Main Teaching Barn center, Bovine Center right.
- **Middle row:** Farrier & Hoof Care, Clinical Skills & Procedures, Grooming & Care, Small Ruminants.
- **Front row:** Swine Center left; Poultry Center right; open courtyard with a continuous path for player movement.
- Soft hills and sky, fences, flowers, light posts, simple silo/windmill accents; enough open ground for player and companion.
- Buildings should serve as clickable room entrances; patient areas remain empty until selection.
- Preserve the campus as both a fun exploration space and a gateway to teaching activities.

## Patient and companion rules
- No default patient in exam, handling, treatment or husbandry stations.
- Player explicitly chooses an **owned** patient of a permitted species.
- Player's following companion is independent of the selected patient.
- Suitable patient placement areas are separate, clearly sized and not baked into scene images.
- Scenery animals, if any, are only background decoration.

## Approval checklist
- [ ] Matches the **approved v2 visual reference** and existing game's illustrated rooms.
- [ ] Approved colors, rounded UI, consistent outlines and shading.
- [ ] Realistic-enough equipment, furniture, scene depth and appropriate architectural detail.
- [ ] Open walkable space, visually distinct functional stations and no overlap.
- [ ] Click hotspots aligned with illustrated objects.
- [ ] Player/following companion/patient remain separate layers; selected patient defaults to none.
- [ ] No unnecessary controls, random artifacts or repeated labels.
- [ ] Review desktop/tablet **actual game screenshots** against an explicitly approved room-specific mockup.

**Change control:** The design format itself is approved. Individual redesigned room mockups and in-game visual replacements still require user approval; code test success is not visual approval.
