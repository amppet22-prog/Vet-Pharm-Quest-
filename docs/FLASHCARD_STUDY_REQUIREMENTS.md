# Vet Pharm Quest — Flashcard & Master Study Baseline Requirements

**Status:** Owner-approved design and behavior contract. Read alongside the root `AGENTS.md` before changing **any** flashcard, mixed practice, or study-question interface. Preserve educational content and existing save data. This is not a request to rewrite every module at once.

## 1. Study card readability — required
- Show one readable question at a time, with a clear distinction between prompt, choices (if applicable), answer, and rationale.
- Answers and explanations must support **paragraph breaks**, single line breaks, **bold**, and *italic* formatting. Authoring syntax: `**bold**`, `*italic*`, and blank lines between paragraphs.
- Safely escape raw text before applying limited Markdown formatting: do not render arbitrary HTML or allow scripts from owner/student text. Preserve the source's actual wording, including medically important qualifiers.
- When editing a card, provide obvious **Bold**, *Italic*, and **Paragraph** controls; use sufficiently tall multi-line text fields. The same formatting should render in ordinary review, the previous-card/history view, and explanatory feedback.
- Make question text, options, and answers comfortably readable on tablet/mobile/desktop. Do not shrink answer text to fit.
- Study photos should be **large enough to interpret**, with responsive containment and no aspect-ratio stretching; offer **Edit/Replace Image** through the existing owner editor. Preserve existing photographs and image references.

## 2. Card type and practice modes
- Support **Flashcard**, **Multiple Choice**, and **Mixed Practice**. Flashcards are not deficient questions: a mechanism can be best taught as open recall.
- A flashcard shows prompt → Flip/Show Answer → formatted answer and explanation.
- An MCQ displays all actual answer choices, correctness feedback and rationale. **Never silently fabricate distractors or pretend an MCQ has options when it does not.**
- MC-only practice must exclude cards without viable answer options; Mixed Practice must display each card using the right format.
- **Desired future editor improvement, not yet guaranteed everywhere:** explicit, owner-editable Card Type selector (Flashcard or Multiple Choice), independent of auto-detecting options. Until implemented, correctly distinguish types using actual saved options. Preserve existing question IDs and authored MCQ correct indices.
- Review Missed selects cards rated **Redo** or **Almost Got It** without altering their original study format.

## 3. Ratings and auto-advance — required
- **Redo**: save rating, advance to the next card immediately, and bring the card back soon (approximately 2 intervening questions).
- **Almost Got It**: save rating, advance immediately, and schedule a later repeat (approximately 6 intervening questions).
- **Got It**: save rating, advance immediately, retire that card for the **current deck**; it can return only if the learner explicitly resets/starts a new deck.
- Ratings must update the real queue, not only a badge or label. Clicking a rating must not require another **Next** click.
- A **Previous** button allows inspecting genuinely previously viewed cards without rescheduling, granting duplicate rewards, or resetting their ratings. Keep history distinct from the future review queue.
- A separate Next action can remain for skipping, but must not implicitly mark a question Got It.

## 4. Persistence / rewards — required
- **Resume where I left off** must restore the saved session, remaining question order, current position, choices/reveal state where available, and review repeats.
- **Continue saved progress** is the fallback when the original session is unavailable but persisted card ratings exist. Skip Got It cards, prioritize Redo and Almost, and disclose that the original shuffle position cannot be reconstructed.
- New Deck / Reset Deck must be explicit, and must **not** silently wipe ratings, starred items, XP, coins, edited content, or account/cloud state.
- Save locally where that is the module's existing persistence model. Do **not** claim cross-device cloud sync unless actually implemented and verified.
- Award XP/coins under the established first-mastery logic; prevent repeated XP exploitation via history, repeat cards, refreshes, or retries.

## 5. Owner editing and publishing
- Keep visible **Edit** on a card and **Edit & Publish Questions** in the study menu, with search and ability to add a question.
- Editing must preserve topic, question, correct answer, full explanation, formatted paragraph breaks, source, photos, and existing MC answer choices/indices.
- Provide a clear distinction between **Save Draft** (private/browser) and **Publish to Site** (owner-authorized shared GitHub update). Never claim a draft edit is globally published.
- Support replacement via safe photo URL or the existing device-upload constraints. Warn clearly for oversize uploads.
- Do not invent or rewrite medical content, drop species context, remove questions, or normalize away line breaks during format or performance changes.

## 6. Regression checklist for any flashcard change
1. Inspect the real active scripts, any CSS overrides, and current in-game question bank before patching. Check root `AGENTS.md`.
2. On a flashcard with two paragraphs, **bold** and *italic* spans: verify the editor retains those characters, save/reload round-trips them, and display renders readable paragraphs without raw markup.
3. Verify one true MCQ (options, answer key, explanation), one flashcard without choices, and mixed mode. Ensure MC-only does not show empty-choice questions as flashcards.
4. Rate one card each **Redo / Almost / Got It** and verify **automatic next** and correct review queue order. Inspect Previous/history navigation and prevent duplicate rewards.
5. Exit and reopen mid-deck; test Resume. Also test the recovery fallback for ratings with no saved session. Never clear live progress as part of a test.
6. Confirm Edit/Save Draft/Publish to Site and photo replacement remain reachable; check desktop and mobile readability.
7. Run syntax checks and relevant tests; label untested live gameplay honestly. Commit small reversible changes and update `index.html` cache query only when relevant.

## Current reference implementation and limitations
- `clinpath-master-study.js`: has the rich-text answer renderer, formatting buttons, three rating actions with auto-next, previous-card history, session persistence, and browser-level recovery of ratings. Other study modules may not yet match this contract.
- The explicit MC/flashcard type selector is a **planned** improvement, not a verified existing feature in all editors.
- These requirements are reusable design defaults **for future flashcards**, not permission to mass-migrate other modules or mutate save schemas without separate audits.

## 7. Canonical question banks and automatic mastery integration — required for all subjects
- Create or edit a question once, in its authoritative subject/section bank. Exam Mastery, Final Mastery, skill practice, and mixed practice must read that same record rather than copying it into separate files. Include a stable question ID, subject, skill/lecture, one or more exam memberships, choices or recall answer, explanation, source, and photo references.
- Every newly added or published exam question must automatically appear in its assigned exam mastery pool(s) and the subject's cumulative/final pool. Reference and acronym cards may have additional tags. Preserve memberships through edits and publishing; never default an existing question to a different exam.
- Route edits from any review view to the authoritative editor; keep local drafts private and use the established owner-authorized publisher. Changes to answer, explanation, or images must propagate to all consuming views. Preserve multiple images and lecture references.
- Use the same stable question ID and reward namespace in every view. Share mastery and missed-question status; never issue duplicate rewards for the same question across modes. Preserve legacy reward IDs and saved ratings during migration. Session queues may remain separate from shared question progress.
- Apply this contract to Clinical Pathology, Pharmacology, Pathology, Diagnostic Imaging, One Health, and future subjects. Audit and migrate existing independent banks incrementally; do not assume a documentation change itself integrates a legacy module.
- Regression check: add a photo question to a selected exam, confirm it appears in section/exam/final views, edit it from either view, confirm both reflect the edit, answer correctly in both orders and verify only one first-mastery reward, reload, and confirm progress and published content. Test draft and owner publish separately.

## 8. Universal Quick Review presentation and content QA
- Use the same reusable Quick Review presentation and study behavior across all subjects. Specialized clinical workstations retain their own layouts. Question panel pastel blue #e4eefc, answer pastel green #e1f3e8, explanation lavender #f0eafa, correct green, incorrect/Redo orange #ffe5d6, Almost yellow #fff1ca, Got It green #d9efdf, neutral navigation. Target question 22–26px bold, answer 23px bold, rationale 19px with comfortable line spacing and wrapping. Preserve accessible contrast and text labels; color is not the sole signal.
- Editor has explicit question type (multiple choice or open recall), independent optional photo inclusion, and fields appropriate to type. Include-photo toggle must preserve the underlying image reference and original proportions; do not resize/crop the asset or require pictures for text-only topics. Hide disabled photo in study display. Existing image cards default to included. Preserve image ordering and source. Support upload/replace and preview; no photo required for pharmacology or any other subject.
- A recall prompt must make sense without answer choices, including when sourced from an MCQ. Do not remove choices from a question that asks which statement/pairing/option is correct, select all, true/false, or references an absent image, unless an independently reviewed self-contained recall prompt is supplied. Preserve original MCQ and correct index; recall variants share canonical ID and reward history. Unreviewed MCQ remains MCQ in mixed mode; never invent choices. Required images cannot be disabled without revising the prompt.
- Check medical accuracy, scope, acronyms, species, host roles, plausible distractors, answer leakage and explanatory reasoning. Expand acronyms unless expansion itself gives away the answer. No revealing metadata before answering. Separate question, answer, rationale and source. Prefer meaningful clinical reasoning and avoid circular prompts or contextless statements. Do not claim full content verification without checking the course sources.
- Keep ratings and history, persistent queue, Previous/Next, Save & Exit, Resume, starred and missed review, owner editing/publishing and shared reward identity consistent across modules; no duplicate rewards for MC and recall variants. In mastery MC mode, a wrong selection cannot earn first-mastery XP merely by pressing Got It. Formal mock exams may use a fixed queue rather than spaced repetition.

## 9. Optional clinical relevance and rich-text authoring
- Every canonical question record may include an independent optional clinical relevance field (clinicalRelevance). It applies equally to MCQ and open recall, with or without photos. Keep the rationale/why field separate. Render clinical relevance after answer reveal in a distinct warm pastel amber panel (#fff3df, dark brown text); omit empty panels. Preserve this field across drafts, publishing, import/export, exam/final pools and history. Existing cards without it remain valid. Do not fabricate clinical relevance or require it for nonclinical concepts.
- Provide the same rich-text toolbar for question, choices, recall answer, explanation and clinical relevance: Bold, Italic, Underline, Highlight, Paragraph, line break, and clear formatting. Apply formatting to selected text, retain cursor/selection, and provide preview. Use safe authoring tokens **bold**, *italic*, __underline__, ==highlight== and blank lines between paragraphs; preserve existing Markdown bold/italic and multiline content. Support combined formatting with predictable nesting. Render text safely using escaped text or DOM text nodes with allowlisted formatting; never accept raw HTML or executable attributes. Use accessible dark text on pale yellow highlight. Preserve the text exactly through draft/save/publish/reload; use the same renderer in review, MC feedback, history and previews.
- Test all four type/photo combinations with and without clinical relevance; test nested bold/italic/underline/highlight, paragraph breaks, selection and editing, save/publish roundtrip and safe rendering of literal HTML. Check tablet/mobile and desktop; never hide a necessary image or reveal the answer through clinical relevance before response. This is a cross-subject requirement, not proof that legacy editors already implement it.

## 10. Universal educational presentation order — including clinical cases
- All subjects use the same recognizable order: (1) optional signalment/history and presenting complaint; (2) question or clinical task; (3) optional relevant images, examination findings and diagnostic data; (4) actual MC choices or open recall response; (5) correct answer and correctness feedback; (6) explanation/why; (7) optional clinical relevance; (8) source/reference and review/navigation controls. Answer, rationale, clinical relevance and revealing metadata stay hidden until response/reveal. Never show later-stage case information prematurely.
- Clinical cases may use progressive disclosure, multiple stages, laboratory tables, image viewers, ranked differentials and reports. Preserve their educational workflow and data; apply the same colors, typography, safe rich-text fields and feedback order to each suitable question stage. Fixed mock exams may retain their own timing/scoring and defer feedback. Do not force case-specific activities into a basic flashcard queue.
- The shared presentation/authoring and review components should be reused rather than copied into each subject. Audit each active renderer and migrate incrementally, preserving original question IDs, correct indices, source, images, edits, progress, rewards and case dependencies. Documentation is a requirement, not evidence of completed migration.

## 11. Reuse existing Cytology learning and mastery architecture
- The owner-approved Cytology lecture/skill organization is the reference for subject and exam learning navigation: lecture learning and reference material, focused practice by skill/section, relevant interactive cases, exam mastery, cumulative final mastery, missed review and owner question management. Adapt section names to subject needs rather than inventing new disconnected menus.
- Inspect and reuse the active implementations before building: clinpath-cytology-unit.js (home, skills, masterItems, masterRatings, markMastery, editQuestion) and clinpath-master-study.js (all, home, pool selection, sessions, ratings, owner editor routing). These existing interfaces connect canonical skill questions to mastery pools; extend or extract reusable components where appropriate, do not duplicate banks, reward ledgers or competing study engines. Pharmacology Quick Recall is an additional visual reference.
- A new subject/lecture/skill question should have one canonical ID and explicit lecture, skill/section and exam memberships, then appear automatically in relevant focused practice, Exam Mastery and Final Mastery. Retain subject-specific photos, notes, diagnostic tasks and case stages. Preserve existing selections, edits and progress. Verify actual shared progress/reward behavior rather than assuming adapters guarantee parity (including distinctions between Redo and Almost).
- Before creating a new study interface, inspect these reference files and sections 1–10 of this document; document why an existing component cannot be reused if a new implementation is necessary. Do not rebuild approved Cytology navigation solely to standardize visual components.

## 12. DVM-level question authoring and difficulty QA
- Default audience: veterinary medical students preparing for course exams and NAVLE-style clinical reasoning. Ground questions in the supplied lecture objectives and vetted veterinary sources; do not confuse difficulty with obscure trivia or unsupported content. Owner-approved flexible exam/final mastery target: about 15% foundation (recall), 25% understanding (mechanisms/comparisons), 40% clinical application, 20% advanced integration. Adapt to lecture objectives; foundational recall decks may use more levels 1–2. Difficulty is a pedagogical target, not a measured psychometric statistic.
- Store optional difficulty metadata (1 foundation, 2 understanding, 3 application, 4 advanced reasoning) and learning objective on the canonical record; support filtering when implementing shared review/editor. Hide revealing objective/topic/difficulty-related hints before response. Existing unclassified items remain valid; do not silently assign inaccurate tags.
- Before publishing, inspect each question in its actual presentation mode. Open recall must be self-contained and specify what is being asked, including species, disease, stage, units or host roles where relevant. Never strip MC options without reviewing a recall variant. Required photos must be present and diagnostic quality. No question should depend on missing notes, image or options.
- Avoid answer leakage: revealing headers, disease-name translations that answer the question, repeated answer wording, grammatical cues, longest-answer bias, predictable key positions, or obvious unrelated distractors. Use plausible parallel alternatives at comparable specificity and length, one defensibly best answer unless explicitly multiple-select, and preserve correct answer mapping during shuffle. Avoid unnecessary negatives, double negatives and trick wording. Do not invent distractors if source is recall only.
- Application questions use meaningful clinical context, species/signalment, relevant findings and a focused decision; advanced questions integrate discriminating findings, mechanisms, differential diagnoses, test interpretation or exceptions. Avoid gratuitously long vignettes and irrelevant details. Give species-appropriate reference intervals/units when interpreting lab values unless recall of that specific interval is the learning objective. Do not claim a nonspecific clinical sign proves a diagnosis.
- Feedback explains why the correct answer fits, why close alternatives are less appropriate when useful, key mechanisms and clinically important qualifiers. Optional clinical relevance is distinct; expand acronyms after response when expansion would reveal the answer. Use the approved color/format and rich text rules. For course-specific ranges, policy, reporting or treatment claims distinguish course conventions from current external guidance; verify against supplied source or authoritative reference and flag uncertainty.
- Quality gate before release: answerability without unintended clues; correctness and source support; appropriate level; plausible distractors; useful rationale; format and image integrity; stable canonical ID and reward/progress preservation. Review existing questions incrementally; retain approved content and flag uncertain items rather than asserting complete medical verification. Reuse Cytology learning/mastery architecture and shared components per section 11.

## 13. Owner-approved learning progression and migration boundaries
- Treat this document as the mandatory baseline for general game knowledge questions, lecture quick recall, multiple-choice drills, mixed practice, starred/missed review, Exam Mastery and Final Mastery across all subjects. Aim for an Anki/Quizlet-like study experience adapted to DVM education, not a separate implementation per lecture. Foundation questions are intentionally retained: learn names, agents, terminology and basic functions first; then understand mechanisms, apply clinically and integrate findings. The 15/25/40/20 distribution in section 12 is a flexible mastery target, not a quota, difficulty gate or reason to delete useful introductory cards.
- Offer focused foundational study and balanced mastery where practical; let students choose their level without XP/level restrictions. Preserve lecture/skill/exam selection. Questions may be short and straightforward when recall is the objective, but must still be precise, self-contained and free of inadvertent clues. General game knowledge questions should follow the same authoring quality rules even outside a mastery deck.
- Full programmed clinical cases, simulations, diagnostic workstations and fixed mock exams are explicit workflow exceptions: retain their stages, existing interactions, scoring, progressive disclosure and case-specific layouts. Apply compatible educational quality, readability and feedback conventions without forcing them into a spaced-repetition queue or changing their logic.
- Implement incrementally by reusing the approved Cytology organization, Clin Path Master Study functionality and Pharmacology visual conventions. Do not replace working sections, erase content, change room art or layout, introduce duplicate banks or reset student progress merely for conformity. Audit, adapt, test and report actual implementation status per module. No blanket retrofit during finals without dependency checks.

## 14. Mandatory pathology description and morphologic diagnosis format
- Description checklist (in order, where applicable): tissue/location → number → distribution → size → color → shape → pattern → consistency → special features. Do not invent unobservable measurements, palpation findings, or other descriptors.
- Morphologic formula (in order): Organ → process ± modifier → distribution → chronicity → severity. Use paired-organ laterality when relevant. Omit unsupported descriptors; follow course-specific exceptions for neoplasia rather than inventing severity or chronicity.
- Explicitly ask for the morphologic diagnosis when testing this skill; distinguish gross description, histologic description, morphologic diagnosis, and etiologic diagnosis. Format every morphologic answer option in the same order with comparable detail and plausible alternatives. Supply chronicity and severity in the stem if they cannot be established from the presented evidence.
- Apply across all pathology activities, including Jeopardy, mastery, lecture questions and cases. Existing questions require a source-aware audit; keep stable IDs, images and progress. Avoid the word “alone” and other giveaway distractor language. Show incorrect-option comparisons only when substantive rationale exists.

## 15. Owner-approved additions (Dec 2026)
Sections 1–14 above still apply. These items extend them and apply to every subject.

**Formats**
- Support open-recall flashcards, multiple choice, select-all and mixed practice.
- A card may switch between flashcard and MCQ only when an independently reviewed version of each exists.
- Images are optional unless they are needed to answer.

**Deck controls**
- Previous, Next, Shuffle, Start Study, Resume, Save & Exit, Reset Deck.

**Progress display**
- Total, remaining, mastered, missed and partially mastered (Almost) counts.
- Review history kept separate from the upcoming queue.

**Organizing**
- Star or unstar any card at any time.
- Filter by lecture, exam, topic, difficulty, starred, has-image and missed.
- Sort alphabetically.

**Editor (every applicable question editor)**
- Add, Edit and Delete, with confirmation before Delete or other destructive actions.
- Question-type selector: Flashcard / Multiple Choice / Select All.
- Separate fields for question, answer, rationale, clinical relevance and source.
- Individually labeled choice fields with the correct-answer selector beside each one (radio for MCQ, checkboxes for select-all).
- Photos: upload, replace, preview, include/exclude, caption, and more than one photo per card.
- Lecture, exam, subject, skill, topic and difficulty assignments.
- Rich-text tools: bold, italic, underline, highlight, paragraphs and line breaks.
- A student-view preview.
- Save Draft and Publish must look and behave differently.
- Draft / Published / All views, plus search and filters.
- Owner publishing works without the owner having to request their own approval (see `docs/OWNER_PUBLISHING_STANDARD.md`).
- Edits keep the ID, images, answer mapping, formatting, exam memberships and source. Publishing updates every location that uses that canonical record.
- Ordinary content management must never require editing raw JSON or GitHub files.

**Owner Review queue** (Clin Path: built Dec 2026 in `clinpath-owner-review.js`; open it from Start Here → Owner editing)
- An owner-only list of every ⚠ caution and every unconfirmed item.
- Open, edit (in the existing editor) and mark each one complete.
- Completed items leave the queue and lose the ⚠ for players.
- Shows a count.

Content rules are in `docs/CONTENT_STANDARDS.md`. Status: much of §15 exists in `clinpath-master-study.js`, but the unit quick checks, station bank and Identify-It banks don't have the full editor yet. Don't claim a module meets §15 until it has been verified.

## 16. Shared typed recall and self-correction (owner approved Dec 4, 2026)
- Add independently reviewed typed-answer variants throughout the game, using shared-typed-answer.js rather than separate fuzzy graders. Keep existing MC variants and canonical IDs; do not automatically remove options on unreviewed prompts.
- Explicit accepted-answer aliases, optional unordered terms, case/punctuation/spacing normalization, conservative typo and unambiguous partial-spelling acceptance. Protect medically distinct terms; use exact aliases for doses, numbers, units and easily confused abbreviations. No blanket fuzzy scoring of numeric answers.
- After an unrecognized typed response, display the student's answer and expected answer, and offer “I got it right — just a typo” in self-study. Record the override, preserve the original response, restore mastery/points and use existing one-time reward ledger. Never award twice or silently change fixed exam scores.
- Owner editors expose accepted aliases, recall prompt, ordering preference and question format. Support select-all separately. Roll out renderer by renderer; test grading, reload, reward and editing before claiming coverage. Initial implementation is Final Jeopardy, not yet all game sections.
