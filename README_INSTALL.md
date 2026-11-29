# Vet Pharm Quest — Dog Yard IMPLEMENTATION ZIP

**This is an installation bundle, not an image-only pack.** It adds a new Dog Yard Customize button, saved coin purchases, XP-level locks, agility theme selection, and three placeable toy positions. It reuses the existing purchased-dog placement module rather than replacing it.


## Included approved background
- `assets/dog-yard-custom/backgrounds/approved_dog_yard_background.png`
- This is the exact approved pastel kennel-yard background image selected for the room.
- It is included in this ZIP as the main visual reference / replacement background asset.
- Note: because the image already contains painted agility equipment, non-default overlay themes may visually double unless the baked-in agility set is removed, masked, or replaced in the live renderer.

## Install
1. Download ZIP and extract into a temporary folder.
2. In the extracted folder, run `python3 install_dog_yard.py /path/to/Vet-Pharm-Quest-` against a checkout of the GitHub repository. If you extracted directly into repo root, run `python3 install_dog_yard.py` there.
3. Review changed `index.html`, new `dog-yard-customization.js`, and `assets/dog-yard-custom/` before committing.
4. Commit/push tested files to the intended deployment branch; GitHub does **not** execute Python installers simply because a ZIP is uploaded.
5. Open the Dog Yard and test coins, level locks, color selection, placement, reload, and mobile layout.

## IMPORTANT visual caveat
The five generated full-canvas agility artwork layers are **artistic approximations**, not pixel-perfect matches to the existing baked-in `assets/reception/dog-yard-enrichment.svg`. As configured, non-default themes render as overlaid equipment artwork; visually inspect for doubled outlines or mismatched positions before publishing. The default lavender theme keeps original scenery as is. For true production-quality swaps, the baked-in agility equipment must be split into exact transparent object layers or removed from the background.

## Security/compatibility
- Only the existing `state`/`persist()` and `updateHUD()` are used for coins and saves.
- Existing companion shop, teaching activities, and user avatar are not redefined.
- Only new `state.vpqYardCustomV1` is added.
- Fails closed if expected hooks are missing. The installer refuses unknown versions.
- Does not modify Supabase tables, cloud authentication, or other rooms.
- `index.html.before-dog-yard-customization.bak` is made before modification.

## Gameplay rules
Education remains unlocked regardless of levels or coins. All new level locks are cosmetic only. The unlocked theme is free; new color choices and toy props cost coins. Each item can be placed in one of the predefined slots; objects do not overlap each other in the slot map.

## Not yet implemented
Exact pixel-perfect occlusion of characters walking behind/agility equipment, and fully matched art swaps. Those require foreground art segmentation and live browser QA. The previous rearward movement change is available in GitHub draft PR #163 and is not automatically applied by this ZIP.
