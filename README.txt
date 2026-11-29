VET PHARM QUEST — EQUINE CENTER LAYER PACKAGE
CANVAS: 1672 × 941 (all four backgrounds).
APPROVAL STATUS: Draft station and navigation overlay alignments for visual review; no live game changes.

01 Main Stable Aisle: stalls, tack/grooming, internal hallway to Exam.
02 Farrier: hoof anatomy board, tool wall, hoof stand, anvil, return to aisle.
03 Examination & Diagnostics: standing-horse station, equine scale, radiograph viewer, ultrasound, supplies.
04 Rehabilitation & Lameness: treadmill, ground poles, exercise equipment, gait reference.

Files for each room:
- [name].png — exact user-approved image, untouched.
- [name]_hotspots.svg — transparent clickable-region geometry; no visual borders until hover/near-focus is implemented.
- [name]_patients_EMPTY.png — transparent placeholder; optional species-appropriate player-selected horse remains a separate dynamic layer.
- [name]_HOTSPOT_GUIDE.jpg — position check only; NEVER use as game background.
Also:
- equine_rooms.json — authoritative geometry, activities, and provisional connections.
- equine_layer_clickthrough_PREVIEW.html — local interactive click-through preview; open with a browser.
- 00_all_rooms_hotspot_overview.jpg — visual guide montage.

Important:
The horse stocks, rehabilitation treadmill, radiograph panel, and hoof board are illustration elements of the background; the interaction overlay is what makes them clickable.
Keep actual in-game arrows, E prompt, glow and learning panels as HTML/SVG components above the art, not baked into the PNG.
For correct navigation, preserve an accessible return to the Farm Campus as well as the Stable Aisle. Current preview shows only intra-center navigation.
Selected patients default to NONE in clinical and rehabilitation scenes. Stall residents are background decoration.
Do not add repeated diagnostic stations to other rooms.
