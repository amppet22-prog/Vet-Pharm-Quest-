# Master Photo Reference Bank

The owner requested a game-wide, searchable educational photograph reference bank, shared by all developers. This is a reference inventory, not a separate atlas, publishing platform, or image storage system.

## Canonical location

- `media-library/catalog.json` is the shared versioned catalog on GitHub main.
- Existing image files remain at their existing repository paths. Do not move, rename, delete, or duplicate them merely to organize the catalog.
- Open Settings & Support → Owner Administration → Master Photo Reference Bank. The catalog loads when the owner opens it.
- Follow `docs/ATLAS_IMAGE_STANDARDS.md` and existing course source/credit standards. This catalog does not grant image reuse permission. Preserve original attribution and documented reuse terms.

## Catalog contract (schemaVersion 1)

The top-level object contains `schemaVersion`, `description`, and `photos` (an object keyed by stable photo ID).

New IDs use `photo:<repository-relative-image-path>` initially. After registration, retain the ID even if a separately approved path migration occurs. Before creating an ID, search all records for the existing path and any known original image identifier. Never create two records for the same file.

Each record supports:

| Key | Type / purpose |
|---|---|
| id | Stable string, matches object key |
| path | Existing repository-relative image file |
| course | String array |
| species | String array |
| bodySystem | String array |
| organ | String array |
| disease | String array |
| diseaseProcess | String array |
| morphologicDiagnosis | String array |
| etiology | String array |
| photoType | String or null; gross pathology, histology, radiograph, ultrasound, cytology, etc. |
| lecture | String array |
| exam | Number array; course-specific membership, confirm before use |
| source | String array of supplied source descriptions, not implied permission |
| tags | String array |
| verification | existing-association-unreviewed, owner-identified, source-verified, or needs-review |
| usedIn | Array of objects such as { "file": "pathology-final-published.json", "questionId": "stable-id" } |

Optional fields: title, sourceUrl, contributor, accessionNumber, reuseTerms, originalFilename, description, modality, projection, positioning, imagingPattern, stain, sampleType, magnification, distribution, chronicity, severity, normalOrAbnormal. Additional course-specific fields may be added without breaking existing keys. For cross-course records, optional courseAssociations can tie a course to its specific lectures and exams. Unknown information remains empty or null; never guess a diagnosis from a filename or invent source credits.

## Shared workflow — all developers

1. Read the latest catalog on GitHub main before adding images or developing photo questions.
2. Search it for suitable existing photos; check actual image content and diagnostic source before reuse.
3. When adding or encountering educational photos, register their existing paths and known metadata. Include Noah's Archive source and individual contributor details when supplied.
4. Record question and atlas associations in usedIn; add metadata without replacing other developers' records.
5. Check for duplicates, unique stable IDs, valid image paths, supported field types, and accurate attributions.
6. Commit with a descriptive message. Use current file SHA or rebase/merge and reconcile on conflict; never overwrite concurrent additions.
7. Register old educational images incrementally across Pathology, Diagnostic Imaging, Clinical Pathology, Surgery, Clinical Skills, One Health, Pharmacology and other courses. Exclude decorative backgrounds, avatars and furnishings.

Do not block ongoing course development to complete the entire inventory. Do not require a separate image copy per activity. Keep answers out of visible pre-answer captions and preserve the existing clinical question and image standards.

## Owner interface boundary

The owner-only interface is a searchable thumbnail reference bank, with tags, enlarged image previews, source/path and usage information. Reuse existing authenticated owner controls; do not introduce authentication or cloud-save changes for this catalog. Hiding a UI is not data security: this repository and its published catalog/photos may be publicly accessible. Do not store private information or credentials here. The editor checks game owner membership, verifies the GitHub owner before writes, and publishes metadata to the same catalog using the latest file SHA.

## Initial scope

The seed catalog registers existing pathology final question image associations. Path existence was checked, not independent diagnostic correctness. Other courses, new uploads, and existing images without registered question associations remain to be inventoried.

### Clinical Pathology registration (Claude, 2026-12-04)

- Registered all 263 local Clinical Pathology photos used by the Identify-It Lab banks (RBC, WBC, platelet, neoplasia, species, exotics, skin, urinalysis) and the Exam 1 RBC glossary set.
- Each record's `title`, `description`, `species` and `source` come from the card's own name, look text and credit; nothing was inferred from filenames.
- `lecture`/`exam` are filled only for photos whose documented source is a course lecture; textbook (Campbell & Grant; Cian & Monti) and eClinPath photos leave them empty.
- `usedIn` lists every Identify-It card id, with `"role": "backup photo"` where the photo is the local fallback for an eClinPath-linked card.
- Cytology unit (Lectures 41–45, Andersson): all 340 non-hidden photos in `cytology/img` and `cytology/q` are registered with lecture number, slide, exam 5, course-permission source and every question, lesson slide and case that uses them (merged into the 36 records already present; existing values kept). Unused photos are tagged `not yet used in an activity`; unused `q/` photos are `needs-review`.
- Excluded on purpose: the 83 cytology photos in the unit's `NOTED` set (student handwriting or cropped slide text; hidden in the game). Do not register or reuse them.
- Exam 1–4 unit figures: registered with the unit's documented source, exam number, lesson caption (`description`), practice-question answers (`title`) and every lesson figure, question and case that shows them; merged into the records indexed in #205 (existing values kept, empty fields filled). Individual caption credits (e.g. M. Schexnayder) are kept in `source`.
- All 793 non-hidden files under `clinpath-course-photos/` are registered. Those no activity uses are tagged `not yet used in an activity`; unused files in `exam1/` and `urinalysis/` have no per-file source (those folders mix lecture crops and eClinPath images) and are `needs-review` — confirm the source before reuse.


## Owner workflow and verification checklist

- [x] Browse and enlarge photos, search metadata and associations, copy IDs and paths, and filter by course, room, lecture, exam, type and review state. Counts by course and body system include an unspecified category.
- [x] Add metadata for an existing repository path or edit a record. The editor preserves unknown fields and the stable ID. Save a browser draft or publish with the existing owner vault or a GitHub owner token. The writer reads the latest main catalog, merges independent fields and stops on conflicting changes to the same field. Reopen the latest record before reconciling a conflict.
- [x] Include imaging modality, projection, positioning, anatomical region and pattern; pathology distribution, chronicity and severity; and clinical pathology sample, cell type, stain and magnification. Preserve Noah’s Archive credit, individual contributor and use restrictions when supplied.
- [x] Inventory pass: matched the existing necropsy publisher, lecture atlas photo captions, diagnostic imaging publisher, normal radiographic anatomy activities and individual cytology practice items. The original 305 records and all their associations were preserved. Clinical Pathology includes the existing Exotics Identify-It records. Caption and case associations remain subject to diagnostic review, especially when a case contains comparison images.
- [x] Local verifier checks stable IDs, JSON key uniqueness, canonical paths, file existence and metadata types. Run `python3 scripts/verify-photo-bank.py` to list existing files with identical bytes. Do not remove them automatically.
- [x] Chromium with simulated account and GitHub responses: guest denial, owner access, search, course/review filters, thumbnails, enlarged photographs, saved drafts, wrong GitHub identity, concurrent field conflict, independent contributor preservation, publish/reopen and logout. Tested 1440, 768 and 360 pixel viewports. Game build and collection/older-save checks passed locally.
- [ ] Production owner credential and cross-device confirmation. The catalog is public on Pages; management uses authenticated owner permissions.
- [ ] Incremental inventory continues for unused or undocumented images and remaining Clinical Pathology figures. One Health microscope images and Pharmacology clinical references include off-site links. Surgery and Clinical Skills include schematics and teaching models. Register a photo for these areas or Large Animal Medicine when a local file and an actual activity or source establish that relationship. Keep future Noah’s Archive accessions linked to their contributor and original description.
- [ ] Audit individual diagnostic labels, rights and cross-course reuse before assigning images to new graded activities.

Developers can search the single catalog directly, for example:
```sh
jq -r '.photos[] | select(any(.source[]?; contains("Noah"))) | [.id, .path, .contributor] | @tsv' media-library/catalog.json
```

### Second inventory and release checks

- Registered source-linked ultrasound lessons and practice, equine radiology and additional Clinical Pathology unit references. Equine imaging is searchable under Large Animal Medicine. Identify-It records carry their Clinical Pathology Lab room. Retained the incoming cytology registration from PR #204, including the author's captions, reviews and associations.
- Tested registration of a new path, rejection of an already-registered path and return to room navigation after closing the bank. The GitHub build and independent Pathology test passed for the initial interface release. The broader walkable-room and room-gallery CI steps failed on that revision and also failed on the previous main revision. Production account and reward transactions remain untested.
