VET PHARM QUEST — BOVINE CENTER FOUR-ROOM LAYER PACK

Contains the exact four approved latest artwork images; no mockup revisions.
All images are 1672 x 941 px and are independent backgrounds.

ROOMS:
  01_main_bovine_barn/       ID farm_bovine (preserve existing save ID)
  02_bovine_handling_examination/ ID bovine_handling
  03_calf_care_neonatal/     ID bovine_calves
  04_dairy_nutrition_herd/   ID bovine_dairy

Each room contains:
 backgrounds/<room>.png          approved image
 overlays/hotspots_transparent.svg invisible selectable hit rectangles
 guides/hotspots_debug.svg       debug-only guide, NOT gameplay art
 guides/collision_FIRST_PASS.png red blocked / green possible walkable (unverified)
 overlays/foreground_depth_TEMPLATE.png blank transparent, no hand-cut foreground included
 overlays/customization_EMPTY.png blank transparent optional decor layer
 room.json                       bounds, station actions, connections and spawn

Shared bovine_center_manifest.json describes linked room transitions.
Room center outdoor doors lead to Farm Campus. Left side arch to Handling;
right side arch to Dairy. Calf Care has a dedicated navigation button rather
than pretending a doorway exists in the background image.

IMPORTANT SAFETY RULE: This ZIP deliberately contains NO index.html, HTML
preview, game scripts or replacement game configuration. NEVER unzip this
archive over the repository root or replace the live game homepage/login.
Integrate in a new scoped bovine layer JS file with existing room registration,
then test click hotspots, navigation, avatar depth and collision.
No existing clinical lessons, save structure, or question banks are modified.
Educational station descriptions are placeholders, not clinical guidance.
No live browser/visual hitbox or collision test has been completed.
