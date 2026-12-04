# Educational Content Standards — sources, lessons, questions, difficulty, exam scope

**Status:** Owner-approved (Dec 2026). Applies to every subject (Clinical Pathology, Pathology, Pharmacology, Diagnostic Imaging, One Health, future subjects) and to every AI or person adding content. Read with the root `AGENTS.md` and `docs/FLASHCARD_STUDY_REQUIREMENTS.md`.

This file sets the standard. It does not mean every existing module already meets it. See "Known gaps" at the end.

## 1. Sources (most important)
- **Lectures come first:** the owner's lecture slides, transcripts, handouts, objectives, review guides and practice questions. Textbooks (e.g. Campbell & Grant, Stockham & Scott, Harvey, Thrall) and eClinPath are valid sources too. Label every fact with where it came from.
- **When sources disagree,** give the course-expected answer from the lecture. Add a ⚠ note showing the other source's version, or current clinical guidance if it differs. Use ⚠ only for real disagreements.
- **When to change an existing question:**
  - it is wrong by every source, or
  - it is ambiguous, or
  - it silently contradicts the professor, or
  - it has a documented quality problem (answer giveaway, weak or also-correct distractor, missing rationale, unexpanded acronym).
  Don't rewrite wording just for style.
- **Never invent** facts, reference intervals, figure numbers, quotes or permissions. If a claim can't be confirmed in a source, leave it out or flag it for owner review.
- **Separate what the professor said from added material.** Tag lines **SLIDE**, **ADDED** or **TEXTBOOK**.
- **Graded material:** never reproduce graded-quiz or exam images or questions.
- **Numbers:** numeric values and reference intervals follow `docs/NUMERIC_VALUES_REFERENCE_INTERVAL_STANDARD.md`.

## 2. Lesson structure (per lecture)
- **Order:** learn normal → understand the mechanism → recognize abnormal (real image) → interpret a patient → practice.
- **Layout:** short, organized sections with tables where they help. Lots of detail is fine; walls of text are not (owner has ADHD).
- **Practice order:** each lesson ends with 3–5 quick checks, then practice-by-skill, then cases.
- **Coverage:** teach exceptions, species differences, and comparisons between look-alike diseases, drugs, pathogens, lesions and lab patterns.
- **Extra material:** material beyond the exam stays available (atlas, supplementary sections). Never delete useful material because it isn't tested.

## 3. Multiple-choice and select-all questions
- **Patient stems when they fit:** use NAVLE-style stems with signalment, patient values and reference intervals when the question is about interpretation. Short recall and mechanism questions are also valid; not every question needs a patient.
- **One best answer.** Use select-all-that-apply when listing choices would give the answer away.
- **Distractors:**
  - Plausible and parallel to the answer: similar length, specificity and grammar.
  - The answer must not be the obviously longest or most detailed option.
  - No giveaway "always / never / proves / only" wording.
  - No throwaway options ("Normal", "Lab error") unless they are real considerations.
  - No distractor may also be correct. Check carefully, e.g. factor XII deficiency is also correct for a long aPTT with no bleeding.
- **Answer text:**
  - Keep the answer short and put the reasoning in the rationale.
  - An explanatory tail is written "Answer — tail". The game hides the tail until the player answers, so both sides of the " — " must make sense on their own.
  - The part before the " — " must not be identical across two options.
- **Rationale:** every question gets one. Explain why the answer is right and "Why not X" for close alternatives. Explanations should teach the mechanism, especially for students who answered wrong.
- **Acronyms:** expand them unless the expansion reveals the answer. Example: show "Myelodysplastic syndrome (MDS)", not "MDS".
- **No leakage:** no answer clues in headings, captions, filenames, image labels, source titles or topic names before the player answers.
- **Flashcards:** never strip an MCQ's choices to make a flashcard unless the question stands on its own.

## 4. Difficulty
- **Levels:**
  - Level 1: foundation (terms, normal findings)
  - Level 2: understanding (mechanisms, comparisons)
  - Level 3: application (patient findings, interpretation, decisions)
  - Level 4: advanced reasoning (differentials, exceptions, integrated cases)
- **Mastery and final pools:** the approximate target is 15 / 25 / 40 / 20 % (Levels 1–4). This is a flexible target, not a quota.
- **Easy questions stay.** Never remove foundation questions because they are easy.
- **Make it hard with reasoning,** not obscure trivia, misleading wording or convoluted sentences. Ask *why* one test, treatment or differential beats another.

## 5. One canonical record, exam scope
- **One record per question:** every question has one stable ID. Before publishing, assign its lecture, skill and exam memberships. The same record then feeds focused practice, Exam Mastery and Final Mastery. Never duplicate a question under a new ID, and never award mastery rewards twice for it.
- **Final membership is by scope.** A question enters the final pool only if its lecture is in the confirmed final scope. Don't assume all lectures are on the final; use review guides, objectives and review recordings.
- **Keep three kinds of material distinct:** current-exam material, cumulative-final material, and supplementary (extra-source) material. Extra-source questions don't enter lecture-only exam pools automatically.
- **No locked learning:** educational content is never locked behind levels, coins or achievements.

## 6. Before writing / after writing
- **Before writing,** state which lecture pages, slides or textbook figures you are using.
- **After writing,** list anything you couldn't confirm. Mark it with ⚠ so it shows up in the Owner Review queue, instead of guessing.

## Known gaps (Dec 2026, not yet meeting this standard)
- **Case titles:** some case titles reveal the diagnosis (see `docs/CLINICAL_CASE_STANDARDS.md`).
- **Difficulty tags:** difficulty level is not yet tagged on most records.
- **Owner Review queue:** built for Clin Path (`clinpath-owner-review.js`). It doesn't yet pick up ⚠ badges written inside lesson body text (only cases, quick checks, practice items and Master Study cards). Other subjects don't have one yet.
