# Vet Pharm Quest — Master Collection Audit & Build Phases

**Source-first snapshot:** November 29, 2026. Repository catalog, not a live player's purchased/owned list. This file contains public cosmetic metadata only. It is not an owner-authenticated screen.

## Non-negotiable design rules

- Educational content is never level-gated. Cosmetics only.
- Retain all saved ownership, XP, coin balances, customizations and cloud saves; do not overwrite or reset state.
- A reward can be owned but unequipped. One named fixed display position per item type; no free dragging or arbitrary coordinates.
- No illustration should imply a feature is usable unless it works. Always use actual art, not placeholder emojis, except simple basic paint color chips.
- Reception couch displays one chosen style; choosing another replaces it; it must be possible to remove the themed style.
- The selected player companion system must not be replaced by baked-in patient sprites.
- No professor names, and keep live educational stations/hotspots intact.

## Verified catalog inventory

- Original Reception Studio catalog: **123** entries.
- Expanded themed / level furniture: **155** entries across **19** groups (including Pride and national flags).
- Core Student Lounge catalog: **11** specialty upgrades, plus shared reception and level inventory.
- Distinct named floor plants in Reception Studio: **6** (Monstera, Fern, Orchid, Pothos, Succulent, Lavender).
- Most themed items use programmable original SVG art from `level-reward-art.js`; some silhouettes remain generic or too similar and need a uniqueness pass.

## Implementation status

| Phase | Scope | Progress / test requirement |
| --- | --- | --- |
| 1 | Reception cleanup | Code committed: redundant WELCOME sign removed; keep all working hotspots. Visual deployment test still required. |
| 2 | Unified inventory | Code committed: search, room filter, direct Equip/Unequip, persistent scroll, no fake preview; regression test ownership and save. |
| 3 | Furniture placement | Code committed: fixed display slots, no player-facing coordinate editor, reception sofa equip/unequip. Check slot collisions in every room. |
| 4 | Student Lounge | Code committed: dedicated illustrated furniture thumbnails and direct equip with no page jump; compare each item to its actual in-room artwork. |
| 5 | Level Rewards & Classic | Code committed: classic items use recognizable item-kind art, semantic variants added for repeated planters, terrariums, sofas and posters; systematic visual QA still required for all themes. |
| 6 | Plants & themes | Inventory reviewed and six existing plant SVGs plus seasonal wallpaper art connected to collection thumbnails; additional duplicate-looking variants require in-game visual QA. |
| 7 | Owner QA gallery | Code committed: 24-at-a-time read-only catalog cards with artwork, ID, source group, room, level and coin value, accessible only after existing GitHub owner verification. Runtime visual test pending. |
| 8 | Regression & publish QA | Not yet visually verified: test Reception, Lounge, Treatment, Cat Studio, Dog Yard; small screens; owned/unowned; cloud restore; sofa switching; no hotspot interference. |

## Plant audit

| Item | Artwork source | Placement policy |
| --- | --- | --- |
| Monstera leaf planter (`plant-monstera`) | `assets/reception/plant-monstera.svg` | Shared floor-planter replacement slot; do not stack all varieties. |
| Feathery fern planter (`plant-fern`) | `assets/reception/plant-fern.svg` | Shared floor-planter replacement slot; do not stack all varieties. |
| Pink orchid planter (`plant-orchid`) | `assets/reception/plant-orchid.svg` | Shared floor-planter replacement slot; do not stack all varieties. |
| Trailing pothos planter (`plant-pothos`) | `assets/reception/plant-pothos.svg` | Shared floor-planter replacement slot; do not stack all varieties. |
| Rosette succulent planter (`plant-succulent`) | `assets/reception/plant-succulent.svg` | Shared floor-planter replacement slot; do not stack all varieties. |
| Lavender bloom planter (`plant-lavender`) | `assets/reception/plant-lavender.svg` | Shared floor-planter replacement slot; do not stack all varieties. |

Other plant-related collection types include `decor-planter`, `decor-plant-pair`, `plantFloor`, `hanging`, `themeDisplay`, and theme-group planters. Keep each independently titled but avoid simultaneous overlapping placements in the same slot.

## Theme overview

| Collection | Count | Primary QA risk |
| --- | ---: | --- |
| 🍄 Mushroom Cottage | 9 | Compare label to actual silhouette, texture and room anchor |
| 🧚 Fairy Garden | 8 | Compare label to actual silhouette, texture and room anchor |
| 👑 Royal Palace | 8 | Compare label to actual silhouette, texture and room anchor |
| 💗 Pink Paradise | 7 | Compare label to actual silhouette, texture and room anchor |
| 🦇 Dracula's Castle | 7 | Compare label to actual silhouette, texture and room anchor |
| 🦸 Comic Heroes | 7 | Compare label to actual silhouette, texture and room anchor |
| ⛄ Snow Day | 7 | Compare label to actual silhouette, texture and room anchor |
| 🇺🇸 Stars & Stripes | 7 | Compare label to actual silhouette, texture and room anchor |
| 🤠 Cowboy Ranch | 7 | Compare label to actual silhouette, texture and room anchor |
| 🐮 Barnyard Buddies | 7 | Compare label to actual silhouette, texture and room anchor |
| 🦎 Reptile Rescue | 7 | Compare label to actual silhouette, texture and room anchor |
| 🦖 Jurassic Vet | 8 | Compare label to actual silhouette, texture and room anchor |
| 🏳️‍🌈 Pride Flags | 16 | Compare label to actual silhouette, texture and room anchor |
| 🌍 National Flags | 14 | Compare label to actual silhouette, texture and room anchor |
| 🐄 Cow Cottage | 7 | Compare label to actual silhouette, texture and room anchor |
| 🐴 Horse Stable | 7 | Compare label to actual silhouette, texture and room anchor |
| 🐷 Piggy Picnic | 7 | Compare label to actual silhouette, texture and room anchor |
| 🦔 Hedgehog Hollow | 7 | Compare label to actual silhouette, texture and room anchor |
| 🏳️‍🌈 Pride Celebration | 8 | Compare label to actual silhouette, texture and room anchor |

## Original Reception catalog (source inventory)

| ID | Display label | Type | Price (coins) |
| --- | --- | --- | ---: |
| `cat-hide-mushroom` | Strawberry mushroom hideaway | catHide | 46 |
| `cat-hide-cottage` | Fairy cottage kitty house | catHide | 55 |
| `cat-hide-pumpkin` | Harvest pumpkin hideout | catHide | 49 |
| `cat-climb-cloudsteps` | Puffy cloud climbing steps | catAccess | 48 |
| `cat-climb-rainbowladder` | Rainbow climbing ladder | catAccess | 44 |
| `cat-climb-flowerbridge` | Blossom canopy bridge | catBridge | 59 |
| `cat-climb-starbridge` | Midnight star bridge | catBridge | 62 |
| `cat-hide-leafpod` | Leaf canopy hanging nest | catHammock | 58 |
| `cat-enrich-stairs` | Pastel kitty staircase | catAccess | 42 |
| `cat-enrich-ramp` | Non-slip climbing ramp | catAccess | 45 |
| `cat-enrich-bridge` | Cloud canopy wall bridge | catBridge | 55 |
| `cat-enrich-tunnel` | Lavender crinkle play tunnel | catTunnel | 39 |
| `cat-enrich-puzzle` | Mint puzzle-feeder station | catPuzzle | 38 |
| `cat-enrich-wand` | Butterfly feather wand display | catWand | 25 |
| `cat-enrich-hammock` | Rosy hanging cat hammock | catHammock | 52 |
| `cat-enrich-scratchboard` | Sisal scratch mat | catScratch | 29 |
| `rug-celestial` | Celestial midnight rug | rug | 55 |
| `rug-paws` | Blush paw-print rug | rug | 40 |
| `rug-forest` | Boho forest rug | rug | 48 |
| `rug-coffee` | Cozy café rug | rug | 42 |
| `seat-sofa-rose` | Rose petal couch | furniture | 80 |
| `seat-sofa-midnight` | Midnight starlight couch | furniture | 95 |
| `seat-sofa-linen` | Boho linen couch | furniture | 75 |
| `cat-companion-tabby` | Sunny tabby companion | catCompanion | 40 |
| `cat-companion-tuxedo` | Tuxedo companion | catCompanion | 45 |
| `cat-companion-calico` | Calico companion | catCompanion | 45 |
| `cat-companion-gray` | Silver gray companion | catCompanion | 45 |
| `cat-room-scratcher` | Cat lounge scratching tower | catRoomToy | 35 |
| `cat-room-window` | Cat lounge sunshine window | catRoomWindow | 45 |
| `cat-room-toy` | Cat lounge enrichment basket | catRoomBasket | 30 |
| `decor-paw-floor-lamp` | Pastel paw-print floor lamp | floorLamp | 38 |
| `decor-pet-table-lamp` | Pet-heart tabletop lamp | tableLamp | 28 |
| `decor-paw-ottoman` | Quilted paw-print ottoman | ottoman | 40 |
| `decor-donut-dog-bed` | Lavender donut dog bed | dogBed | 42 |
| `decor-moon-cat-bed` | Moonlight crescent cat bed | catBed | 46 |
| `decor-coffee-tray` | Cozy coffee-table accessory tray | tableTop | 30 |
| `decor-coffee-table` | Cozy clinic coffee table | coffeeTable | 0 |
| `decor-coffee-table-cloud` | Cloud café coffee table | coffeeTable | 42 |
| `decor-coffee-table-scifi` | Holographic science coffee table | coffeeTable | 65 |
| `decor-cat-blanket` | Blanket-wrapped comfort cat | decor | 28 |
| `decor-cat-carrier-cozy` | Cozy covered cat carrier | decor | 38 |
| `decor-armchair` | Cozy reading armchair | decor | 45 |
| `decor-side-table` | Round tea side table | decor | 28 |
| `decor-bookcase` | Clinic bookshelf | decor | 55 |
| `decor-scifi-testtubes` | Glowing test-tube rack | decor | 45 |
| `decor-scifi-alien` | Friendly alien visitor | decor | 55 |
| `decor-scifi-ufo` | Mini UFO specimen dome | decor | 60 |
| `decor-scifi-planter` | Alien crystal planter | decor | 42 |
| `decor-scifi-console` | Space lab holo-console | decor | 65 |
| `paint-peach` | Peach clinic | wall | 0 |
| `paint-mint` | Soft mint | wall | 0 |
| `paint-blue` | Sky blue | wall | 0 |
| `paint-lavender` | Lavender | wall | 0 |
| `wall-floral` | Spring floral wallpaper | wall | 35 |
| `wall-halloween` | Halloween wallpaper | wall | 50 |
| `wall-pride` | Community & Pride wallpaper | wall | 40 |
| `wall-winter` | Winter lights wallpaper | wall | 45 |
| `decor-cat` | Calm cat corner | decor | 50 |
| `decor-kids` | Kids reading and play corner | decor | 45 |
| `decor-pumpkin` | Pumpkin display | decor | 20 |
| `decor-rainbow` | Pride/community board | decor | 20 |
| `decor-holiday` | Winter lights | decor | 25 |
| `seat-sofa-lavender` | Lavender waiting-room sofa | furniture | 0 |
| `seat-sofa-sage` | Sage green sofa | furniture | 45 |
| `seat-sofa-blue` | Blue cloud sofa | furniture | 50 |
| `decor-planter` | Floor plant & planter | decor | 25 |
| `decor-plant-pair` | Two leafy plants | decor | 35 |
| `decor-cat-tree` | Cat tree with hideout | decor | 65 |
| `decor-carrier` | Cat carrier | decor | 20 |
| `decor-dog-carrier` | Dog travel crate | decor | 30 |
| `decor-pet-art` | Framed pet portraits | decor | 30 |
| `decor-paw-art` | Paw-print mural | decor | 20 |
| `decor-toy-bin` | Dog toy basket | decor | 30 |
| `decor-magazines` | Vet magazine collection | decor | 18 |
| `decor-treat-display` | Treat display cabinet | decor | 45 |
| `decor-cat-tree-cloud` | Cloud cat climbing tower | decor | 70 |
| `decor-cat-tree-castle` | Halloween castle cat tower | decor | 130 |
| `decor-cat-tree-forest` | Woodland forest cat tower | decor | 110 |
| `decor-cat-tree-moon` | Midnight moon cat tower | decor | 125 |
| `plant-monstera` | Monstera leaf planter | plantFloor | 36 |
| `plant-fern` | Feathery fern planter | plantFloor | 36 |
| `plant-orchid` | Pink orchid planter | plantFloor | 36 |
| `plant-pothos` | Trailing pothos planter | plantFloor | 36 |
| `plant-succulent` | Rosette succulent planter | plantFloor | 36 |
| `plant-lavender` | Lavender bloom planter | plantFloor | 36 |
| `display-christmas` | Christmas tree | themeDisplay | 39 |
| `display-hanukkah` | Hanukkah candle display | themeDisplay | 25 |
| `display-kwanzaa` | Kwanzaa kinara display | themeDisplay | 25 |
| `display-snow` | Snow-globe corner | themeDisplay | 39 |
| `display-valentines` | Valentine hearts display | themeDisplay | 39 |
| `display-stpatricks` | St. Patrick’s shamrock display | themeDisplay | 39 |
| `display-midnight` | Midnight moonlight | themeDisplay | 39 |
| `display-unicorn` | Unicorn dreams | themeDisplay | 39 |
| `display-boho` | Boho macramé display | themeDisplay | 39 |
| `display-coffee` | Cozy coffee corner | themeDisplay | 39 |
| `display-scifi` | Medical sci-fi scanner | themeDisplay | 39 |
| `wall-christmas` | Christmas pine and ornaments wallpaper | wall | 48 |
| `wall-hanukkah` | Hanukkah blue and gold wallpaper | wall | 48 |
| `wall-kwanzaa` | Kwanzaa red black and green wallpaper | wall | 48 |
| `wall-snowglow` | Snowy winter night wallpaper | wall | 48 |
| `wall-valentines` | Valentine hearts wallpaper | wall | 48 |
| `wall-stpatricks` | St. Patrick’s clovers wallpaper | wall | 48 |
| `wall-midnight` | Midnight stars wallpaper | wall | 48 |
| `wall-unicorn` | Unicorn rainbow magic wallpaper | wall | 48 |
| `wall-boho` | Boho botanical wallpaper | wall | 48 |
| `wall-coffee` | Coffeehouse wallpaper | wall | 48 |
| `wall-scifi` | Medical sci-fi lab wallpaper | wall | 48 |
| `rug-halloween` | Pumpkin Patch rug | rug | 35 |
| `desk-halloween` | Pumpkin Patch counter display | deskAccent | 25 |
| `hanging-halloween` | Pumpkin Patch hanging greenery | hanging | 30 |
| `cataccent-halloween` | Pumpkin Patch cat nook | catAccent | 35 |
| `rug-winter` | Winter Glow rug | rug | 35 |
| `desk-winter` | Winter Glow counter display | deskAccent | 25 |
| `hanging-winter` | Winter Glow hanging greenery | hanging | 30 |
| `cataccent-winter` | Winter Glow cat nook | catAccent | 35 |
| `rug-pride` | Rainbow Joy rug | rug | 35 |
| `desk-pride` | Rainbow Joy counter display | deskAccent | 25 |
| `hanging-pride` | Rainbow Joy hanging greenery | hanging | 30 |
| `cataccent-pride` | Rainbow Joy cat nook | catAccent | 35 |
| `rug-spring` | Flower Garden rug | rug | 35 |
| `desk-spring` | Flower Garden counter display | deskAccent | 25 |
| `hanging-spring` | Flower Garden hanging greenery | hanging | 30 |
| `cataccent-spring` | Flower Garden cat nook | catAccent | 35 |

## Expanded level / theme furniture (source inventory)

| ID | Display label | Room | Kind | Level | Coins | Theme |
| --- | --- | --- | --- | ---: | ---: | --- |
| `exclusive-0-0` | 🍄 toadstool cat tree | catcorner | tree | 3 | 25 | 🍄 Mushroom Cottage |
| `exclusive-0-1` | 🍄 spotted mushroom couch | reception | sofa | 4 | 37 | 🍄 Mushroom Cottage |
| `exclusive-0-2` | 🍄 moss circle rug | reception | rug | 5 | 49 | 🍄 Mushroom Cottage |
| `exclusive-0-3` | 🍄 mushroom chew toy chest | yardview | box | 6 | 61 | 🍄 Mushroom Cottage |
| `exclusive-0-4` | 🍄 fern and mushrooms | treatment | plant | 8 | 73 | 🍄 Mushroom Cottage |
| `exclusive-0-5` | 🍄 spore lantern | reception | lamp | 9 | 85 | 🍄 Mushroom Cottage |
| `exclusive-1-0` | 🧚 fairy cottage cat pod | catcorner | pod | 4 | 31 | 🧚 Fairy Garden |
| `exclusive-1-1` | 🧚 petal blossom couch | reception | sofa | 5 | 43 | 🧚 Fairy Garden |
| `exclusive-1-2` | 🧚 butterfly meadow rug | reception | rug | 6 | 55 | 🧚 Fairy Garden |
| `exclusive-1-3` | 🧚 flower dog toy basket | yardview | box | 7 | 67 | 🧚 Fairy Garden |
| `exclusive-1-4` | 🧚 fairy-lantern display | treatment | lamp | 9 | 79 | 🧚 Fairy Garden |
| `exclusive-2-0` | 👑 velvet royal sofa | reception | sofa | 5 | 37 | 👑 Royal Palace |
| `exclusive-2-1` | 👑 royal crest banner | reception | banner | 6 | 49 | 👑 Royal Palace |
| `exclusive-2-2` | 👑 palace carpet | reception | rug | 7 | 61 | 👑 Royal Palace |
| `exclusive-2-3` | 👑 castle cat tower | catcorner | tree | 8 | 73 | 👑 Royal Palace |
| `exclusive-2-4` | 👑 royal pup bed | yardview | bed | 10 | 85 | 👑 Royal Palace |
| `exclusive-3-0` | 💗 pink cloud couch | reception | sofa | 6 | 43 | 💗 Pink Paradise |
| `exclusive-3-1` | 💗 heart-shaped rug | reception | rug | 7 | 55 | 💗 Pink Paradise |
| `exclusive-3-2` | 💗 pink tulip planter | reception | plant | 8 | 67 | 💗 Pink Paradise |
| `exclusive-3-3` | 💗 bow cat tower | catcorner | tree | 9 | 79 | 💗 Pink Paradise |
| `exclusive-3-4` | 💗 blush dog toy chest | yardview | box | 11 | 91 | 💗 Pink Paradise |
| `exclusive-4-0` | 🦇 gothic velvet sofa | reception | sofa | 7 | 49 | 🦇 Dracula's Castle |
| `exclusive-4-1` | 🦇 spiderweb rug | reception | rug | 8 | 61 | 🦇 Dracula's Castle |
| `exclusive-4-2` | 🦇 spooky candle lamp | reception | lamp | 9 | 73 | 🦇 Dracula's Castle |
| `exclusive-4-3` | 🦇 bat-wing cat tree | catcorner | tree | 10 | 85 | 🦇 Dracula's Castle |
| `exclusive-4-4` | 🦇 pumpkin toy basket | yardview | box | 12 | 97 | 🦇 Dracula's Castle |
| `exclusive-5-0` | 🦸 hero action couch | reception | sofa | 8 | 55 | 🦸 Comic Heroes |
| `exclusive-5-1` | 🦸 lightning-bolt rug | reception | rug | 9 | 67 | 🦸 Comic Heroes |
| `exclusive-5-2` | 🦸 comic action poster | reception | banner | 10 | 79 | 🦸 Comic Heroes |
| `exclusive-5-3` | 🦸 super-cat lookout | catcorner | tree | 11 | 91 | 🦸 Comic Heroes |
| `exclusive-5-4` | 🦸 shield dog toybox | yardview | box | 13 | 103 | 🦸 Comic Heroes |
| `exclusive-6-0` | ⛄ snowman pillow couch | reception | sofa | 9 | 61 | ⛄ Snow Day |
| `exclusive-6-1` | ⛄ snowflake knit rug | reception | rug | 10 | 73 | ⛄ Snow Day |
| `exclusive-6-2` | ⛄ snowman window garland | reception | banner | 11 | 85 | ⛄ Snow Day |
| `exclusive-6-3` | ⛄ warm cat igloo | catcorner | pod | 12 | 97 | ⛄ Snow Day |
| `exclusive-6-4` | ⛄ snow pup toy chest | yardview | box | 14 | 109 | ⛄ Snow Day |
| `exclusive-7-0` | 🇺🇸 Fourth of July bunting | reception | banner | 10 | 67 | 🇺🇸 Stars & Stripes |
| `exclusive-7-1` | 🇺🇸 red-white-blue star rug | reception | rug | 11 | 79 | 🇺🇸 Stars & Stripes |
| `exclusive-7-2` | 🇺🇸 festive star lamp | reception | lamp | 12 | 91 | 🇺🇸 Stars & Stripes |
| `exclusive-7-3` | 🇺🇸 holiday dog enrichment bin | yardview | box | 13 | 103 | 🇺🇸 Stars & Stripes |
| `exclusive-7-4` | 🇺🇸 starry treatment trolley | treatment | cart | 15 | 115 | 🇺🇸 Stars & Stripes |
| `exclusive-8-0` | 🤠 western leather couch | reception | sofa | 11 | 73 | 🤠 Cowboy Ranch |
| `exclusive-8-1` | 🤠 cowprint rug | reception | rug | 12 | 85 | 🤠 Cowboy Ranch |
| `exclusive-8-2` | 🤠 desert cactus planter | reception | plant | 13 | 97 | 🤠 Cowboy Ranch |
| `exclusive-8-3` | 🤠 horseshoe wall art | reception | banner | 14 | 109 | 🤠 Cowboy Ranch |
| `exclusive-8-4` | 🤠 ranch dog toy trough | yardview | box | 16 | 121 | 🤠 Cowboy Ranch |
| `exclusive-9-0` | 🐮 cowspot comfy sofa | reception | sofa | 12 | 79 | 🐮 Barnyard Buddies |
| `exclusive-9-1` | 🐮 piglet pink rug | reception | rug | 13 | 91 | 🐮 Barnyard Buddies |
| `exclusive-9-2` | 🐮 horse pasture wall hanging | reception | banner | 14 | 103 | 🐮 Barnyard Buddies |
| `exclusive-9-3` | 🐮 hedgehog cozy hide | catcorner | pod | 15 | 115 | 🐮 Barnyard Buddies |
| `exclusive-9-4` | 🐮 piggy dog toy chest | yardview | box | 17 | 127 | 🐮 Barnyard Buddies |
| `exclusive-10-0` | 🦎 gecko leaf rug | reception | rug | 13 | 85 | 🦎 Reptile Rescue |
| `exclusive-10-1` | 🦎 turtle literature bookshelf | reception | shelf | 14 | 97 | 🦎 Reptile Rescue |
| `exclusive-10-2` | 🦎 mini reptile terrarium | reception | terrarium | 15 | 109 | 🦎 Reptile Rescue |
| `exclusive-10-3` | 🦎 snake rescue wall art | treatment | banner | 16 | 121 | 🦎 Reptile Rescue |
| `exclusive-10-4` | 🦎 reptile-shaped cat tunnel | catcorner | pod | 18 | 133 | 🦎 Reptile Rescue |
| `exclusive-11-0` | 🦖 dinosaur footstep rug | reception | rug | 14 | 91 | 🦖 Jurassic Vet |
| `exclusive-11-1` | 🦖 brontosaurus lounge couch | reception | sofa | 15 | 103 | 🦖 Jurassic Vet |
| `exclusive-11-2` | 🦖 fossil wall display | reception | banner | 16 | 115 | 🦖 Jurassic Vet |
| `exclusive-11-3` | 🦖 volcano cat tower | catcorner | tree | 17 | 127 | 🦖 Jurassic Vet |
| `exclusive-11-4` | 🦖 dinosaur chew toy bin | yardview | box | 19 | 139 | 🦖 Jurassic Vet |
| `exclusive-11-5` | 🦖 prehistoric science terrarium | treatment | terrarium | 20 | 151 | 🦖 Jurassic Vet |
| `flag-pride-0` | 🏳️ Rainbow Pride flag | reception | flag | 1 | 0 | 🏳️‍🌈 Pride Flags |
| `flag-pride-1` | 🏳️ Progress Pride flag | reception | flag | 1 | 0 | 🏳️‍🌈 Pride Flags |
| `flag-pride-2` | 🏳️ Trans Pride flag | reception | flag | 1 | 0 | 🏳️‍🌈 Pride Flags |
| `flag-pride-3` | 🏳️ Bisexual Pride flag | reception | flag | 1 | 0 | 🏳️‍🌈 Pride Flags |
| `flag-pride-4` | 🏳️ Pansexual Pride flag | reception | flag | 1 | 0 | 🏳️‍🌈 Pride Flags |
| `flag-pride-5` | 🏳️ Lesbian Pride flag | reception | flag | 1 | 0 | 🏳️‍🌈 Pride Flags |
| `flag-pride-6` | 🏳️ Gay Men Pride flag | reception | flag | 1 | 0 | 🏳️‍🌈 Pride Flags |
| `flag-pride-7` | 🏳️ Asexual Pride flag | reception | flag | 1 | 0 | 🏳️‍🌈 Pride Flags |
| `flag-pride-8` | 🏳️ Aromantic Pride flag | reception | flag | 1 | 0 | 🏳️‍🌈 Pride Flags |
| `flag-pride-9` | 🏳️ Nonbinary Pride flag | reception | flag | 1 | 0 | 🏳️‍🌈 Pride Flags |
| `flag-pride-10` | 🏳️ Genderfluid Pride flag | reception | flag | 1 | 0 | 🏳️‍🌈 Pride Flags |
| `flag-pride-11` | 🏳️ Genderqueer Pride flag | reception | flag | 1 | 0 | 🏳️‍🌈 Pride Flags |
| `flag-pride-12` | 🏳️ Agender Pride flag | reception | flag | 1 | 0 | 🏳️‍🌈 Pride Flags |
| `flag-pride-13` | 🏳️ Intersex Pride flag | reception | flag | 1 | 0 | 🏳️‍🌈 Pride Flags |
| `flag-pride-14` | 🏳️ Polysexual Pride flag | reception | flag | 1 | 0 | 🏳️‍🌈 Pride Flags |
| `flag-pride-15` | 🏳️ Demi Pride flag | reception | flag | 1 | 0 | 🏳️‍🌈 Pride Flags |
| `flag-national-0` | 🇺🇸 United States flag | reception | flag | 1 | 0 | 🌍 National Flags |
| `flag-national-1` | 🇨🇦 Canada flag | reception | flag | 1 | 0 | 🌍 National Flags |
| `flag-national-2` | 🇲🇽 Mexico flag | reception | flag | 1 | 0 | 🌍 National Flags |
| `flag-national-3` | 🇬🇧 United Kingdom flag | reception | flag | 1 | 0 | 🌍 National Flags |
| `flag-national-4` | 🇵🇷 Puerto Rico flag | reception | flag | 1 | 0 | 🌍 National Flags |
| `flag-national-5` | 🇧🇷 Brazil flag | reception | flag | 1 | 0 | 🌍 National Flags |
| `flag-national-6` | 🇵🇭 Philippines flag | reception | flag | 1 | 0 | 🌍 National Flags |
| `flag-national-7` | 🇺🇦 Ukraine flag | reception | flag | 1 | 0 | 🌍 National Flags |
| `flag-national-8` | 🇮🇪 Ireland flag | reception | flag | 1 | 0 | 🌍 National Flags |
| `flag-national-9` | 🇯🇵 Japan flag | reception | flag | 1 | 0 | 🌍 National Flags |
| `flag-national-10` | 🇮🇳 India flag | reception | flag | 1 | 0 | 🌍 National Flags |
| `flag-national-11` | 🇩🇪 Germany flag | reception | flag | 1 | 0 | 🌍 National Flags |
| `flag-national-12` | 🇿🇦 South Africa flag | reception | flag | 1 | 0 | 🌍 National Flags |
| `flag-national-13` | 🇯🇲 Jamaica flag | reception | flag | 1 | 0 | 🌍 National Flags |
| `specialtheme-0-0` | 🐄 cowprint snuggle couch | reception | sofa | 4 | 30 | 🐄 Cow Cottage |
| `specialtheme-0-1` | 🐄 daisy cow rug | reception | rug | 5 | 41 | 🐄 Cow Cottage |
| `specialtheme-0-2` | 🐄 calf pasture wall banner | reception | banner | 7 | 52 | 🐄 Cow Cottage |
| `specialtheme-0-3` | 🐄 cow-nose toybox | yardview | box | 8 | 63 | 🐄 Cow Cottage |
| `specialtheme-0-4` | 🐄 cow-print ward cart | treatment | cart | 10 | 74 | 🐄 Cow Cottage |
| `specialtheme-1-0` | 🐴 pasture fence sofa | reception | sofa | 5 | 37 | 🐴 Horse Stable |
| `specialtheme-1-1` | 🐴 hoofprint floor rug | reception | rug | 6 | 48 | 🐴 Horse Stable |
| `specialtheme-1-2` | 🐴 horse portrait banner | reception | banner | 8 | 59 | 🐴 Horse Stable |
| `specialtheme-1-3` | 🐴 foal grooming toy chest | yardview | box | 9 | 70 | 🐴 Horse Stable |
| `specialtheme-1-4` | 🐴 horse-shoe plant stand | treatment | plant | 11 | 81 | 🐴 Horse Stable |
| `specialtheme-2-0` | 🐷 pink piglet couch | reception | sofa | 6 | 44 | 🐷 Piggy Picnic |
| `specialtheme-2-1` | 🐷 pig snout oval rug | reception | rug | 7 | 55 | 🐷 Piggy Picnic |
| `specialtheme-2-2` | 🐷 piggy bunting wall banner | reception | banner | 9 | 66 | 🐷 Piggy Picnic |
| `specialtheme-2-3` | 🐷 piglet enrichment basket | yardview | box | 10 | 77 | 🐷 Piggy Picnic |
| `specialtheme-2-4` | 🐷 pink pig pet bed | catcorner | bed | 12 | 88 | 🐷 Piggy Picnic |
| `specialtheme-3-0` | 🦔 tiny hedgehog cave | catcorner | pod | 7 | 51 | 🦔 Hedgehog Hollow |
| `specialtheme-3-1` | 🦔 leaf nest cushion | catcorner | bed | 8 | 62 | 🦔 Hedgehog Hollow |
| `specialtheme-3-2` | 🦔 hedgehog forest rug | reception | rug | 10 | 73 | 🦔 Hedgehog Hollow |
| `specialtheme-3-3` | 🦔 hedgehog plush sofa | reception | sofa | 11 | 84 | 🦔 Hedgehog Hollow |
| `specialtheme-3-4` | 🦔 hedgehog garden planter | treatment | plant | 13 | 95 | 🦔 Hedgehog Hollow |
| `specialtheme-4-0` | 🏳️‍🌈 rainbow cloud waiting sofa | reception | sofa | 8 | 58 | 🏳️‍🌈 Pride Celebration |
| `specialtheme-4-1` | 🏳️‍🌈 rainbow rainbow-arc rug | reception | rug | 9 | 69 | 🏳️‍🌈 Pride Celebration |
| `specialtheme-4-2` | 🏳️‍🌈 trans pride inspired pastel lamp | reception | lamp | 11 | 80 | 🏳️‍🌈 Pride Celebration |
| `specialtheme-4-3` | 🏳️‍🌈 rainbow cat perch | catcorner | tree | 12 | 91 | 🏳️‍🌈 Pride Celebration |
| `specialtheme-4-4` | 🏳️‍🌈 pride paw dog toy chest | yardview | box | 14 | 102 | 🏳️‍🌈 Pride Celebration |
| `specialtheme-4-5` | 🏳️‍🌈 celebration ward art | treatment | banner | 15 | 113 | 🏳️‍🌈 Pride Celebration |
| `detail-0-0` | 🍄 glowing mushroom terrarium | reception | terrarium | 7 | 84 | 🍄 Mushroom Cottage |
| `detail-0-1` | 🍄 woodland leaf cat nest | catcorner | pod | 10 | 109 | 🍄 Mushroom Cottage |
| `detail-0-2` | 🍄 tiny toadstool dog toy hamper | yardview | box | 12 | 127 | 🍄 Mushroom Cottage |
| `detail-1-0` | 🧚 wisteria hanging planter | reception | plant | 8 | 91 | 🧚 Fairy Garden |
| `detail-1-1` | 🧚 enchanted wand toy chest | yardview | box | 10 | 109 | 🧚 Fairy Garden |
| `detail-1-2` | 🧚 moonlit butterfly cat perch | catcorner | tree | 13 | 134 | 🧚 Fairy Garden |
| `detail-2-0` | 👑 rose garden planter | reception | plant | 9 | 98 | 👑 Royal Palace |
| `detail-2-1` | 👑 jewel-studded dog toy chest | yardview | box | 11 | 116 | 👑 Royal Palace |
| `detail-2-2` | 👑 crown canopy cat bed | catcorner | pod | 13 | 134 | 👑 Royal Palace |
| `detail-3-0` | 💗 pink strawberry planter | reception | plant | 9 | 98 | 💗 Pink Paradise |
| `detail-3-1` | 💗 heart balloon dog toy box | yardview | box | 12 | 123 | 💗 Pink Paradise |
| `detail-4-0` | 🦇 black rose planter | reception | plant | 9 | 98 | 🦇 Dracula's Castle |
| `detail-4-1` | 🦇 coffin-shaped plush pet bed | catcorner | bed | 12 | 123 | 🦇 Dracula's Castle |
| `detail-5-0` | 🦸 comic lightning cactus | reception | plant | 9 | 98 | 🦸 Comic Heroes |
| `detail-5-1` | 🦸 hero cape cat tunnel | catcorner | pod | 13 | 130 | 🦸 Comic Heroes |
| `detail-6-0` | ⛄ frosted pine planter | reception | plant | 9 | 98 | ⛄ Snow Day |
| `detail-6-1` | ⛄ penguin toy storage chest | yardview | box | 12 | 123 | ⛄ Snow Day |
| `detail-7-0` | 🇺🇸 summer flower planter | reception | plant | 9 | 98 | 🇺🇸 Stars & Stripes |
| `detail-7-1` | 🇺🇸 patriotic puppy rope toy chest | yardview | box | 13 | 130 | 🇺🇸 Stars & Stripes |
| `detail-8-0` | 🤠 western cactus garden | reception | plant | 9 | 98 | 🤠 Cowboy Ranch |
| `detail-8-1` | 🤠 cowhide cat hideaway | catcorner | pod | 13 | 130 | 🤠 Cowboy Ranch |
| `detail-9-0` | 🐮 sunflower milk-pail planter | reception | plant | 9 | 98 | 🐮 Barnyard Buddies |
| `detail-9-1` | 🐮 barn-cat climbing loft | catcorner | tree | 13 | 130 | 🐮 Barnyard Buddies |
| `detail-10-0` | 🦎 jungle philodendron planter | reception | plant | 9 | 98 | 🦎 Reptile Rescue |
| `detail-10-1` | 🦎 lizard enrichment toy bin | yardview | box | 13 | 130 | 🦎 Reptile Rescue |
| `detail-11-0` | 🦖 giant fern planter | reception | plant | 9 | 98 | 🦖 Jurassic Vet |
| `detail-11-1` | 🦖 baby triceratops cat nest | catcorner | pod | 13 | 130 | 🦖 Jurassic Vet |
| `detail-12-0` | 🐄 dairy flower pot | reception | plant | 9 | 98 | 🐄 Cow Cottage |
| `detail-12-1` | 🐄 cozy calf cat cubby | catcorner | pod | 13 | 130 | 🐄 Cow Cottage |
| `detail-13-0` | 🐴 hay bale flower planter | reception | plant | 9 | 98 | 🐴 Horse Stable |
| `detail-13-1` | 🐴 pony grooming cat station | catcorner | tree | 13 | 130 | 🐴 Horse Stable |
| `detail-14-0` | 🐷 little pig flower pot | reception | plant | 9 | 98 | 🐷 Piggy Picnic |
| `detail-14-1` | 🐷 piglet tunnel for cats | catcorner | pod | 13 | 130 | 🐷 Piggy Picnic |
| `detail-15-0` | 🦔 woodland mushroom planter | reception | plant | 9 | 98 | 🦔 Hedgehog Hollow |
| `detail-15-1` | 🦔 hedgehog plush toy basket | yardview | box | 13 | 130 | 🦔 Hedgehog Hollow |
| `detail-16-0` | 🏳️‍🌈 rainbow daisy planter | reception | plant | 9 | 98 | 🏳️‍🌈 Pride Celebration |
| `detail-16-1` | 🏳️‍🌈 rainbow ribbon cat toy den | catcorner | pod | 13 | 130 | 🏳️‍🌈 Pride Celebration |

## Student Lounge specialty collection

| Item ID | Fixed display slot | Unlock level |
| --- | --- | ---: |
| `lounge-coffee-deluxe` | coffee | 3 |
| `lounge-microwave` | microwave | 2 |
| `lounge-snack-bin` | snack | 1 |
| `lounge-egg-chair` | seating | 4 |
| `lounge-hanging-chair` | seating | 6 |
| `lounge-stools` | stools | 3 |
| `lounge-vines` | vines | 2 |
| `lounge-planter-pack` | plants | 3 |
| `lounge-reptile-deluxe` | habitat | 5 |
| `lounge-magazines` | magazines | 1 |
| `lounge-coffee-table` | table | 2 |

## Functional QA checklist

- [ ] Opening My Collection, applying a filter, and equipping a card does **not** jump to another menu or to the top.
- [ ] Reception couch styles can be equipped, switched and unequipped, even after reload.
- [ ] Owned wallpaper remains owned and displays actual art; only simple paint colors use plain swatches.
- [ ] Every visible level reward has a distinct recognizable art silhouette, not an identical placeholder.
- [ ] Lounge barista, microwave, snacks, seating, greenery, reptile display, books and coffee table have preview art matching actual placement.
- [ ] No free positioning controls remain in the player-facing studios; duplicates replace a slot, never stack.
- [ ] No missing source art silently replaced with a misleading emoji: surface “Artwork needed” in audit until fixed.
- [ ] No collection choice interferes with purchased companion selection or clinical station click targets.
- [ ] No student data, coins, custom names, unlock progress or cloud backups are reset.

## Additional implementation notes

- New furniture purchases remain owned but unequipped until explicitly displayed; existing ownership is preserved.
- Choosing an equipped furniture variant in the collection or Furniture Studio hides the other owned variants of that type in that room, rather than stacking them.
- Classic reward visibility now has its own saved hidden-state array; source content and unlocks remain intact.
- Reception's mini Cat Studio window no longer bakes in stock cats; it previews up to three cats explicitly placed from the player's owned collection.
- No browser-side visual or multi-device cloud-restore regression has been completed by this audit; do not mark those tests as passed.
