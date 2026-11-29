# Vet Pharm Quest — One Health Room / ready-to-upload pack

**This ZIP is intended for uploading to your coding assistant or importing into a repository checkout**, not for uploading as an unopened ZIP to GitHub Pages. GitHub Pages will not automatically unpack a ZIP.

The room implementation is already supported by current `specialist-clinic-wings.js`: it requests `one-health-room-20261129.png` in the repository root. The artwork depicts an empty veterinary isolation suite, diagnostics and testing, and One Health surveillance.

## If sending this ZIP to a coding assistant
Ask it: "Extract the ZIP into my Vet-Pharm-Quest repository and run `python install_one_health.py .`. Preserve existing staff, education, navigation and saved state. Commit the files."

## If working from a local repository checkout
1. Extract the ZIP anywhere.
2. In the extracted folder run `python install_one_health.py /path/to/Vet-Pharm-Quest-`.
3. Commit and push the image file in GitHub (Git and GitHub Pages cannot use the unopened ZIP).

## Included
- `one-health-room-20261129.png`: approved pastel **background**, no characters baked in
- `one-health-room-layers.json`: background, existing staff/avatar/interactions ownership, station locations
- `install_one_health.py`: installs the background without replacing any existing game code; checks the expected integration
- `README_START_HERE.md`

## Expected existing in-game controls
Staff + (up to three staff); avatar and follower sprites; Disease Library, Lab Testing, Cases, PPE/One Health help, and Room View. No displayed isolation patient is added to the background. Existing companion placement controls are not overwritten by this asset-only installer.

## Important
This is one flattened background image, not separated glass/kennel/equipment layers; background art is separate from the live game sprites, hotspots and controls. No guessed foreground mask is included.
