# Art, UI & Room Standards

**Status:** Owner-approved (Dec 2026). This file summarizes the visual identity. The detailed room architecture and customization rules are in the root `AGENTS.md`, `docs/ILLUSTRATED_ROOM_RENDERING_MIGRATION_NOTES.md`, `docs/GAME_DESIGN_FORMAT_GUIDE_V2_APPROVED.md` and `docs/LAYERED_ROOM_CUSTOMIZATION_STANDARD_CAT_PILOT_2026-11-29.md`. Where they are more specific, they win.

## 1. Visual identity
- **Overall feel:** an illustrated veterinary teaching hospital, not a pile of separate quizzes.
- **Style:** pastel, illustrated, chibi/cartoon. Sage green, purple, soft neutrals and fitting wood tones. Avoid heavy saturation, clutter and mixed art styles.
- **Equipment** must be recognizable and medically appropriate. **Animals** need correct species anatomy.
- **Avatars:** keep inclusive options and diverse skin tones.
- **Approved art:** never regenerate approved rooms, characters or companions without a specific reason and owner authorization.
- **Transparent PNG assets:** one complete subject per file. Never bake avatars, companions, buttons, UI text or customizable objects into room backgrounds.
- **Proportions:** keep aspect ratios, perspective, relative scale and lighting consistent.
- **Arcade:** may be brighter or neon while keeping the same character identity.

## 2. Rooms and interaction
- **Hotspots:** illustrated rooms use clickable hotspots aligned to the equipment, and they must stay aligned at every screen size.
- **Outlines and markers:** use restrained white or transparent outlines and small ? info markers. No yellow glow overlays and no big floating station labels.
- **Movement:** keep avatar movement, companion following, E-key/keyboard access and depth behind furniture. Foreground masks must not cut through characters.
- **Scope:** a scale change in one room must not affect other rooms.
- **Stations:** never remove working stations to make a room look simpler. Keep the consistent bottom navigation.

## 3. Customization
- **Separate layers:** rugs, furniture, decor, plants and other customizable objects are separate editable layers in fixed placement slots, unless the owner asks otherwise.
- **Controls:** every customizable item has a clear select, preview, save and replace path. Keep existing purchases, unlocks and placements.
- **What counts as customization:** an object that only appears in a static background is not customization.

## 4. Study and lesson UI
- **Study cards:** follow the colors, type sizes and layout in `docs/FLASHCARD_STUDY_REQUIREMENTS.md` §1, §8 and §10.
- **Corrections color:** green = correct, orange = incorrect. Never use color alone; add text or icons as well.
- **Layout:** responsive for desktop, iPad, phone and landscape. Large tap targets, good contrast.
- **Formatting:** keep paragraphs, bullets, bold, italics, underline and highlights.
- **Clutter:** avoid excess empty space, unnecessary instruction text and oversized navigation.
- **Help text:** put "How to play" or help behind a button, not permanently on top of the content.
