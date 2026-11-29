# Vet Pharm Quest — Visual Walkthrough Audit
Recording: user-uploaded 708.9-second (11m 48.9s) 1510×844 game recording; review restricted to aesthetics, space usage, visual consistency, visual navigation clarity, and decorative artwork. Timestamp references are approximate sampled frames.

## Visual priorities

### P0 — Source of repeated visual confusion
1. **Clinic chrome crowds the play area** (00:36, 02:48, 09:36): header navigation wraps, hero card, room card, dashboard, room buttons, and repeated theme banners all compete for attention. Consolidate redundant bars, but never remove a reachable learning activity. Make clinic room artwork the dominant visual area.
2. **Modal catalogs are overlong and inconsistent** (00:24, 01:24, 03:24, 04:12, 08:00–11:00): rows of similar reward cards, excess whitespace in short final rows, small text and too many category tabs. Use reusable uniform cards, fixed art region, compact status/level/price and one meaningful action; preserve scroll after equip. Compare current deployed version: much of this was changed in the recent inventory update.
3. **Room art quality varies**: Imaging (04:12, 11:24), Surgery (03:36, 05:24), and Cat Corner (03:24, 05:00) look well composed in screenshot but feel flatter and more schematic than the already-approved mockups. Bring depth, texture, shadows and equipment detail while keeping station positions and click targets.

### P1 — Room-specific refinement
| Approx video | Scene | Observed visual issue | Target |
| --- | --- | --- | --- |
| 00:12, 01:12, 05:12, 08:12 | Reception | Tiny clinical hall/sign controls, crowded left desk labels; flat floor and sharp transitions | Maintain layout; clean text collisions, improve console framing, door depth, soft shadows; verify recent patch before redoing |
| 01:48, 04:00, 06:48 | Student Study Lounge | Small bookcase and sparse academic workspace compared with approved mockup; tall and small desks, larger library, kitchenette and reptile habitat not obvious from main room view | Approved lounge mockup as target; preserve both arcade cabinets and original station coordinates |
| 00:48, 09:12 | Examination room | Large unused upper wall and minimal visual distinction around equipment | More grounded station props, patient-compatible exam table and clearer equipment art; do not bake patients in |
| 02:12, 04:48, 09:24 | Necropsy | Anatomy specimen displays detailed, central space comparatively flat; labels tiny | More dimensional counters, differentiated specimen cabinet and microscope, retained worksheet stations |
| 02:36, 03:12 | Pharmacy | Flat cabinetry, dense little labels, selected turtle display reads separately from main cabinetry | More grounded shelving, sensible shadowing and cleaner shelf label hierarchy; preserve actual interactions |
| 03:00, 06:24, 08:24 | One Health | Many small text labels and flat equipment; isolation patient sits inside built artwork | Keep central structure; separate selected companion overlay from background art, refine containment visual zones |
| 03:24, 05:00 | Cat Studio | Cozy palette but sparse climbing and hiding architecture relative to approved concept | Fixed multi-level platforms, ramps, scratchers and enrichment; dynamic selected owned cats, never painted-in permanent animals |
| 03:36, 05:24 | Surgery | Functional stations visible but equipment compressed; monitor and cart look small; substantial empty floor | Build toward approved highly detailed equipment art, no station movement; deepen anesthesia and recovery zones |
| 04:12, 11:24 | Diagnostic Imaging | Equipment represented by flat consoles, circular central machine and small film area, not yet a believable radiology teaching suite | Detailed fixed X-ray/US/CT/MRI workstations, legible screens and display space for sourced learning images; preserve image-based teaching |
| 04:24, 06:12, 09:36 | Mechanism & Physiology Lab | Only two large boards and a central table; excessive blank space and little resemblance to the rest of teaching hospital | More purposeful lab apparatus and better wall depth without adding redundant explanatory text |
| 09:48, 10:36 | Dog Kennel Yard | Simplified lawn, kennel fencing and tunnel; falls short of approved detailed sensory-yard aesthetic | Use approved sensory yard design with sniff garden, agility, play, quiet tunnel, kennel architecture; companion overlays |
| 02:48 | Barn / farm preview | Barn illustration resembles a temporary flat prototype, not approved branched campus or species-specific subrooms | Approved master farmyard hub with separate horses, cattle, sheep/goats, pigs, chicken facilities and safe skills; retain planned build |

### P2 — Presentation and interface polish
- 00:00: Student Lounge decoration shop shows emoji-only products and different card pattern than Level Rewards. Replace with artwork that actually matches the equipped furnishing; basic color wall paints can be swatches.
- 04:36 and 07:12: Reception Studio and My Collection use different card sizes, labels and hand-offs; unify room/cosmetic navigation and actual equip states.
- 05:36, 06:00, 09:48: educational modals can contain real disease/pathology images, a clear benefit; their framing is more readable than art-mimicking interface labels. Preserve.
- 07:36: Clinical Skills patient illustration is stylized and explicitly not an anatomical guide. Visual target should be more anatomically convincing while keeping pedagogical caveat and active targets separate.

## Already changed since recording; verify deployed before repeating
The repository has newer commits for: redundant Reception welcome removal, dynamic cat-window preview, shorter upper ivy arch, more dimensional doors, unified collection and room filters, fixed furniture slots, illustrated lounge thumbnails, level artwork variants and master owner collection QA. The video appears to show at least some earlier versions of the catalog, so do not classify all recorded catalog issues as still present without comparing the running deployment.

## Recommended visual build order
1. Regression-check Reception, Level Rewards and My Collection against current deployed code. Resolve actual remaining overlaps only.
2. Finish approved Student Lounge as a fixed-layer backdrop, keep arcade stations and UI hotspots.
3. Improve Imaging and Clinical Skills image/viewer modules (biggest learning-visual gap).
4. Surgery and Necropsy equipment detail pass, using existing structure.
5. Cat Studio and Dog Yard approved mockup alignment plus dynamic companions.
6. One Health, Exam, Pharmacy, Mechanism Lab details.
7. Farm hub and individual species area artwork after hub mockup approval.
8. At each room: compare screenshot before/after at identical viewport; confirm hitboxes, equipped items, companions and door access.

## Verification boundaries
This is an aesthetics review of an uploaded video, not a browser click-through test of the live deployment. No claims of the fixed changes appearing in the uploaded video, and no confirmation of broken clickable functionality. The recording alone cannot establish save failures. Keep everything source-first and avoid regenerating assets that already exist.
