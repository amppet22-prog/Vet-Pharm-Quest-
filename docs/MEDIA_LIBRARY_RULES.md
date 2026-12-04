# Master Photo Reference Bank

The owner requested a game-wide, searchable educational photograph reference bank, shared by all developers. This is a reference inventory, not a separate atlas, publishing platform, or image storage system.

## Canonical location

- `media-library/catalog.json` is the shared versioned catalog on GitHub main.
- Existing image files remain at their existing repository paths. Do not move, rename, delete, or duplicate them merely to organize the catalog.
- Future owner-only in-game photo reference interface should read this catalog; it is not yet implemented.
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

The eventual owner-only interface is a searchable thumbnail reference bank, with tags, enlarged image previews, source/path and usage information. Reuse existing authenticated owner controls; do not introduce authentication or cloud-save changes for this catalog. Hiding a UI is not data security: this repository and its published catalog/photos may be publicly accessible. Do not store private information or credentials here. Owner UI and editing are not implemented by this document.

## Initial scope

The seed catalog registers existing pathology final question image associations. Path existence was checked, not independent diagnostic correctness. Other courses, new uploads, and existing images without registered question associations remain to be inventoried.

### Clinical Pathology registration (Claude, 2026-12-04)

- Registered all 263 local Clinical Pathology photos used by the Identify-It Lab banks (RBC, WBC, platelet, neoplasia, species, exotics, skin, urinalysis) and the Exam 1 RBC glossary set.
- Each record's `title`, `description`, `species` and `source` come from the card's own name, look text and credit; nothing was inferred from filenames.
- `lecture`/`exam` are filled only for photos whose documented source is a course lecture; textbook (Campbell & Grant; Cian & Monti) and eClinPath photos leave them empty.
- `usedIn` lists every Identify-It card id, with `"role": "backup photo"` where the photo is the local fallback for an eClinPath-linked card.
- Still to register: the cytology unit (`clinpath-course-photos/cytology/img`, `/q`), the Exam 2/4 unit figures, and urinalysis figures not in Identify-It.
