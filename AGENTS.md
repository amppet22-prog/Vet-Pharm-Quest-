# Vet Pharm Quest — Coding Agent Rules

These instructions apply across the repository. Read them **before** changing code, art assets, scene layouts, gameplay, or save data. The default branch is the source of truth. For redesign history and specific pitfalls also read [Illustrated Room Rendering — Migration and Debugging Notes](docs/ILLUSTRATED_ROOM_RENDERING_MIGRATION_NOTES.md).

## Purpose (overarching rule)

Vet Pharm Quest is a free, student-centered veterinary study game. It supplements coursework, builds clinical reasoning, and prepares students for course exams and the NAVLE. **Educational accuracy, accessibility, consistent study features, clinical relevance and preserving student progress come before decorative changes, unnecessary rebuilding or gamification.**

### Standards index — read the files that match your task

| Task | Read |
|---|---|
| Any lesson, question, quick check or explanation | `docs/CONTENT_STANDARDS.md` (sources: lectures first, ⚠ only when sources disagree; distractors; difficulty; exam scope) |
| Flashcards, Master Study, question editors | `docs/FLASHCARD_STUDY_REQUIREMENTS.md` (§1–15) and `docs/OWNER_PUBLISHING_STANDARD.md` |
| Patient or differential-diagnosis cases | `docs/CLINICAL_CASE_STANDARDS.md` |
| Shared educational photo reference inventory (all courses) | `docs/MEDIA_LIBRARY_RULES.md` and `media-library/catalog.json` |
| Photos, atlases, image credits and permissions | `docs/ATLAS_IMAGE_STANDARDS.md` and `docs/CLINPATH_TEXTBOOK_IMAGE_CREDITS.md` |
| Rooms, art, avatars, customization, UI | this file, `docs/ART_UI_STANDARDS.md` and the room docs it lists |
| Arcade and battles | `docs/ARCADE_STANDARDS.md` |
| Workflow, verification and merging | `docs/DEV_QA_STANDARDS.md` |

**Mandatory continuity gate (including new chats and scheduled runs):** Follow [Development, QA & Deployment Standards §5](docs/DEV_QA_STANDARDS.md#5-cross-session-continuity-and-efficiency-mandatory-all-contributors), consult the relevant [architecture registry](docs/ARCHITECTURE_REGISTRY.md) entries and resume using the [handoff template](docs/DEVELOPMENT_HANDOFF.md). Review current main and relevant active work before editing; reuse before creating, trace before patching, measure before optimizing, verify before publishing. Keep reviews scoped and record evidence in the existing PR or coordination issue #40.

Each standards file says what is required. Its "Known gaps" list says what the game doesn't meet yet. A documented rule is not proof that a feature is implemented.

## Mission and non-negotiables

Vet Pharm Quest is a veterinary learning game with illustrated hospital/barn rooms, activities, clickable stations, movement, pet companions, fixed-place customization, progression, and cloud saves. Changes should make the game more coherent **without** sacrificing existing functionality or the owner's ability to customize it.

- Preserve working activities, educational content, buttons and action IDs, clickable destinations, E-key interactions, room navigation, rewards/coins/XP, purchases/unlocks, accounts, Supabase/cloud saves, and existing player progress. Do not silently change or gate learning content.
- Stay inside the requested scope. A change to Exam Room avatar scale must never resize other rooms. Never reintroduce the removed Learning Journey bar or debug/test controls.
- Source first: inspect the existing repository code, uploaded approved assets/ZIPs, and project notes **before** regenerating artwork, copying a feature, or searching externally. Avoid needless duplicate files and repeated work.
- Do not claim a visual fix is confirmed just because code committed or passed syntax checks. Clearly differentiate source checks, mocked DOM checks, and actual in-game verification.

## Required workflow for every edit

1. **Inventory:** Find the active renderer/entry point, CSS owner, DOM elements, data/action handlers, scripts loaded by `index.html`, cache keys, any old fallbacks, and current assets. Read code actually in use, not only similarly named files.
2. **Trace the layout cascade:** Check all files setting positions, sizes, z-index, opacity, transforms, display, and `!important`. Find the root cause before editing. If a legacy layout overrides a new design, remove the obsolete declaration rather than stacking more overrides.
3. **Plan the smallest change:** State affected room(s), files, risks and behaviors to preserve. Avoid mixing unrelated fixes or quietly broadening scope.
4. **Implement with a single owner:** One clear source owns each room's hotspot geometry and visual styles. Reuse existing action IDs and data bindings. Prefer deleting superseded presentation rules to creating another `*-v8.js` patch, unless a separate module is actually justified.
5. **Keep edits reversible:** For nontrivial changes, work on a branch and review the diff. No mass deletion of old files until their usage and fallback dependencies are proven. Do not modify approved images or unrelated assets without being asked.
6. **Verify:** At minimum parse changed JS, verify constructed stylesheet strings (runtime/mock check where needed), check scripts/asset paths and action IDs, and run relevant existing tests. Use `node scripts/verify-illustrated-room-layout.cjs` for illustrated hospital room work. When available, check rendered desktop + narrow screens, click actions, E-key access, movement/occlusion, navigation, and saves. Report untested items honestly.
7. **Record:** Note the root cause and authoritative file(s) when a layout architecture issue is solved; add a regression check where valuable. Refresh script query versions if files are cached.

## Illustrated room architecture

- New approved illustrated backgrounds replace the original side-view UI. They use transparent, absolutely positioned equipment-aligned hotspots. **Never force them back into footer flex rows.**
- Preserve each background's native aspect ratio and a stable coordinate mapping from image to hit targets. For images and furniture masks, do not mix incompatible scales.
- Keep distinct layers for background, behind-furniture avatar/companion, foreground occluders, station hotspots, and separate information `?` markers. Character occlusion should depend on the character's actual foot position/depth; do not slice through an avatar standing in front of a table.
- Use restrained white or transparent interaction outlines and compact help markers. Avoid large labels, yellow glow overlays, floating station captions, or UI text baked into room backgrounds.
- Keep accessible button titles/aria labels, keyboard focus and E-key routes even if visible hotspot labels are hidden.
- Surgery's former five blank bottom buttons were caused by old `game-experience-polish.css` `!important` flex/relative rules, *not* missing actions. The confirmed fix retained `specialist-clinic-wings.js` actions and restored absolute hotspots. Do not restore that layout.
- Useful files: `game-experience-polish.css`, `specialist-clinic-wings.js`, `walkable-clinic-rooms-treatment-v7.js`, `clinical-room-art-proportions.js`, `approved-surgery-treatment-room-layers.js`, `necropsy-room-layers.js`, `index.html`. Verify their current responsibilities each time; names may outlive their original purpose.

## Owner editability and customization

**A new visual feature is not finished if the owner cannot manage its intended customization within the game.**

- Separate permanent room backgrounds from optional decorations and editable furniture. Provide individual transparent overlay assets for customizable objects; never flatten purchased/swappable objects into the base background.
- Use fixed placement slots for companions and decor unless an explicitly different system is requested. Keep anchor coordinates, relative scales, overlap/occlusion rules and permitted room/species constraints in one discoverable data definition.
- Every user-editable feature must define: what can change, available options, unlock/level rules if appropriate, a clear in-game control, preview/selection behavior, save/load path, and a reversible/reset path when relevant.
- New options should reuse existing inventory, unlock, room customization, companion naming/placement and save conventions rather than inventing parallel state stores or controls.
- Existing selections and purchases must survive additions or migration. Treat save schema changes as high-risk: provide backward compatibility and test reload on another device/browser if possible.
- Verify swap assets fit approved art without cutting off objects, breaking perspective, covering avatar/stations, or changing the room's aspect ratio. Keep room UI readable on mobile and desktop.
- When customization is proposed but not implemented, say so; do not present static scenery as editable.

## Mandatory game-wide Master Photo Reference Bank

Before developing any educational photograph-based lesson, question, case, atlas, flashcard, practice exercise or visual comparison in any room, consult the shared [Master Photo Reference Bank](media-library/catalog.json) and [Photo Library Rules](docs/MEDIA_LIBRARY_RULES.md). This applies to every developer (including Claude and ChatGPT), all current courses and all future rooms.

- GitHub main is the persistent shared reference and source of truth for image inventory, metadata, source credits and activity associations. Retrieve current records rather than relying on an old chat, cached inventory or remembered image count.
- Search existing records by species, body system, organ, disease, disease process, photo type, course and lecture/exam as relevant before sourcing more images. Inspect the actual photo and supporting source before assigning it; catalog registration alone does not establish diagnostic correctness or reuse permission.
- Reuse the canonical path and stable photo ID across compatible activities. Register new and newly encountered existing educational photographs, enrich supported metadata and record new activity associations in the shared catalog. Preserve attribution, unknown fields and review flags.
- Preserve concurrent contributions; reconcile conflicts using current file SHA or rebase rather than replacing the catalog with stale data. Do not duplicate, move or delete existing photos solely for organization.
- The owner reference UI is documented at Settings & Support → Owner Administration → Master Photo Reference Bank. Preserve existing owner authorization; the public repository is not a confidential storage location. No decorative assets or private information belong in this educational photo inventory.
- Continue unrelated development without blocking on incomplete catalog metadata. Flag uncertain photos, and do not claim every registered image is independently verified.

## Flashcard / question-bank baseline

Before creating or modifying any flashcard, multiple-choice practice deck, Master Study review queue, or study-card editor, read **[Flashcard & Master Study Baseline Requirements](docs/FLASHCARD_STUDY_REQUIREMENTS.md)**. It documents the owner's approved answer formatting (paragraph breaks, bold/italics), readable images, mixed-vs-MCQ handling, automatic rating-and-next behavior, Previous navigation, session recovery, rewards and owner edit/publish workflow. Apply this as the default for **new** study modules; audit existing module dependencies before retrofitting them. Keep current saves and content intact. **Section questions must automatically feed their exam and final mastery pools from one canonical record, with shared progress and reward identity.** See section 7 of the baseline; apply to all subjects and future modules.

**Mandatory study baseline (all subjects):** Apply sections 1–13 of the study requirements to general game knowledge, quick review, flashcards, MCQs, mixed practice and exam/final mastery. Reuse existing Cytology navigation and Clin Path mastery functionality rather than rebuilding. Preserve foundational recall alongside progressively harder clinical application and reasoning. Programmed clinical cases, simulations and fixed mocks retain their distinct workflows; apply compatible feedback and content-quality rules without forcing them into a mastery queue. Audit and migrate existing modules incrementally; never claim documentation alone implements features.

## Art and content constraints

- Follow owner-approved pastel, readable, chibi/cartoon style. Base room artwork should contain no embedded avatar or debug markers. Transparent PNG overlays: one isolated complete subject/object, consistent scale, no unnecessary grids/collages. Check approved crops and dimensions before uploading.
- Educational questions should retain NAVLE-style plausible distractors and rationales, correct answer feedback (green correct, orange incorrect), existing curriculum selectors, and clinically accurate species context.
- Never delete lecture materials, reference images, exercises, case workflows, or species-specific content while changing a room's presentation.

## Boundaries

Do **not** touch Supabase configuration, authentication, save structure, reward economics, or shared global movement during a visual fix without a specific need and an explicit dependency audit. Do not simplify a room by disabling its click zones. Keep legacy fallback code until you have demonstrated it is truly unused.

When in doubt, **audit first, change less, preserve editability, test what players actually experience, and document the verified result**.

## Mandatory practice-card answer editor standard

- Every new or revised multiple-choice practice-card editor, across all subjects and mastery modes, must display each answer choice in its own individually labeled editable field (A, B, C, D, and additional options when supported). Never use a shared newline-delimited answer textarea.
- Select the correct answer directly beside its option (radio for single-answer MCQ; checkboxes for select-all). Preserve choice order and stable card IDs; validate that selected choices are nonempty and remap answer indices correctly if blank slots are removed. Existing question-bank array formats and answer shuffling remain unchanged.
- Apply this rule to both Add and Edit flows, preserve existing options on load, and check draft save and publishing with the new fields. Do not claim other editors have been migrated until verified.
