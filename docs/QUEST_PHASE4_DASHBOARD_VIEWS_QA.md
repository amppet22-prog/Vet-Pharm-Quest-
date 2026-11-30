# Phase 4 — Course, Exam, Lecture & Room Challenge Views (draft)
Date: 2026-11-30 · PR #164 · **NOT MERGED / NO NEW PAYOUTS**

## Scope and source evidence
- `quest-phase4-views.js` is a separately loaded, additive Clinic Dashboard card with tabs: Overview, Courses & Exams, Room Boards.
- Only two Phase 2 pilot sets are shown, after they match the source-verified registry membership exactly. It does NOT infer progress for unregistered content from XP, visits, old completed-case counts, or local flashcard states.
- Clinical Pathology Exam 3 Lecture 24: Creamsicle, Reginald, Scout. Source: `clinpath-interactive-cases.js`.
- Pathology Exam 7 Lectures 68 and 69: n68-brainstem, n68-feedlot, n69-white-matter. Source: `necropsy-differential-cases.js`.
- Lecture-level rows display attempts, best score, and decision mastery; completed full pilot set counts are not falsely represented as overall exam/course mastery.
- Every room without verified **required** quest-set mapping explicitly says its full-room mastery is pending; Bronze/Silver/Gold/Platinum tiers remain unavailable.
- The two existing activity entry routes are surfaced from the course panels: Clinical Pathology guided course (where interactive cases live) and Pathology patient cases. The current navigation depth is not hidden: the guided course route is not claimed to deep-link directly to Scout.
- `quest-mastery-foundation.js` adds a read-only `VPQ_QUESTS.details()` interface, scoped to already registered stable activity IDs, with no new write/reward hooks.
- The new card renders on initial boot and updates when the existing mastery HUD renderer runs, preserving its own selected tab.
- Tabs use semantic tablist/tab/tabpanel roles and Left/Right/Home/End keyboard handling; no educational access gates.
- Format reference for eventual educational UI scaffolding remains Cytology Exam 5: Learn → Practice by Skill → Cases. No Cytology lessons, photo assets, or academic question banks were modified.

## Executed tests (isolated JavaScript harness)
- All four relevant source JS modules parsed under V8.
- Source modules + foundation + Phase 4 view registered exactly 2 sets of 3 source-backed activities each.
- Test Scout completion appeared in read-only Phase 4 data and triggered the dashboard refresh.
- Overview/Courses/Rooms tab markup and grounded routing hooks present.
- Original wallet (130 XP, 37 coins), existing purchase list, and one persistence call from the genuine recordActivity event were preserved.
- Phase 4 itself performed no save or reward transaction.
- index.html includes the new file **after** the foundation.
- Keyboard code and dynamic tab rendering were inspected statically, but not browser-operated.
- **No browser screenshot, deployed navigation, cloud restore or multi-device tests have been performed.** PR remains draft.

## Outstanding integration / release safeguards
1. Audit other lecture/exam activities before expanding displayed progress. Cytology's own local scores and Referral DDx data are not imported or claimed as validated mastery.
2. Full browser testing: mobile layout, screen reader tab semantics, actual link actions, handling empty sets, and existing lab navigation.
3. Cloud and multi-device conflict tests remain blockers for Phase 3 actual coin payouts; `payoutsEnabled:false` remains unchanged.
4. Owner approval before merging. Existing educational material, room art, purchased decorations, student accounts and live `main` were not intentionally changed.

## Next
Phase 5 can prepare **cosmetic-only** mastery unlock placeholders in the existing inventory, but MUST NOT create items, award bonuses, or turn on pay gates until owners approve assets, costs, milestone policy and the cloud-save contract. Keep fixed furniture slots and content/photo division of labor.
