VET PHARM QUEST — SMALL ANIMAL CLINICAL SKILLS & PROCEDURES
Approved art package | 1672 x 941 pixels

1. Upload the approved PNG, optional foreground PNG, hotspot JSON, empty overlay PNG and SVG hotspot guide together to your GitHub repository (root paths recommended for easy linking).
2. The existing game room ID is `skills`. The campus building entrance labeled "Clinical Skills & Procedures" should route to `skills`, NOT `farm_clinical`; preserve the independent Main Teaching Barn.
3. Use small-animal-clinical-skills-approved.png as the full-bleed background image in that room only. Use `object-fit: fill` when the stage has the established fixed game aspect ratio, and keep the existing avatar, pet and UI as separate elements above it.
4. IMPORTANT: Do NOT enable the optional foreground by default. The user wants the avatar to remain IN FRONT of all furniture. No avatar occlusion, walking behind tables, or dynamic z-index switching is required.
5. The optional table foreground is a FULL-CANVAS transparent PNG with identical 1672x941 geometry to the background. If layering is requested later, position it with exactly the same inset/width/height/object-fit as the background. The empty overlay PNG is provided as a safe future slot, not an additional visual element.
6. Hotspot guide SVG is for developer alignment only. It should NOT be rendered visibly in the shipped game. Use transparent click targets with minimal "?" badges / white outlines consistent with other rooms, rather than permanent labels, yellow glow or extra buttons.
7. Keep existing actions wired: injectionPractice, venipuncturePractice (include in injection/blood draw submenu), diagnosticSkills; new stations are PLANNED areas, not implemented educational content. Do not invent clinical lessons or mark them functional until built and verified.
8. Keep all overlay targets anchored to percent-of-image coordinates (x/1672*100, y/941*100). Check mobile scaling, cursor interaction, E-nearby behavior, and hitboxes before publication.
9. This ZIP does not install code or alter the repository itself. It supplies the APPROVED ART, a real optional tabletop cutout, and a station map for a subsequent code integration.
