# Vet Pharm Quest — Pharmacy & Nutrition layered scene kit

## Approved source and assets
This kit uses the **most recently approved** muted lavender/mint Pharmacy & Nutrition image (1447 × 1087) exactly as provided; it does not redesign the room or alter the existing learning content.

- `assets/pharmacy_approved_background.png` — full approved art
- `assets/center_supply_table_foreground.png` — transparent silhouette cutout of the center table, including contents
- `layer_manifest.json` — source-pixel placement, depth logic, collision region and proposed clickable rectangles
- `pharmacy_depth_and_hotspots.js` — framework-agnostic reference for mapping clicks, depth order and collision
- `local_preview.html` — optional walk-and-click prototype (serve the extracted directory using `python -m http.server`)
- `previews/foreground_on_checkerboard.png` and `previews/clickable_zones.png` — QA reference images

## Behavior
- Existing avatar starts in the front aisle. The foreground table is painted **above** the avatar when avatar footY < 875 and **below** the avatar when avatar footY >= 875 (source coordinates). This visually supports walking behind/in front of the table.
- Do not let the avatar walk **through** the table: provide passable rear and side aisles and a furniture collision zone. The avatar travels around the table, then can move along the narrow gap between table and rear-wall stations. The game’s engine should control the final walkable polygon.
- Keep existing activity UI, bottom navigation, staff menu, request-to-publish, game save/account logic, and existing pharmacy lesson behavior intact.
- Proposed clickable stations: Drug Shelves, Monthly Preventatives, Compounding & Dispensing, Nutrition / therapeutic diets / specialty diets, Toxicology, E-Collars, Leashes & Harnesses, Wound Care, Medicated Shampoos, General Supplies.
- Each clicked zone MUST invoke its corresponding **existing game handler**; the JSON deliberately does not invent a real handler name. For keyboard E-to-interact use a short distance check near station; a player should not trigger an activity merely by walking.

## Known limitations / QA
This is an **occlusion cutout from a flattened image**, not an independent piece of furniture. Because the original table still exists in the background, do not move the overlay or apply a different scale from the background; otherwise it will duplicate. The cutout's hand-traced shape is approximate and needs QA against a real in-game avatar. Moving the table to new furniture slots would require a newly generated clean-background image and new PNG asset. The local HTML demo simulates a simple avatar and click zones; it is not the game engine. Small UI labels in the illustration are decorative, while actual clicks and pedagogy should be supplied by the game's existing station components.

The final integration/publish step has **not** been performed on GitHub.
