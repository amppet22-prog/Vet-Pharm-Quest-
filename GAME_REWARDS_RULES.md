# Vet Pharm Quest — Universal EXP, Coins, Levels, and Rewards Rule

**Standing project requirement (requested by game owner, 2026-11-20).**

Every eligible learning or practice activity **must participate in one shared game progression system**. No separate per-mode XP wallets, disconnected coin counters, or silent rewards.

## Required for every new activity
- Use the main game's persistent shared EXP/XP balance, coin balance, and level calculation, rather than independently tracking a separate wallet.
- Eligible sources include clinical multiple-choice practice, general quizzes, lecture flashcard recall, Mastery, professor-style questions, clinical patient cases, Pharmacy/Mechanism Lab activities, and educational Arcade minigames.
- Define meaningful and transparent reward conditions. Correct answers and earned learning milestones should advance EXP; coins should accrue under the shared rules.
- **Avoid farming:** award first-mastery points only once per uniquely identified question or milestone, using persistent, collision-free ledger keys. Replays remain available for study without repeat first-mastery payouts.
- After any award: persist user state, update all relevant HUD displays, and show an in-activity confirmation (+EXP, +coins when earned, and any level-up).
- **Preserve all existing wallet, unlock, progress, avatar, and decoration data.** Never overwrite existing values, recalculate historic awards, or reset users as part of migration.
- All activity owners should call the shared reward service, not merely change a local progress indicator.
- In quizzes with wrong attempts, wrong answers earn no first-correct reward; answer explanations remain available.
- Test reward earning, persistence after refresh, repeat-answer no-farming, HUD changes, and threshold-based coin/level transitions before calling any integration live-verified.
- Clinical MCQ and Mastery question bank rewards are wired to main game's `masterQuestion('study', id, correct)` in `index.html` as of 2026-11-20. Regular Study Desk already used the same first-correct ledger. **Other activities still require integration audit**—this policy is not a claim they are all connected yet.

## Existing reward policy (as of 2026-11-20)
- First correct mastery of a uniquely identified study question: **10 EXP**.
- Each cumulative **100 study EXP** earned under this program yields **10 coins**.
- The game currently calculates a level from total EXP. The practical meaning of levels is **not designed/finalized yet**.

## Level progression: clinic-only decoration unlocks (owner decision, 2026-11-20)
- **No avatar-cosmetic rewards.** The game no longer uses customizable avatars as a progression reward.
- Levels unlock **optional, cosmetic clinic-room accessories** for Reception, Treatment Ward, Reception Cat Corner and Dog Kennel / yard rooms.
- Unlocks are a two-stage mechanism: reach the required level, then spend earned coins to purchase the item. Once purchased, it stays owned across refresh and save exports.
- No clinical study material, questions, rooms, learning modes, or reference materials may be locked behind level or cosmetic purchases.
- The first seven level-exclusive items are defined in `index.html`, at levels 3, 5, 7, 10, 12, 15 and 20. They use room-scoped decor so an item appears only in its intended location.
- **Phase 1 presentation** uses lightweight decoration icons. Upgrading them to custom illustrated furniture and coordinated placement in the scene's actual art layer remains future visual polish.
- Preserve historic XP, coins, levels, and existing purchases. Expand the room-specific catalogue later with user-approved designs. Avoid making avatars a reward category in future level plans.

## Themed clinic collections (2026-11-20)
- Added five collectable clinic themes: **Cozy Café**, **Enchanted Woodland**, **Cozy Winter**, **Space Clinic**, and **Rainbow & Joy**.
- The themed reward collection includes 15 room-specific decorative items and 5 atmosphere palettes. Purchases require coins and the indicated level, are stored in the existing `state.upgrades`, and never gate learning.
- Shop groups rewards under **Themed Sets** with named collections. Room accents are intentionally scoped to Reception, Treatment Ward, Cat Corner, or Dog Kennel; themes adjust the general clinic palette.
- This is the first functional decoration layer with small themed accents; replacing them with illustrated furniture, rearrangeable placement, coordinated room layouts, and richer cat/dog enrichment art should be developed iteratively without destabilizing existing rooms.
- Continue focusing progression on customizable clinic environments, **not avatar customization**.

## Illustrated, placeable clinic furniture — first functional version (2026-11-20)
- User approved moving beyond emoji decorations to meaningful, room-specific furniture and thematic collections, without reverting to customizable-avatar rewards.
- Added **12 level-gated, coin-purchased illustrated CSS furniture pieces** across Reception, Treatment Ward, Cat Corner, and Dog Kennel. These include a reception sofa, coffee table, pamphlet shelf, lamp, treatment cart, plant, cabinet, cat tower, cat bed, dog bed, enrichment toy chest, and a special cosmic cat pod.
- New **Furniture Studio** on the clinic dashboard lets players preview each room's furniture list, purchase when unlocked, **move existing furnishings in 5% steps**, hide/show items, and reset positions. The positions and visibility choices persist in the existing clinic state.
- The existing shop has a **Furniture** category; purchases use the original `buyUpgrade` coin and level checks, without replacing historical coins, EXP, or purchases.
- CSS illustrations are a first pass rather than fully composited, perspective-matched background assets. Test visual overlap and positions in the deployed game, then enhance illustrations and per-room art while preserving the saved furniture IDs and positions.
- The combined uploaded **Lectures 18–20** MCQ set has 100 questions in `pharm-exam2-behavior-neurology-lectures18-20-user-mcq.js`. Per-question lecture numbers were absent, so the 100-card shared set is reachable from Lecture 18, 19, and 20 practice routes without arbitrarily assigning it to one lecture.

## Reception Level Rewards & expanded themed clinic furniture (2026-11-20)
- The **Reception room must visibly display a Level Rewards kiosk**, with a separate prominent dashboard button. Owners should never have to discover exclusive items in an unmarked general shop. The kiosk opens a collection browser with clear Level X requirements, coin costs, owned/locked states, and room placement links.
- Added 17 level-exclusive collectable furniture themes: Mushroom Cottage, Fairy Garden, Royal Palace, Pink Paradise, Dracula's Castle, Comic Heroes, Snow Day, Stars & Stripes, Cowboy Ranch, Barnyard Buddies, Reptile Rescue, Jurassic Vet, Cow Cottage, Horse Stable, Piggy Picnic, Hedgehog Hollow, and Pride Celebration.
- The new `level-themed-furniture.js` contains **88 exclusive themed furnishings** with stable IDs and **30 optional flags**. Preserve their IDs because ownership and placement are stored by ID. These are additive to the existing room furnishings and previous seven level rewards.
- Flags include multiple Pride flags and national flags. **All flags are available for free at Level 1**; identity and representation are never something players must grind levels or pay for. Claim multiple flags, choose one displayed in Reception, and put it away. New flags can be added without affecting owned ones.
- Previously sold pieces such as the cat tree, aquarium, plushies, selected posters, and select clinic atmosphere themes now have level unlock requirements. Existing purchases are **grandfathered** and never revoked.
- All level items have a visible `levelRequired`, and some original decor can be found under **Classic Level Rewards**. The existing Furniture Studio supports move, hide, show, and reset for illustrated room items.
- **Visual quality note:** furniture is currently CSS-drawn and theme-tinted with decorative emblems. These are functional first-pass assets, not fully painted or perspective-matched room backgrounds. Future work should refine art, check room overlap, and integrate furniture into Reception, Cat Corner, Dog Kennel and Treatment Ward without changing existing inventories or saved positions.
- Do not reintroduce avatar appearance rewards; the progression fantasy is to build a personalized, welcoming veterinary clinic.

## First-time Avatar & Companion selection — standing rule (2026-12-01)
- The approved placeholder artwork is **`Pick Your Avatar and Companion.png`** at repository root. It contains two separate silhouettes side by side. Use this asset for the first-time "Pick Your Avatar!" and "Pick Your Companion!" prompts; crop visually into two independent slots instead of treating the pair as one inseparable state.
- An unchosen avatar shows **Pick Your Avatar!** where the player sprite normally appears; an unchosen companion shows **Pick Your Companion!** where the companion sprite normally appears. Each opens the existing character/companion selector.
- Selection flags `state.vpqAvatarChosen` and `state.vpqCompanionChosen` are separate booleans. Initial default styling, the old starter dog, and automatic internal `vpqCompanionId` migration are **NOT** player choices.
- Companion selection is OPTIONAL. A player without one can still navigate, study, complete quizzes/cases, receive XP/coins, and save normally. Never force a companion or replace an unchosen pet with Mera/Buddy on the UI.
- Only replace the individual placeholder after explicit selection, independently. Do not force both selections together. If the player intentionally saves the entire combined veterinarian-and-companion form without entering through a single placeholder, treat it as an explicit selection of both.
- Existing player records pre-dating these flags are grandfathered as already selected, avoiding unexpected replacements and preserving their customized art and cloud save. Do not reset names, companion IDs, owned pets, inventory, avatar, XP or room progress.
- The placeholder is VISUAL and INTERACTIVE only; do not bake it into any room background and do not apply it to staff characters. Preserve movement, sprite sizes/depth, fixed room art, hotspot interaction, and avatar scaling across rooms.
- Test a fresh account, avatar-only, companion-only, neither selected, and an existing saved account separately; check reload, navigation, cloud-save restoration, keyboard selection, and companion picker behavior before claiming live verification.
