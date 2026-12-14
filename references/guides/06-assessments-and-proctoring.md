# Assessments and Proctoring

Skill assessments are timed tests a Candidate takes to certify a skill. There are three kinds: a technical adaptive test (web only, camera and entire-screen share required), a non-technical multiple-choice (MCQ) test, and a non-technical voice test with an AI examiner. Tests are watched by proctoring; the signals lower a Trust Score, which can lower the final score, and a person (an admin) decides any penalty. Hirers also see assessment results and answer papers for their jobs, and admins manage the question bank, test papers and the Penalty Queue.

## Contents

- Candidate: the workspace, starting a test, the three test types, before you start, resuming, scoring and the Trust Score, proctoring, results and certification, appeals, job assessments
- Hirer: building job assessment questions (AI and CSV), question bank, leaderboard, attempt drawer, answer paper
- Admin: question bank, assessment builder, Penalty Queue
- Rules and limits
- Common problems

---

## Candidate

### Where things are

- Web: `Assessments` in the candidate menu, route `/candidate/assessment`. The page is the "assessment workspace": a table of your skills with columns Skill, Status, Level, Best score, Attempts, Certified On and Actions.
- App: the `Skills` tab (route `/skills`), also reachable from Profile (`/profile/assessments`). The app is for MCQ and voice tests only. A technical skill in the app shows one action, "Take the test on the web".
- Technical tests cannot be taken on the app. Non-technical MCQ and voice tests work on web and app.

### Add or remove a skill to test

1. On the web workspace, use the search box ("Search your skills and the catalog") to find a skill. Skills from the catalog only appear when you search.
2. Click skills to select them (you can pick several; click again to unselect). Click `Add skills` (it reads "Add N skills" when several are picked). Each skill is added on its own; any that fail stay selected with an error banner.
3. To remove a skill, open its row and choose Remove. Remove only shows for skills you added yourself, and is disabled once the skill has been tested or is in progress. The panel says the skill is kept, not erased, and a "Skill removed" message shows.
4. In the app, use the add-skill button in the app bar.

### Read the workspace

- Status values: Not tested, In progress, Below certification bar, Certified. A skill with every attempt used shows as Exhausted in the logic; a certified skill with all attempts used still reads Certified. A skill with no published test shows "No test yet" and a disabled Take test button.
- The Attempts column shows how many of your 3 attempts are used.
- Use the status and level filters, the "Has a test" filter and column sorting. `Clear` resets filters and sort. On a phone-width screen a `Filters (N)` sheet replaces the inline filters and rows become cards.
- The page size can be 25, 50 or 100. The list refreshes every 30 seconds while a test is in progress.
- A banner "You're mid-test in {skill} — resume to pick up where you left off." with `Resume test` shows when a test is running.
- Clicking a row opens a drawer (`?skill=<id>`) with your attempts newest first, your rank, and per-attempt results. An unknown skill shows "Skill unavailable" with Retry.
- Rank reads "Rank n of N". With fewer than 5 testers on that skill, only the number of testers is shown, not your rank.

### Start a test (web)

1. Open `Assessments`, find the skill, click `Take test` (first time) or `Retake` (when you have completed an attempt and have attempts left).
2. A confirmation panel opens: "You're starting the X test, attempt n of N." It cannot be closed while it is working. Confirm.
3. The system opens the right exam page for the test type:
   - technical and MCQ: `/candidate/exam`
   - voice: `/candidate/voice-exam`
4. Complete the camera setup screen (see "Before you start" below), then the test begins.

If you are on a browser that cannot share its screen (most phone browsers), the panel shows "Use a laptop or desktop" with only Cancel, so no attempt is used. A phone browser that can share its screen (for example current iOS) starts like a laptop.

Which paper and which type you get:
- For a technical skill you get its technical (adaptive) paper.
- For a non-technical skill you get its MCQ or voice paper. If voice is available and voice attempts remain, voice is offered; otherwise MCQ. If you have used all 3 voice attempts, a start opens the MCQ paper instead.
- When a skill has several published papers, one is chosen at random. If you already have a test in progress on that skill, you keep that paper.
- Test language: English, Hindi, Kannada, Tamil or Telugu. The language is fixed the first time you start and kept when you resume. If a language is rejected, the test starts in English.

### Start a test (app)

1. Open the `Skills` tab. Pick a category card (Voice, Multiple choice, Camera proctored chips show the test type).
2. Tap a skill to open its sheet. It shows Best score, Attempts and Level, and "Previous results" (newest first: "Attempt n", score, date, "Best" badge).
3. Tap `Start test` (or `Resume test`; it reads "Starting..." while busy).
4. A setup screen checks the camera (and for voice, the microphone and a speaker chime). Start stays disabled until these pass. If the camera is denied, tap Open settings.
5. If you open the test screen without the session (link or app restart) you see "This test is not open" with Back to assessments.

Skill states on app cards: In progress, Attempted, Expired, Certified, Not started. The card shows "Test coming soon" when no test is published, and "You cannot start a new attempt right now." when attempts are used up.

### Before you start: requirements

Technical test (web only):
- A laptop or desktop with one screen. A second display is not allowed.
- A working camera. Your face must be visible, centered, alone in frame, looking at the screen.
- Share your ENTIRE screen when asked. Sharing a window or a tab is refused ("Window/tab sharing is not accepted", "Only 'Entire Screen' is accepted").
- Tick the attestation box.
- `Start` is enabled only when your face is ready, the entire screen is shared, there is no second display and the attestation is ticked.
- Starting puts the page into fullscreen.
- Be in a quiet place (loud sound is flagged).

Non-technical MCQ test (web):
- Camera and entire-screen share. No microphone, no identity capture and no second-display check. The rules list says "Your video is not recorded or stored."
- The camera setup screen lists the rules that apply. A resumed session says your time is already running.

Non-technical voice test (web):
- Camera, entire-screen share and a microphone check that must pass before Start.
- An amber note asks you to be in a silent room: "Please ensure you are in a silent room, free from any background noise or external voices."
- Steady background noise outlines your camera tile in amber with a noise icon. This is a warning only: nothing is saved and it does not change your Trust Score.

Test types on the app:
- MCQ and voice, with the front camera. The app does not ask for screen sharing.

### Take the technical test (web)

1. The test is divided into sections. In each section you see one question at a time; a correct answer moves you to a harder question, a wrong answer to an easier one (an adaptive board).
2. Question types: multiple choice, fill-in and paragraph. Choose or type your answer and click `Next`. `Next` needs a selection. If a save fails you see "Could not save your response. Please try again."
3. The timer counts down and turns low at 5 minutes. At 0 the test submits by itself.
4. Use the sidebar to see sections and "answered" counts.
5. When finished, submit. A dialog "Ready to Submit Your Exam?" shows per-section answered counts and unanswered warnings. Failure shows "Couldn't submit your exam" with `Retry submission`.
6. After submission you land on the skill drawer with your result.

Technical test details:
- Copy, cut, paste and blocked shortcuts are prevented and logged. Right-click is prevented but not logged.
- Leaving fullscreen puts you back in fullscreen and logs a signal after 600 ms.
- Paragraph answers on the technical test are always scored as incorrect (they are not auto-scored).
- A reload restores your next question, section progress and violation count; you redo the camera and screen share.
- If a technical board runs out of questions for a section, the next section is tried; if none are left the test finishes early.

### Take the MCQ test (web and app)

1. Questions appear one at a time ("Question p of total"). Options are lettered A-H in the app.
2. Choose an answer, then `Next` (the last question shows `Submit test` in the app; "Submit your test?" confirms).
3. Your time on a non-technical test starts when your first answer is saved, not when the camera setup finishes. If you do not answer in the first 15 minutes, the clock starts then at the latest.
4. A paper picks k questions at random from a pool; a resume keeps the same questions. Unanswered questions count as wrong.
5. In the app, a proctoring banner "Warning n" says: "The test carries on. Warnings can lower your score." Back asks "Leave test?" and says your progress is saved and the timer keeps running.
6. In the app a submit failure shows "Your test was not submitted" with Try again.

### Take the voice test (web and app)

1. Finish the camera, screen and microphone setup. A live AI examiner asks each question out loud in your test language.
2. Answer aloud. The page shows "Answer received" for each answered question, and a chat thread ("Question and your answer", headed "n of N") with the examiner's question and your answer. The app shows each question's text under its number.
3. Status lines: Connecting, Speaking, Thinking, "I can hear you", "I can't hear anything. Check your microphone.", Microphone blocked.
4. The examiner never gives hints, never says whether an answer is right, and never reveals the answer key. You cannot talk over it: your microphone sends nothing while the examiner speaks.
5. Ask the examiner to repeat, rephrase or explain a question: it reads the question again and nothing is graded for that request.
6. If you say nothing for 20 seconds after a question, the examiner checks in once: "Are you still there? We can skip this one if you like." If another 20 seconds pass in silence, the question is skipped (stored as skipped, not graded, never asked again). Any word you say restarts this check. Saying "skip", "next", "pass" or "I don't want to answer this" skips at once. "I do not know" is a normal answer. A skipped question scores as not correct and is reported as skipped.
7. To end early, say so clearly. The examiner asks "You still have N questions. Do you want to end the test now?" and only ends after a clear yes. "That's all" only ends your answer.
8. On the web you can also use the buttons: `End the test?` ("Your answers so far are submitted for scoring...") submits; `Leave this test?` leaves the attempt running with the clock still counting.
9. The line "AI can make mistakes." shows under the conversation.
10. Voice recordings of the conversation are saved and removed after 90 days, sooner if the attempt is reset, retaken or the account is deleted.

If the live examiner drops:
- The test reconnects by itself up to 3 times (1, 2 and 4 seconds apart). The clock is never reset and answers are never re-sent.
- After the third failure it stops with a message and a retry button. Web: "The connection to the examiner dropped and could not be restored. Your answers so far are saved. Retry to reconnect." with `Retry`. App: "We could not reach the examiner. Try again." with `Try again`. Retrying starts the 3 attempts again; the clock keeps running.
- If the examiner is silent for 10 seconds after a cue, the client asks again; if still silent 10 seconds later, the call is rebuilt.
- If the live session cannot start at all, the test falls back to record-and-send: each question is read aloud, you record an answer ("Stop and send answer"), review the transcript, and send. A recorded answer over 25 seconds is handled in pieces; a typed answer is allowed (web up to 4000 characters, app up to 500). Typing switches you to this mode for the rest of the test.
- If spoken tests are unavailable you see "Voice tests are unavailable right now. Try again in a few minutes." (web) or "Voice tests are unavailable right now. Try again later." (app).
- If your microphone stops mid-test the page says "Microphone stopped ... Close other apps and browser tabs, reload this page, then try again." with `Retry microphone`; typing stays available. A microphone blocked before starting reads "Microphone blocked".
- Notices above the stage are shown in priority order: submitting, reconnecting, microphone blocked, "We cannot hear you" after 4 seconds of silence, less than a minute left. The last-minute notice says: "Less than a minute left. Finish this answer. What you have said is saved when time ends."
- When the timer reaches 0 during an answer, the words heard so far are sent as that answer before the test is submitted.
- The voice screen keeps your phone awake; the MCQ screen does not.

### Time, leaving and resuming

- You can leave a test (Leave) and resume it from the workspace. Your timer keeps running while you are away.
- Each test allows 3 resumes. Coming back within 60 seconds of your last action does not use a resume.
- On the workspace a test in progress shows `Resume test` with "N resume(s) left - window closes <date>".
- A technical test can be resumed for up to an hour after its nominal end; for MCQ and voice, the remaining time is the time left on the clock (never more than the test length).
- On a resume the app and web confirm; on a phone that cannot share its screen, "Use a laptop or desktop" shows and no resume is spent.
- Resume or start errors you may see: "No resumes left for this test", "This test's time window has closed", "Another test is already in progress. Refresh this page, then resume it.", "All attempts for this skill have been used.", "Too many requests. Try again shortly."
- A test that is not finished by its deadline is submitted automatically and scored with what you answered.
- Proctoring signals never end a test. A test ends only when you submit, when the clock runs out, or (voice) when you confirm ending early.

### Attempts and retakes

- You get at most 3 completed attempts per skill, counting all papers of that skill. Voice attempts count in the same 3.
- There is no cooldown: if you have attempts left, you can start the next one right away.
- Your best attempt is the one used for ranking and shown to hirers. A later lower score never lowers your certification.

### Scoring

- Technical (adaptive): each section scores from 0 to 100. A correct answer adds points (100 divided by the board depth), a wrong answer multiplies your running score by 0.95. The test score is the average of the section scores. Matching on fill-in and choice answers ignores upper/lower case and extra spaces.
- MCQ: each section scores correct answers divided by planned questions times 100; unanswered counts wrong. The score is the average across sections.
- Voice and written key-point answers: an answer is correct when it covers at least half of the key points (rounded up). The grading is done by an AI model against the key points; if grading fails for an answer, it is retried once at the end and, if still pending, counted as incorrect.
- Level: Expert above 75, Intermediate 35 to 75, otherwise Beginner.
- Certification bar: technical skills certify on any completed attempt (bar 0); non-technical skills need a score of at least 33.
- "Interview ready" on an attempt means a final score of 50 or more.

### Trust Score and the final score

- Every proctoring signal has a severity: HIGH (10 points), ELEVATED (5 points) or LOW (1 point). Trust Score = 100 minus the sum of all signal points, never below 0. A signal that only records that the browser's phone check stopped does not count.
- Your final score = test score reduced by (100 - Trust Score) / 10, rounded down, in points. Details: no reduction means the score stands; a score above 95 is capped at 95 when the reduction is under 5; a reduced score is not taken below 15 (except very low scores, which lose 1 point and not below 0).
- A technical attempt that scores exactly 100 with no violations is stored as 95 to 97.
- The unreduced score is kept; the reduced score is the final one shown.
- On a job assessment (a Hirer's test for a job), the Trust Score is shown to the hirer and does not change the score for standard (MCQ) papers.

### What proctoring watches

Technical test (web, camera and screen): tab hidden, window focus lost, copy/cut/paste, blocked keys, mouse leaving the page, developer tools resize, leaving fullscreen, no face for 3.5 seconds, camera turned off (sent as no face), more than one face, more than two hands, an extra person, looking away from the screen for 10 seconds, a different person than at setup (identity mismatch), a phone in view, stopped screen share, second display, loud noise.

Non-technical MCQ and voice (web): the same browser events (tab, blur, copy/cut/paste, keys, mouse, devtools, fullscreen), no face for 3.5 seconds, more than one face, extra person, camera off, stopped screen share. No gaze, identity, phone, hand, second-display or noise check, and no camera recording.

App MCQ and voice: leaving the app, camera off, no face for 3.5 seconds, two or more faces on two readings, head turned more than 35 degrees for 5 seconds. No snapshots are sent.

What you see:
- On the web, a violation opens a blocking dialog ("Proctoring / High-Risk / Critical Violation Detected") with `Return to Exam`. A stopped screen share needs `Resume Screen Sharing` with an entire screen. Violations are ignored while the dialog is open and briefly after.
- Loud sound shows "Noise detected - please keep your surroundings quiet." with no dialog and counts as a low-severity signal.
- "Multiple faces" is flagged only when a second face is detected clearly for 2 seconds in a row; a weak one-frame detection is ignored.
- A phone is flagged when seen on two frames.
- A different person is judged only when the face is roughly facing the camera, so reading and small head movements do not count. A confirmed mismatch sends the attempt straight to the admin Penalty Queue.
- In the app, "We could not see your face. Keep your face in front of the camera." shows when you have no face for 3.5 seconds; the banner clears when your face returns, and each banner has a Close button. Looking away in the app is low severity and adds no on-screen warning.
- Web severity: HIGH when critical/high or when the count of violations reaches 2; otherwise ELEVATED. Noise is LOW. App: multiple faces HIGH, looking away LOW, others ELEVATED the first time and HIGH after.
- If a browser check cannot start, a toast says "A proctoring check could not start. Your exam continues under the remaining checks; this has been noted." The remaining checks keep running. If the setup check fails, Start stays disabled with no message.
- If the exam page cannot record a signal: "A proctoring signal could not be recorded. This has been logged for review."
- Web: the camera and microphone are recorded in 30-second segments on the technical test. The app records 15-second front-camera segments without audio. A failed upload never stops or fails the test.
- Recording and snapshots are kept for admin review for a limited time (the appeal page says evidence is retained for 60 days; voice recordings are removed after 90 days).

When your attempt is sent to the Penalty Queue (an admin reviews it): when it has two or more signals (not counting the phone-check-stopped note), a confirmed identity mismatch, two identity signals, or one identity signal plus any other. No notification is sent to you when this happens.

### Result, certification and the profile

1. After you submit, you land on the skill drawer (`?fresh=1`) with a result overlay. A late submit (up to 60 seconds past the deadline) still counts.
2. The result shows score, level, rank, per-section scores and whether you passed. In the app: score ring, "{n} of {total} correct", "Certified" or "Not certified. The pass mark is {passMark}.", Level, an Attempts block with "Retake test ({left} left)", and "Your answers" with Not answered, Grading in progress, Correct or Not correct, "You said", "In English" and "Key points covered: n".
3. Web result page labels include "Best result - used for ranking", "Attempt #n - Previous result", "Not your ranking result" (hirers see your best attempt), "Interview ready - unlocked" or "Not interview ready", "You have N attempts remaining - try again to improve your score", `Retake exam`, "Browse matched jobs", "View my profile".
4. If proctoring affected your score: "We adjusted your score" with the number of points, a Trust Score badge ("Trust score affected"), the list "Recorded violations (n)" with seconds into the exam, and the prompt "Do you want to appeal?" with `Appeal violations`. A clean attempt says "No violations detected".
5. A certification appears on your profile as a verified skill with its level. Your certification score is the best of your attempts and never goes down on a worse retake. Certified skills show a certified badge to hirers and institutions.
6. You get an in-app and push notification "Assessment result published" with your rounded final score.

### Appeals

You can appeal when an attempt carries proctoring signals or your score was reduced.

1. Open the result and click `Appeal violations`, or go to `/candidate/assessment/appeal?attempt=<id>`.
2. The page lists the violations (signal, severity, question, time).
3. Choose a reason category and write an explanation. `Submit` is enabled only with a category and at least 20 characters; text is capped at 500 characters with a counter.
4. Submit. You see "Appeal submitted. Admin will review within 2 business days." There is no confirm step and no undo.
5. Phases: no appeal shows the form; pending shows "Appeal under review"; the outcome is "Appeal upheld - violations confirmed" (Trust Score stays; you may use remaining attempts) or "Appeal overturned - Trust Score restored".
6. You get one appeal per attempt. A second attempt returns an error ("already appealed") shown as a message. If there is nothing to appeal (no signals and no score gap) the page says there is nothing to appeal.
7. Appeals have no deadline. Your remaining attempts are not affected by the outcome. The outcome is shown on the page and sent by email.
8. An overturned appeal restores the Trust Score but does not change your reduced final score (an admin can set a new score separately).
9. Without an `?attempt` the page shows "No attempt ID provided. Please return to your result page."

### Job assessments (web)

When a hirer attaches an assessment to a job, you see a section on the job drawer and on the application detail:
- Heading "Screening assessment" or "Assessment round".
- A due test shows its name, number of questions, minutes and "You can take it once." plus "Open until {date}." when a window is set.
- `Start assessment` shows only when you can start and the window is open. Before the window: "This assessment opens {date}." After: "This assessment closed on {date}." Otherwise: "This assessment isn't open right now."
- On a browser that cannot share its screen you see "Use a laptop or desktop" instead of Start, so your one attempt is not spent.
- External assessment: you see the hiring team's instructions and `Open assessment` (opens a link in a new tab) with "The hiring team will review your result."
- After you finish: "You've taken {name} - The hiring team is reviewing your result." No score is shown to you.
- Later rounds are listed under "Up next": "Opens when the hiring team moves you to this stage."
- If a vendor represents you: "Awaiting vendor" and "Your vendor reviews this application first. Screening opens once they approve it."
- A job test can be taken once; a failed load shows "Couldn't load this job's assessment status." with Try again.

### Candidate data notes

- Your Candidate account's erasure also deletes your assessment recordings and snapshots.

---

## Hirer

### Build a job assessment (in the job composer)

The assessment builder lives on the job composer (see the jobs guide (`04-jobs-and-discovery.md`)). Limits and tools:
- Name 2 to 255 characters; time limit a whole number of minutes from 5 to 240. A draft outside these limits is "not ready" and publishing the job is blocked naming the round.
- A paper holds 1 to 10 sections; a section 1 to 100 questions; a choice question 2 to 10 options. At 10 options the Add option button is replaced by "A question holds up to 10 options."; at 100 questions the add-question buttons are disabled.
- A draft is complete only with a valid name and time limit, at least one section and at least one question in every section, however it was built (by hand, CSV or AI).
- Schedule: choose opening and closing pickers (they start from now). Saving is refused with "Pick an opening and closing time from now on, with closing after opening." An opening time already saved on the job may stay unchanged when editing.
- A blocked save on the Create Assessment flow opens the Overview tab when the error is there (name, time limit or window).
- A job assessment paper can be sat once by each Candidate. A replace is refused once someone has an attempt; delete removes it if there are no attempts, otherwise it retires it.

### Generate questions with AI

1. In the job's assessment builder open the question generator and type what you want, for example "30 questions in 3 sections covering React hooks, TypeScript generics and REST API design".
2. Send. First message creates a paper. Later messages are interpreted as edits; click `Apply changes` to apply them.
3. The result says "Drafted {count} questions across {sections} section(s). Review them below before you save." Review and edit; nothing is saved until you save the assessment.
4. Cancel stops the request ("Stopped. Nothing changed.").
- With no count in the prompt, it plans 25 questions (or a 5-level board on a Galton assessment).
- Prompt must be at least 3 and at most 2000 characters. Up to 100 questions in up to 10 sections ("Ask for up to 100 questions in up to 10 sections.").
- Questions always come back in English, even if you write in another language.
- Limit: 10 generations per minute per hirer ("Too many generations in a minute...").
- Messages you may see: "Question generation is unavailable right now...", "No usable questions came back...", "{generated} of {requested} questions came back usable...", "This prompt doesn't describe a skills assessment...", "This message is not about the assessment...", "None of these changes match the current questions...".
- An edit that would empty the whole paper is refused.
- No credits are charged. Reload loses the chat thread and any unsaved draft.
- You are responsible for reviewing the questions before candidates see them.

### Import from CSV

- A `.csv` up to 1 MB and 1000 rows with columns `section, type, stem, options, answer, role, level, tags, image_url` (use `Download template`). `type` is mcq, multi_select, fill or paragraph. Options, answers and tags are separated by `|`. A blank section becomes "Imported questions"; a blank level becomes 50.
- A row fails with a named reason when the text is empty or over 4000 characters, a choice question has under 2 or over 10 options, an option is over 500 characters or repeated, the answer is missing or not one of the options (or more than one for single choice), the level is not a whole number from 1 to 100, or the section is full or an 11th section would start.
- The result says "{ready} of {total} rows are ready to import" and offers `Download failed rows` and `Download template`. `Import N questions` places rows as editable sections and asks before replacing existing questions.

### Pick questions from the shared bank

- The question bank picker lists active shared questions only (never another hirer's private ones), 15 per page, with search, skills and difficulty bands (up to 34, 35-75, 76+). Already added rows are locked. `Add {count} question(s)`. Adding past the section limit reports "Added {added} of {requested} questions. A section holds up to {max} questions." A load error says "Couldn't load the question bank" with `Try again`.

### Leaderboard and attempt drawer

On the job's Leaderboard tab: ranks engine results and external results with a score or verdict, by score highest first, earlier completion first on ties, ranks 1, 2, 3. Rank 1 has a crown. Round filter: All rounds, Screening, or each round by name. Columns: Rank, Candidate, Round, Score, Band, Trust score (dash if none), Outcome (Passed, Below cutoff, dash), Taken. Empty reads "No scores yet"; an error "Couldn't load the leaderboard" with Retry. A row opens the attempt drawer only when it has an engine attempt; external-result rows open nothing.

The attempt drawer shows:
- Candidate header with View profile and the resume link when there is one.
- A Score tile, a Trust score tile and one row per section score.
- The line "The Trust score is an integrity signal from proctoring. It does not change the score." This is shown for every attempt, but for technical (Galton) attempts the Trust Score does reduce the score, so the line is not accurate there.
- A Responses panel with `Preview responses`, which opens the answer paper in a new tab.
- Proctoring signals grouped by type with counts ("No proctoring signals recorded" when none), and `Build webcam evidence clip` or `Build screen evidence clip`, which compiles the violation snapshots into a clip on demand. The note says "No exam recording is stored."

### Read an answer paper

Route `/hirer/assessment-responses/:jobId/:attemptId` (opens from `Preview responses`).
- Title "{name} - responses", score and completion time; each section is headed "{correct}/{total} correct".
- Each question shows its number, level, a verdict (Not answered, Not auto-scored, Correct, Incorrect), and the candidate's choice against the correct answer, or the answer against accepted answers.
- Paragraph questions: "Paragraph answers aren't auto-scored - this question counts as 0 toward the score. Judge it yourself."
- No answers: "No responses were recorded for this attempt."
- An AI interview attempt opens the interview report instead, with a `Proctoring` button when signals exist.
- Errors: "This responses link is not valid. Open it again from the candidate's assessment result." and "Responses unavailable" with Retry. You can only open attempts for your own organization's jobs.

---

## Admin

### Question bank (`/admin/question-bank`)

1. Tiles Total, Published, Draft, Retired double as status filters.
2. Filters: skill type (Technical or Non-technical; narrows the skill list only), skills, type, level band (Easy 1-40, Intermediate 41-70, Hard 71-100), search. `Clear` resets.
3. Row actions: Edit; Publish (on drafts); Duplicate; Retire (with confirmation). Bulk actions: Activate, Retire (confirm), Re-tag (replaces tags; empty input says "Enter at least one tag"), Delete.
4. `Add question` opens an editor drawer. First choose Technical or Non-technical (this decides which skills and types are offered; switching clears chosen skill tags). Non-technical questions are MCQ or Voice only.
5. Voice question: the question the assistant asks aloud plus a rubric of key points, one per line, at least 2 ("List at least 2 key points, one per line"). A voice question has no image or video.
6. Validation order: question text, a skill, type (non-technical), correct answer, every option, 2+ key points, answer key. Multi-select is not supported. MCQ needs options, none empty, with a correct one. A published question stays editable.
7. Question status: Draft, then Published (Active), then Retired. Retired is final. Deleted questions are soft-deleted. Closing a dirty drawer asks "Discard unsaved changes?".
8. Uploads: image JPG, PNG, WEBP or GIF up to 5 MB; video MP4 or WebM up to 50 MB.
9. CSV import: `Download template`; errors like "The file is empty." or "Missing required column(s)..."; preview "N questions ready to import" as Draft or Active, per-row results, Export error rows.
10. Bulk delete does not check whether a question sits in an active paper. Do not delete a question from an active non-technical pool; running attempts lose it. A bulk re-tag that would leave an active paper short returns an error and is refused.

### Assessment builder (`/admin/assessment-builder`)

- List with search, Technical/Non-technical category filter, skill filter and sort. `New assessment` asks Technical or Non-technical; non-technical needs a non-technical skill and Voice or MCQ.
- Paper status: Draft, Active (publish), Retired. Active can be retired (no confirm) or switched to draft (confirm: "New candidates cannot start this assessment while it is a draft. Current attempts continue."). Only drafts can be edited or deleted ("Delete assessment?"). Retired is final.
- Technical editor: name up to 120 characters, skill, duration 15 minutes to 3 hours in 15-minute steps (default 30), boards with depth 2-50 and a readiness callout per difficulty band. Publish is enabled only when every band has enough questions.
- Non-technical editor: duration 5 to 60 minutes in steps of 5 (default 10); questions per test default 10, never more than the pool; blockers listed under "Before you publish"; ready callout "Each test asks {k} of the {N} questions you added." The pool picker lists active questions of the paper's type tagged with the skill, 50 per page; `Write a voice question` creates, publishes and adds one. A voice paper needs a rubric of 2+ key points per question.
- Publish needs a skill and at least one section. A refusal shows "Publish was blocked" with the message.
- Only one active standard paper per skill and answer mode: "Another ... paper for this skill is already active. Retire it before publishing this one."
- Switching to draft does not check for running attempts: running attempts keep their deadline and new starts are refused.
- Keep Galton depth and question volume consistent across skills and papers of a skill, because scores are compared across skills and candidates get a random active paper.

### Penalty Queue (`/admin/penalty-queue`)

Escalated attempts (see "Your attempt is sent to the Penalty Queue" above) appear here.
1. List: search by name or email, status (All, Needs review, Cleared, Upheld), date range, Trust Score range. Columns Candidate, Role, Level, Signals, Status, Captured; newest first, 20 per page. "Queue is clear" shows when nothing is escalated; "No matching attempts" with Reset filters when a filter matches nothing.
2. Click an item to open the review drawer: Trust /100, signal counts, Raw /100, a moderation banner, snapshot thumbnails, Webcam and Screen evidence videos ("Stitching ... snapshots into a video..."), signals, the Candidate's statement (appeal) and case history.
3. Verdict buttons depend on the candidate's state: not moderated: Approve, Uphold, Suspend, Ban, Reset score, Reset attempt, Override score. Suspended: Approve, Uphold, Ban, Reset score, Reset attempt, Override score, Lift. Banned: Approve, Uphold, Lift.
4. Each action opens an inline confirm that requires a reason (1 to 500 characters). Suspend takes 1-365 days (default 7); Override takes a score from 0 to 100 (default 50). Uphold note can be up to 2000 characters.
5. What each does:
   - Uphold: records the decision and keeps the Trust Score; the score is unchanged.
   - Approve (and the Overturn decision): sets the Trust Score back to 100; it does not change the final score or certification. Use Override score to restore a score.
   - Suspend or Ban: the user's account is suspended and logged out of all devices. A banned candidate accepts only Lift or Approve; a suspended one cannot be suspended again.
   - Lift: reactivates the account (error if nothing is active).
   - Reset score: sets raw, adjusted and final scores to 0. Reset attempt: clears the scores and marks the attempt abandoned (it no longer counts). Override score: sets all three scores to your value and reopens an abandoned attempt.
   - Each of these recomputes the skill's certification; if no completed attempt reaches the bar, the certification is removed and an assessment-sourced skill reverts to self-reported or is removed.
6. Moderation actions (Suspend, Ban, Reset, Override) do not close the item: it stays "Needs review" until Uphold or Approve. A decided item cannot be decided again (error "already adjudicated"); after a decision the UI offers only Lift when moderation is active.
7. A resolved item reads "Cleared. Trust Score restored to 100/100." or "Upheld. Trust Score {n}/100 stands."
8. Toasts: "Penalty upheld for {name}", "{Label} - {name}"; failures show the message.
9. The candidate is not notified of escalation, decisions or moderation. Admin actions are logged in a case history, but the page does not record which admin acted (the actor shows as System).
10. An appeal can be filed after the admin has decided; it is not reviewed because the item cannot be re-decided.
11. Evidence: choose Webcam or Screen to build a video from the attempt's snapshots; with no snapshots there is nothing to show.

---

## Rules and limits

- 3 completed attempts per skill, all papers combined; voice attempts share the same 3. No cooldown between attempts.
- A job assessment (hirer test) is sat once.
- Certification bar: technical 0 (any completed attempt), non-technical 33. Level: Expert above 75, Intermediate 35-75, Beginner below 35. Interview ready: final score 50 or more.
- A better retake raises your certification; a worse one never lowers it.
- Rank is shown only when at least 5 people have taken the skill.
- Test languages: English, Hindi, Kannada, Tamil, Telugu; fixed at first start.
- 3 resumes per test. A resume within 60 seconds of your last action is free. The clock keeps running while you are away.
- Non-technical clock starts at your first saved answer (voice: when the voice session opens); the free time before the clock starts is at most 15 minutes for MCQ and about 2 minutes for voice.
- Technical tests: web only, one screen, camera and entire-screen share required. Phones that cannot share a screen cannot start proctored tests.
- Trust Score = 100 minus signal points (HIGH 10, ELEVATED 5, LOW 1). Final score is reduced by floor((100 - Trust Score) / 10) points.
- Two or more signals, or an identity mismatch, send the attempt to the admin Penalty Queue. No signal ends a test. An admin decides every penalty, suspension and ban.
- Appeal: one per attempt, reason category plus 20 to 500 characters, no deadline, response "within 2 business days".
- Recordings and snapshots are for review only; camera video is removed within the retention window (voice recordings 90 days).
- Assessment AI features (question generation, answer grading, voice examiner, translation) do not charge credits.
- Admin limits: technical duration 15 min to 3 h in 15-min steps; non-technical 5-60 min in 5-min steps; Suspend 1-365 days; Override 0-100; image 5 MB, video 50 MB.

## Common problems

| Symptom | Why | What to do |
|---|---|---|
| "Use a laptop or desktop" instead of Start | Your browser cannot share its screen (most phone browsers) | Open the site on a laptop or desktop; no attempt was spent |
| Start is greyed out on the camera setup screen | Face not ready, window/tab shared instead of the entire screen, second display connected, or attestation not ticked | Centre your face alone in frame, share Entire Screen (not a window or tab), unplug or disable the second display, tick the box |
| "Window/tab sharing is not accepted" / "Please share your entire screen, not a window or tab, to continue." | You picked a window or tab | Click Retry / Share Screen and choose Entire Screen |
| "Screen sharing is required to continue the exam. Please share your screen again." | Screen share stopped | Click `Resume Screen Sharing` and share the entire screen |
| Camera card says blocked, missing, busy or failed | Browser permission denied or another app is using the camera | Allow the camera in the browser, close other apps using it, click Try again |
| Setup model fails and Start is disabled with no message | The face-detection model could not load | Reload, check connection, try another network |
| "No active session" / "No active exam session found." | The session was cleared (closed tab, restarted) | Click Go to Assessment and use `Resume test` |
| "This test is not open" (app) | App restarted or link opened without the session | Tap Back to assessments, then Resume test |
| "All attempts for this skill have been used." | 3 completed attempts used | No further retakes; your best result stands |
| "No resumes left for this test" | You used 3 resumes | The test can no longer be reopened; it will finish at the deadline |
| "This test's time window has closed" | Past the deadline | Start a new attempt if you have attempts left |
| "Another test is already in progress. Refresh this page, then resume it." | An attempt is already running for that paper | Refresh and click Resume test |
| "Too many requests. Try again shortly." | Too many starts in a short time | Wait a moment and retry |
| "Voice tests are unavailable right now. Try again in a few minutes." | The voice service could not start | Retry later; MCQ may be offered instead |
| "Test coming soon" / "No test yet" | No test has been published for that skill | Choose another skill; check back later |
| Examiner connection dropped | Network or session problem | Wait for the automatic retry (up to 3 times) or click Retry / Try again; answers so far are saved and the clock keeps running |
| "I can't hear anything. Check your microphone." | Microphone is muted or not picking up speech | Check the mic and browser permission; you can type your answer |
| "Microphone stopped" | The browser ended the microphone (often when the computer is busy) | Close other apps and tabs, reload, click Retry microphone |
| Amber outline and noise icon on your camera tile | Steady background noise | Move somewhere quiet; it is a warning only and does not change your score |
| A violation dialog appeared but I did nothing wrong | A check misread a pose, light or object | Click Return to Exam; if your score dropped, appeal from the result page |
| "A proctoring check could not start..." | A browser model failed to load | Continue; the remaining checks still run |
| "A proctoring signal could not be recorded..." | The server refused a signal | Continue; it has been logged for review |
| Score is lower than my answers suggest | Proctoring signals reduced your Trust Score | Open the result for the points removed and use `Appeal violations` |
| Cannot appeal | No signals and no score gap, or you already appealed | Nothing to appeal, or one appeal per attempt; a second returns an error |
| Appeal shows "outcome" but I never appealed | Admin decided the item | Normal; the status follows the admin decision |
| Skill cannot be removed | It has been tested or is in progress | Only untested skills you added yourself can be removed |
| "Responses unavailable" (hirer) | The attempt is not for your organization or the link is wrong | Re-open it from the Candidate's result in the leaderboard |
| "Question generation is unavailable right now..." (hirer) | The AI service did not answer | Try again in a minute, or add questions by hand or CSV |
| "Too many generations in a minute..." (hirer) | More than 10 AI requests per minute | Wait a minute and retry |
| "Publish was blocked" (admin) | The paper is missing sections, enough questions per band, a pool, or key points | Read the message and fix the blockers listed under "Before you publish" |
| "Another ... paper for this skill is already active..." (admin) | Only one active paper per skill and mode | Retire the current one, then publish |
| Item stays "Needs review" after Suspend/Reset (admin) | Moderation actions do not close the item | Click Uphold or Approve to close it |
