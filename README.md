# MH Act & SDoMH Trainer

An offline-first educational web app for Philippine psychiatry residents covering Republic Act No. 11036 (Mental Health Act of 2018), rights-based clinical practice, and the social determinants of mental health (WHO & Calouste Gulbenkian Foundation, 2014).

## Included modules
- Full Act browser, linked section references, glossary and Act reference map.
- Confidentiality, consent, Section 13 safeguards, rights and complaints, facility audit, capacity and documentation tools.
- Quiz, RA 11036 and SDoMH flashcards, branching legal-practice cases, an 8-case Philippine SDoMH case library, 12 fictional Mental Health Act OSCE stations plus 7 integrated SDoMH OSCE stations with countdown timers, self-rating rubrics and viva prompts, community worksheet, social-risk screen and interventions library.
- SDoMH Intervention-Matching Tool with determinant-specific fictional scenarios, multilevel response options, formative feedback, scored practice and locally saved progress.
- Global search across legal sections, glossary, flashcards, quizzes, cases, interventions, determinants, the SDoMH Case Library, intervention matching and OSCE stations.
- Browser back/forward navigation, responsive keyboard-accessible mobile drawer, reduced-motion support and system-aware dark mode.
- Progress export/import as a JSON backup. Progress is stored locally in this browser; export a backup before clearing browser data or changing devices.
- Service-worker offline fallback with network-first updates for HTML, JavaScript and CSS.
- **How to Use** (menu > How to Use): short guides to each part of the app, with a guided tour on the real screens. The words and steps are in `data/howto.js`; `js/tour.js` is the shared engine and is the same file in every app.

## Philippine SDoMH Case Library (Release 2)
The case library contains eight fictional teaching cases: urban housing insecurity; rural service access; OFW family separation; informal employment and medication affordability; disaster displacement; older adults living alone; adolescent bullying and school exclusion; and culturally responsive care with an Indigenous community. Each case includes risk and protective factors at five determinant levels, a model formulation, discussion questions, and a rights/systems lens. Release 2 adds two sequential branching decisions per case with choice-specific feedback, a structured intervention-plan builder across all five levels plus follow-up measures, and locally saved completion tracking. Progress is included in the app’s JSON export/import. Cases are educational composites, not reports about real people or communities.

Roadmap: **Release 1** case library; **Release 2** interactive learning and intervention planning (included in this build); **Release 3** OSCE integration with timers, self-rating rubrics and viva prompts (included in this build); **Release 4** educator tools, printable case sheets, facilitator notes, OSCE handouts, and anonymized progress export (included in this build).


## SDoMH intervention matching (Release 2)
The intervention-matching tool includes six determinant scenarios: housing instability, unemployment/precarious work, food insecurity, social isolation, poor access to care, and stigma/discrimination. Each includes appropriate and inappropriate options across clinical, interpersonal, service, community and systems levels, rationale and role boundaries, formative feedback, and scored practice. Release 2 adds a multilevel plan builder: residents record patient priorities, identify the first priority, document feasibility constraints, prioritize selected interventions, assign leads/partners, specify timing, and define follow-up measures and contingency plans. Saved plans and scores are stored locally and included in JSON progress backup; educator CSV exports remain metadata-only and exclude free-text plans. Philippine examples include possible LGU/DSWD social welfare, PESO, RHU/primary-care, and community pathways; these are prompts to verify locally, not live referrals or guarantees of eligibility. The tool is an educational prototype, not a validated assessment instrument.

## OSCE integration (Release 3)
The OSCE area retains the 12 core Mental Health Act stations and adds seven structured stations adapted from fictional SDoMH cases: housing insecurity, rural access, OFW family separation, medication affordability, disaster displacement, adolescent bullying, and culturally responsive Indigenous care. Each added station has a timed candidate task, suggested action checklist, model reasoning, RA 11036 and historical DOH plan context, a four-item self-rating rubric, and viva questions. Countdown is optional and does not auto-submit. Self-ratings are reflective learning aids, not validated national assessment instruments. Station attempts and rubric scores are stored locally and included in progress export/import.

## Educator tools (Release 4)
The Educator tools section includes facilitator guidance for all eight fictional SDoMH cases (learning objectives, pre-brief, teaching points, common pitfalls and debrief prompts); printable case sheets with determinant maps, model formulation, discussion questions and rights/systems lens; candidate-facing or facilitator OSCE handouts; and a CSV progress export. The export contains case/station completion and score metadata, quiz/flashcard counts and an optional course-assigned code. It intentionally excludes free-text notes and intervention-plan responses. The app does not transmit this information to a server.

The CSV is a local per-browser export, not a roster, cloud dashboard or guaranteed de-identification service. A course code is pseudonymous rather than inherently anonymous; do not enter names, emails or patient information. Combine and store exports only under the institution’s data-governance rules.

## Run locally
No build step is required. Open `index.html`, or serve this folder with `python3 -m http.server`. Service-worker behavior requires HTTP/HTTPS.

## Deploy on GitHub Pages
Push the contents of this folder to the repository's publishing branch and configure **Settings → Pages → Deploy from a branch**. The app is designed to work from a repository subpath.

## Progress backup
Use **Export backup** in the footer panel ("Back up your data") to save `mh-trainer-progress-YYYY-MM-DD.json`. On another browser or after restoring data, choose **Import backup** and select that file; **Undo last import** restores what was there before. Import replaces the currently stored progress after confirmation. The backup contains only app progress saved in this browser; it is not a server account or cloud sync. Do not store identifiable patient information in notes.

## SDoMH Intervention-Matching Tool (Release 4)
Release 1 provides six determinant banks with 36 intervention options; Release 2 adds feedback, scoring and multilevel planning; Release 3 connects the tool to all eight fictional Philippine SDoMH cases and adds resource-sensitive branching; Release 4 adds educator-facing printable intervention facilitator guides, a five-domain case-planner rubric, and progress-export rows for determinant matching and saved case plans. The CSV contains completion/score metadata only and intentionally excludes free-text plan content. A course code is pseudonymous, not guaranteed anonymous. Exports remain local to the browser and should be handled under institutional data-governance rules.

The intervention answer key is an educational aid. Multiple plans may be reasonable; appropriateness depends on clinical urgency, patient preferences, feasibility and verified local service availability. Rubrics and scores are not validated competency instruments.

## Sources and limitations
- Republic Act No. 11036: https://lawphil.net/statutes/repacts/ra2018/ra_11036_2018.html
- DOH *National Mental Health Strategic Plan 2019–2023*: https://doh.gov.ph/wp-content/uploads/2023/08/Mental-Health-Strategic-Plan.pdf
- WHO & Calouste Gulbenkian Foundation (2014), *Social determinants of mental health*.

The 2019–2023 strategic plan is identified by its actual period and is not represented as the current plan. Its successor, the Philippine Council for Mental Health Strategic Framework 2024–2028 (launched by the DOH with WHO on 12 October 2023), is named wherever the older plan is cited: https://www.who.int/philippines/news/detail/12-10-2023-doh--who-launch-philippine-council-for-mental-health-strategic-framework-2024-2028 OSCE stations, scoring prompts, and model responses are educational material, not validated national assessment tools or quotations from statute. Check the full Act, current implementing rules and regulations, local protocols, and authoritative sources before clinical or legal use. Fictional cases only. Not legal or clinical advice.

---
Created by Isabella Navarro, MD · Latest version December 2026 · SDoMH Intervention Matching Release 4 · isaymotion@gmail.com


### Intervention matching — Release 2
Release 2 adds a planning workflow after intervention matching. Learners can document patient priorities, choose the first priority, consider feasibility constraints, assign priority/timing/lead for selected appropriate interventions, and define follow-up measures and contingencies. Plans can be printed as a standalone planning sheet. The plan remains in local browser storage and is included in the JSON progress backup; free-text plan details are intentionally excluded from the educator CSV summary.


## Release 3 — Case-based SDoMH intervention planner

Release 3 adds a case-based planner connected to all eight fictional Philippine SDoMH cases. Residents can select interacting determinants, choose candidate responses from the intervention library, draft clinical and social actions, prioritize work, assign leads and timing, respond to resource/access constraints through branching guidance, record patient preferences and protective factors, define follow-up and contingencies, and complete a five-domain self-reflection rubric. Plans save locally in the browser and can be printed. No patient-identifying information should be entered. The self-rating is formative and not a validated competency measure.

The new navigation item is **Case-Based SDoMH Planner**. Service examples are illustrative; local availability, eligibility and protocols must be verified. Service worker cache version: `mh-trainer-v16`.

## Mental Health Act Decision Pathways — Release 1

Adds a foundation case-map library for four RA 11036 teaching scenarios:
- Patient declines recommended admission
- Family requests confidential information
- Restraint is being considered
- Discharge planning with limited family support

Each case includes a scenario, learning objectives, two decision points, plausible response options, model rationale, safeguards, scope caveats, and links that open the relevant numbered section inside **The Act**. This release is the reviewed content/framework phase; Release 2 is planned to make choices interactive with branch-specific feedback and progress tracking.

Legal content is an educational interpretation, not legal advice. Review against the full text of RA 11036, current implementing rules, other applicable law, and local institutional protocols before clinical teaching or use.


## Mental Health Act Decision Pathways — Release 2

Release 2 converts the four RA 11036 foundation case maps into interactive decision flows. Learners choose one response at each decision point, receive choice-specific feedback and relevant in-app Act-section links, see a branch-aware reminder before the next decision, and can review or change prior answers. Completion and formative scores are saved locally in the browser and included in the existing JSON progress backup. Learners can save and exit, continue an unfinished case, retry a case, and review the final decision-by-decision summary. The score adds one point for a preferred response, zero for incomplete, and subtracts one for an unsafe response; it is an educational aid, not a validated assessment instrument.

The four cases remain refusal of recommended admission, family request for confidential information, restraint considered, and discharge with limited family support. Legal links open the relevant section in “The Act.” Confirm statutory wording, current implementing rules, other applicable law, and local facility procedures before using the material clinically.


## Mental Health Act Decision Pathways — Release 3

Release 3 adds an advanced evolving-facts decision to each of the four RA 11036 pathways: refusal of admission, family requests for confidential information, restraint considered, and discharge with limited family support. These decisions focus on reassessment, documentation, consultation/escalation, monitoring, discontinuation of restrictive intervention when no longer justified, and realistic continuity planning.

The advanced decision feedback separately displays formative 0–2 ratings for clinical judgment, legal reasoning, and safeguards/procedure. These domain ratings apply to the advanced decision only and are not a validated competency instrument. Each response links to relevant sections in the app's “The Act” section. All legal explanations are educational summaries; verify the full RA 11036, current implementing rules, other applicable law, and local institutional protocols before clinical use.

Service-worker cache version: `mh-trainer-v21`.

## Release 4 — Mental Health Act pathway educator tools

Release 4 adds educator support for the four interactive Mental Health Act decision pathways:

- Printable facilitator guides for each pathway, including scenario, learning objectives, decision-by-decision choices and model rationales, section-number anchors, discussion prompts and case-specific cautions.
- Printable learner scoring sheets with space for decision notes and a four-domain formative rubric: clinical judgment, legal reasoning, safeguards/procedure, and communication/documentation.
- The anonymized educator CSV now includes per-pathway completion, decision count/net teaching score, and available advanced-decision domain score metadata. It excludes free-text responses and learner notes.
- Service-worker cache version: `mh-trainer-v22`.

These materials are formative teaching aids, not validated competency instruments or legal advice. Educators should verify statutory references against the complete RA 11036, current implementing rules, other applicable law, and institutional protocols before teaching or clinical application. Course codes are pseudonymous; exported files still require appropriate institutional data governance.

## Fixes in cache version `mh-trainer-v26`
Verified in headless Chromium (Playwright) over HTTP:
- **Act links:** every in-app section reference (learning tabs, glossary, search results, pathways, OSCE, reference map) now opens and highlights the correct section in The Act. The handler previously searched for stale element ids (`#lw`, `#act-sec-N`) and silently did nothing.
- **Act reference map:** the section column (e.g. 14-22) is now linked.
- **Back/forward:** one history stack. The in-app Back button now calls `history.back()`, so it no longer goes forward after the browser's Back button is used.
Known open items: see the review notes (answer-position bias in pathways, learning decisions and matching; first-install auto-reload; sub-views are not history entries).

## Phase 1: scoring redesign (cache `mh-trainer-v27`)
- **Shuffled options everywhere.** Quiz, Pathways, SDoMH decisions and Matching show options in a random order. Order is stable within an attempt (a seed is saved) and changes on retry. Saved answers use the original data index or option id, so existing progress is unaffected.
- **Rationale before feedback.** A short written reason (at least 5 words) is required before feedback. Turn it off on the Home page under Practice settings. Rationales are saved with the attempt and shown in feedback and review. They are self-reflection prompts, not auto-graded.
- **More plausible distractors.** Quiz single-choice items gained a fifth option, Pathways now have four options per decision, SDoMH decisions have four or five, and Matching has eight or nine options.
- **Varied number of correct answers.** Eight select-all quiz questions (2 to 5 correct), SDoMH decisions with one or two strong answers, Matching with four or five appropriate options.
- **Partly appropriate tier.** SDoMH decisions now include plausible but incomplete responses scoring 1 of 2.
- **No giveaway labels.** Matching hides each option's level and lead agency until after submission.
- New content lives in `scoring-content.js`. Distractor wording and feedback are educational drafts that need faculty review.

## Phase 2: Philippine data (cache `mh-trainer-v28`)
- **New "Philippine data" tab** (Learn group): 44 figures in 10 groups (burden, treatment coverage, suicide, youth, workforce, facilities, financing and system, social context, crisis line, and "Why numbers differ"). Each figure shows its value, basis (year or method), where it appears in the source, a full citation with link, a reliability label, and the related provisions of the Act. "Copy citation" copies one figure with its reference.
- **Evidence brief builder**: tick figures and copy a short cited paragraph with numbered references, for community assessments and proposals.
- **Determinants tab** links to related Philippine figures (for example access to care to treatment coverage and workforce).
- **Search** indexes the figures; the Quiz has a "Philippine data" topic (six questions including one select-all).
- **Verification**: every figure was re-read in its cited source on 6 October 2026. `PH_DATA_VERIFICATION.md` lists each figure, its source and its location, plus the corrections made during verification. Update the log whenever `phdata.js` changes.
- **Editing rule** for `phdata.js`: add a figure only with a source key, a basis, and a location in the source. Prefer primary sources and mark secondary ones.
- **Known limits**: most figures date from 2019-2022; coverage counts are mainly public sector and are rough; the PSA registered counts are preliminary and later releases will differ; crisis-line numbers change, so verify them on the DOH website.

## Phase 3: IRR layer, mock OSCE circuit and faculty tools (cache `mh-trainer-v29`)
- **IRR tab.** The Implementing Rules and Regulations (approved by the DOH on 22 January 2019) are numbered differently from the Act (for example Act Sec. 13 is IRR Sec. 9, Act Sec. 12 is IRR Sec. 14, Act Sec. 44 is IRR Sec. 45). The tab has a converter, a 50-row crosswalk, "what the IRR adds" with exact excerpts, and a tracker for the guidelines the IRR directed DOH and others to issue. The tracker records what *you* find; the app does not verify which guidelines exist.
- **Link routing.** Write "IRR Sec. N" for the IRR and "Sec. N" (or "Act Sec. N") for the Act. "IRR Sec. N" links to the IRR tab; everything else links to the Act. Every section in the Act tab now shows its IRR counterpart.
- **Source and verification.** IRR text read on 7 October 2026 from a full-text transcription (Legaldex); the PDF is hosted in the WHO MiNDbank (link in the tab). Confirm wording against the PDF before formal use. Quoted excerpts are exact; summaries and "In practice" notes are interpretation.
- **Mock OSCE circuit** (OSCE tab). Presets (Junior, Senior, mixed, legal essentials, faculty, or your own selection), reading time, station time, rest, pause, optional beeps, a combined debrief with self-rating per criterion, and saved history. Circuit scores appear in the anonymous CSV; notes never do.
- **Faculty tools tab.** (1) Author OSCE stations and share them as station packs (JSON); faculty stations appear in the OSCE tab, in circuits and in print sheets. (2) Cohort dashboard from learners' anonymized CSV exports. (3) Learner review from a progress backup, showing choices and written rationales next to the preferred answers (use only with the learner's consent). (4) Printable circuit score sheets.
- Faculty stations, circuits and IRR tracker entries stay on the device. Imported station packs are sanitized and length-limited, but their content is the author's responsibility.
- Educational, formative aids only; not validated assessment instruments and not legal advice.

## App icon (cache `mh-trainer-v30`)
- New icon: the Philippine sun with a nipa hut and brain (`src/icon-source.png`, 1254 x 1254).
- Generated files: `apple-touch-icon.png` (180, iOS home screen), `icon-192.png`, `icon-512.png`, `icon-512-maskable.png` (artwork inside the safe zone for Android adaptive icons), `favicon-32.png`.
- iPhone: iOS caches the home-screen icon. To see the new one, delete the existing home-screen shortcut, then open the app in Safari and use Share > Add to Home Screen.

## Wrong-answer review and forward/back buttons (cache `mh-trainer-v31`)
- **Spaced review for flashcards** (35.2.0). Each card has a permanent id (4th item in `data/flashcards.js`) and a schedule in `S.srs` inside the `mhTrainer` key: Got it moves it to the next interval (1, 3, 7, 21 days), Missed keeps it due today. The Due today deck and the Home count come from this. Older backups and progress that tracked cards by position are converted on load and on import. Never renumber or reuse a card id.
- **Practice this section** (35.2.0). Every section of the Act lists its flashcards (3rd item of each card = section numbers), quiz questions, cases, pathways and OSCE stations. Quiz items, cases and stations are matched by the "Sec. N" citations in their text; a quiz item can carry an explicit `s: [..]` list instead. IRR-topic questions are left out.
- **Mastery map** (Practice group, 35.2.0). Each section with flashcards or quiz questions is Strong (80% or more of its items known), Shaky or Untouched, with one-tap drills.
- **Five-minute mix** (Practice group and Home, 36.0.0). Ten items a day in `S.daily` = {day, items, res}: up to 4 flashcards (due, then new), 2 from Wrong answers, 2 quiz questions, and Which section? for the rest. Answers count in the Quiz, Flashcards, Mastery map and Wrong answers as usual.
- **Reasons for every quiz option** (36.0.0). `data/quiz-why.js` holds one reason per option, matched by the start of the question text and in the stored option order. When you add or change a quiz question or option, update its entry.
- **Which section?** (Practice group, 36.0.0). `data/which-section.js` holds ten groups of look-alike provisions, used for both the Compare tables and the drill. Results are in `S.which`; misses go to Wrong answers. Never renumber or reuse an item id.
- **Confidence rating** (37.0.0). The Quiz, Five-minute mix, Wrong answers and Exam mode ask Sure, Fairly sure or Guessing before the answer is shown; outside Exam mode the choice submits the answer. `S.conf` keeps the last 500 ratings as [day, item key, level, right]. `S.guess` marks right answers that were guesses: they do not count as known in the Mastery map and can return in the daily mix; any later answer clears the mark. `S.miss[key].sure` marks wrong answers given with Sure. The switch is under Practice settings on Home (`S.settings.confidence`). The Which section? drill stays one-tap and does not ask.
- **Exam mode** (Practice group, 37.0.0). Draws from the quiz, Which section? and Spot the violation. The running paper is `S.exam`; its clock is a stored deadline, so it keeps running when the app is closed. Finished papers are in `S.exams` (last 20). The section breakdown uses the same "Sec. N" matching as Practice this section. Unanswered questions count as wrong in the score only.
- **OSCE scores and trend** (37.0.0). An attempt is saved to `S.osceLog[station id]` once every criterion is rated. Fully rated circuit stations are read from `S.circuits`, not copied. One rating saved before 37.0.0 becomes the first attempt.
- **Wrong answers tab** (Practice group). Items you miss collect automatically from the Quiz (single-answer and select-all), Spot the violation, Act pathways (non-preferred decisions) and SDoMH cases (decisions below the strong answer). Answer an item correctly twice in a row, in the review or in the original activity, and it leaves the list; a wrong answer resets its count. Review sessions replay the scenario with shuffled options (violation options keep their fixed order), and select-all items need the exact set. Missed flashcards keep their own deck. The list is part of the progress backup and is cleared by Reset progress. Entries whose content no longer exists are removed silently.
- **Not tracked:** the disclosure drill and intervention matching (multi-select scored attempts).
- **Back and Forward buttons** at the top of every page. Back is disabled on Home with nothing earlier; Forward is enabled after going back and disabled after any new navigation. They share one history stack with the browser's own buttons, and the position survives a reload (forward entries created before a reload are not tracked). On phones they show arrows only.

## Pocket cards (cache `mh-trainer-v32`)
- **Pocket cards tab** (Tools group): ten one-page cards for the ward and OSCE room: capacity, informed consent, treatment without consent (Act Sec. 13 = IRR Sec. 9), confidentiality, directive/representative/supporters, rights in 24 hours and complaints, penalties, social risk screen, suicide risk (general practice) and "Act and IRR numbers differ".
- **Choose, print or copy.** Tick the cards, choose larger text or pocket size, then print or save as a PDF (always black on white, with the sidebar and controls hidden, even in dark mode), or copy the cards as plain text. Your selection and layout are remembered. The attribution line prints on every sheet. Cards are included in search.
- **Provenance.** Statutory lines cite the section and name the document ("Act Sec." or "IRR Sec."). Lines starting "Practice:" are clinical reasoning, not law. Card text lives in `pocket.js`.
- **Checked against the app's own data.** The test suite compares card statements with the Act text in `law.js`, the IRR layer in `irr.js` and the Act-to-IRR crosswalk, and checks that every section number cited exists.
- **Before printing:** verify the NCMH hotline numbers on the DOH website, and have faculty review the "Practice" lines.

## Design refresh and repo layout (version 35.0.0, cache `mh-trainer-35.0.0`, 23 December 2026)
The app now uses the shared isaymotion shell (same top bar, menu, search, Aa Display sheet with colour themes, full screen, footer backup with Undo, What's new and About as the Stahl, Kaplan and DSM-5-TR apps). Content and saved progress are unchanged: progress stays in the `mhTrainer` browser key and backups keep the `mh-trainer-progress` format.

Files:
- `index.html`: page shell.
- `css/app.css`: colour tokens (light and dark), shared components, then this app's screens.
- `js/app.js`: shared shell (router, menu, search, Display, backup, What's new, About).
- `js/modules.js`: this app's screens (the Act, IRR, quiz, cases, OSCE, tools). It exposes `window.MH` to the shell.
- `js/skins.js`, `js/offline.js`: shared modules, identical in every app. Do not edit here.
- `data/*.js`: content, one file per topic, plus `app-meta.js`, `changelog.js`, `strings.js`, `hospital.js`.
- `icons/`, `manifest.webmanifest`, `sw.js`, `offline-files.json`.
- `src/icon-source.png`: the original icon artwork (not part of the app).

Also in this release: the OSCE circuit timer no longer redraws over other screens; date fields default to today in local time (they were a day early before 8 am in Manila); "Sec." links land on the section heading; search opens the exact Matching and Planner item; several legal wording corrections (Sec. 4(p), Sec. 13(d), Sec. 16, Secs. 34-35, capacity checker).

On every publish: bump the version in `data/app-meta.js`, `data/changelog.js` and `sw.js`, then run `make_offline_list.py` so `offline-files.json` matches the new cache. Old addresses such as `#law` still open the right screen.
