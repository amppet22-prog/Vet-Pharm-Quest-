# Clinical Case & Differential Diagnosis Standards

**Status:** Owner-approved (Dec 2026). Differential-diagnosis cases are a core feature of Vet Pharm Quest. They stay separate from flashcard practice: keep each case's own layout, stages and scoring, and never force a case into a flashcard format. Content rules in `docs/CONTENT_STANDARDS.md` also apply to cases.

## 1. Case flow
1. **Patient presentation:** signalment, history, presenting complaint.
2. **Physical examination:** the relevant findings.
3. **Ancillary testing:** lab values, images, diagnostic findings.
4. **Problem identification:** recognize and characterize the abnormalities.
5. **Mechanism:** why each abnormality is happening.
6. **Differential diagnoses:** select every plausible one (select-all), then prioritize.
7. **Next diagnostic step:** choose the test and interpret it.
8. **Final assessment:** diagnosis, reasoning and teaching discussion.

Reveal information progressively when that fits the case. Don't show the diagnosis before the step that asks for it.

## 2. Layout
- **Referral-patient layout:**
  - collapsible **History & PE**
  - **Ancillary testing** tables with Test / Patient / Reference columns
  - abnormal values in **bold** with ↑/↓ (shared renderer: `clinpath-case-chart.js`)
- **Patient findings** are shown prominently: one finding per line, values bold, key abnormal terms highlighted.
- **Case steps** show the reasoning prompt before the choices. Feedback explains why each differential is included, prioritized or ruled out.

## 3. Content
- **Real cases first:** use real lecture case values when the lecture has them. Label invented teaching cases **Simulated**, and label cases from other sources as **extra-source**.
- **Realistic findings:** use realistic combinations, including findings that separate the competing diagnoses.
- **No single-finding proof:** never treat one nonspecific finding as proof of a disease.
- **Images:** include gross pathology, histopathology, cytology, imaging and test photos when available, following `docs/ATLAS_IMAGE_STANDARDS.md`.
- **Species:** include species-specific points wherever they change the interpretation.

## 4. Titles
- **Neutral titles:** case titles must not reveal the diagnosis. Use signalment, presenting complaint or a neutral case number. For example, "7-year-old Doberman, prolonged bleeding after surgery", not "suspected consumption of clotting components".

## 5. Progress and navigation
- **Starting a case:** offer Start, Start Shuffled (where a case set allows it) and Continue.
- **Saving:** save case progress when the student leaves, and show reviewed / in-progress / not-started status.
- **Leaving a case** returns to the Case Center. Retired lists stay in code as fallbacks but are not linked.

## Known gaps (Dec 2026)
- **Diagnostic titles:** several older case titles still reveal the diagnosis (e.g. "Deep bleeding · intrinsic pathway pattern", "Original L34 · TgAA and falsely normal T4").
- **Start and status options:** "Start Shuffled" and reviewed / in-progress status are not yet on every case set.
- **Referral cases:** the referral simulated cases are planned for expansion.
