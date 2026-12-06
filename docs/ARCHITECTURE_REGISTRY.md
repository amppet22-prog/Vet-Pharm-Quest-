# Architecture registry — navigation index

This is a compact index of authoritative implementations, not a second codebase or a complete inventory. Verify every entry against current main and actual entry points before editing. Update only the affected entry when responsibilities change.

| Area | Starting point / existing owner | Reuse and verification |
|---|---|---|
| Startup / script order | index.html | Trace script tags, inline initialization and actual runtime dependencies; do not blanket-defer. |
| Pathology course worklist and shared MCQs | pathology-mcq-bank-center.js | Trace coverage, Learn First, question IDs and event routing. |
| Pathology lecture renderer | necropsy-handbook.js | Trace openLecture, lesson data, figure captions and atlas hydration. |
| Pathology Final Mode | pathology-final-mode.js | Reuse existing final-mode entry points and study state; verify current question sources. |
| Educational photo inventory | media-library/catalog.json; docs/MEDIA_LIBRARY_RULES.md | Reuse canonical photo IDs and paths; preserve attribution and permission flags. |
| Shared typed answers | shared-typed-answer.js | Verify current consumers before extending. |
| Study cards / editor baseline | docs/FLASHCARD_STUDY_REQUIREMENTS.md; docs/OWNER_PUBLISHING_STANDARD.md | Locate actual active implementation for the subject; reuse existing state and IDs. |
| Cloud save and auth | player-cloud-saves.js; game-cloud-auth-bridge.js | High risk; audit dependencies and follow approval rules. |
| Room architecture | AGENTS.md; docs/ART_UI_STANDARDS.md; docs/ILLUSTRATED_ROOM_RENDERING_MIGRATION_NOTES.md | Trace current room owner and actual cascade before editing. |
| Development coordination | issue #40; open PRs; relevant course plans | Record bounded scope and latest verified checkpoint. |

## Performance and known issues — initial evidence

- PR #259 diagnostic snapshot fadf897592a41797749e1bd167e64fa6d13a0c3d: run 47628994999 reported ~5.9 s DOM interactive / ~6.0 s load end in local CI, not a production benchmark. L68 data existed but modal remained on Course Quality Worklist with zero captions. Root cause unconfirmed; investigate navigation/renderer exceptions before retrying photo timeouts.
- Prior audited snapshot 20c47f4dcb996ce63846800af18890cc54b6c0d0: index.html contained 386 external script tags, 381 without defer/async/module. Counts are historical, not current main measurements; actual transfer size and dependency graph remain unmeasured.
- User reports old page briefly appears and slow transitions. Reproduction and cause pending; do not equate this automatically with the L68 failure.

## Entry format for future additions

Area | active entry point | authoritative file/data | consumers/dependencies | loading policy | verified ref/test | known gaps. Record unknowns explicitly. Do not duplicate course content or maintain exhaustive file lists by hand.
