# Learning and Courses

HI Hub Learning is a course library. HI Hub staff (Admin) build courses out of modules, lessons and quizzes, and every course ends with one graded "grand assessment". Candidates browse, enroll (or buy), learn module by module, take quizzes, and earn a certificate by passing the grand assessment. Some courses are free to everyone; others are restricted and only open to people HI Hub, a Hirer, a Vendor or an Institution has given them to.

## Contents

- Key ideas
- Candidate (web): find a course, enroll or buy, learn, quizzes, voice tests, grand assessment, restart, certificate, ratings, Language courses
- Candidate (mobile app): differences
- Hirer: give courses to hired candidates
- Vendor: give courses to employees
- Institution: give courses to students
- Admin: build, publish, set access, see enrollments
- AI features
- Rules and limits
- Common problems

## Key ideas

- A course has modules. A module has lessons (a video or a reader document) and zero or more module quizzes. The course ends with one grand assessment.
- A course is either open to everyone ("Free" / Open to all) or "Restricted" (only people who were given access can see and open it). A course can also carry a price (paid course); price and access are independent.
- Candidates must be enrolled (started) before lessons, quizzes and notes work.
- Modules open in order. The next module opens as soon as the lessons of the current one are done; a module quiz does not hold it back.
- The grand assessment opens only when every module is done. Passing it issues the certificate.
- Voice quizzes and the grand assessment can be spoken tests with an AI examiner (see AI features).
- Learning is for Candidates. Hirers, Vendors and Institutions only manage who in their own organization gets restricted courses. Only Admin builds courses.

## Candidate (web)

Sidebar: LEARNING section, then "Courses" (`/candidate/courses`). A represented candidate (one an agency represents) still sees Courses.

### Browse and search the catalog

1. Open "Courses". The page shows the header, a "Sale is live" banner and an "On sale" row only while some course has a live offer, a "Build a learning path" banner (Beta, information only, no action), then "All courses" with a Filters panel beside it.
2. Use the Filters panel (on a phone, a "Filters" button opens a bottom sheet; "Show courses" closes it):
   - Search box (searches as you type).
   - Learning status: "All courses", "In progress", "Saved", "Certificates", each with a count.
   - Level and Job role (radio choices, with "Any").
   - Popular topics (skills, checkboxes; "Show more" for the rest).
   - "Clear all" resets everything.
3. Courses show 24 per page (you can change to 48 or 96). Each card shows a badge (In progress with a percent, Saved or Completed), title, modules, lessons, learners, skills, duration and level, and two buttons: "View course" and "Start course" (it says "Continue" once started).
4. After every 6th card a wide "Just added" card shows one of the 5 newest courses.
5. A search with no match shows "No course matches ... exactly. These courses are similar." (near-spelling matches) or "No courses match ..." with "Clear all filters".
6. You only see courses you are allowed to open. If you lose access to a restricted course it disappears from all lists.

Empty states: "No courses are available yet", "No courses in progress", "No saved courses", "No certificates yet". A load failure says "Courses could not be loaded" with "Try again".

### Saved, In progress and Certificates

- In the Filters panel, choose "In progress" (started, not yet certified, most recently active first), "Saved" (newest first) or "Certificates" (earned certificates, newest first).
- A certificate card shows "Completed", title, issue date, score, level and certificate number, and "View certificate".
- To save a course, press "Save for later" on its page (or Save on a card). Press again to unsave.
- Today's plan (a short list of your next 3 steps) exists in the system but the web Courses page does not show it any more.
- An email or notification link with `?certificate=<id>` opens that certificate straight away.

### Open a course page

`/candidate/courses/:id`

- You see job-role badges, title, description, instructor (tutor name), level, lessons, total duration, rating (or "Not rated yet"), learners, "What you will learn" and "Skills you will gain", the curriculum, the Grand assessment card, reviews and up to 4 related courses.
- Main button, depending on where you are: "Enroll for free" (before enrolling), "Start course" (first visit), "Continue course", "Start grand assessment" (when it is open), or a "Course complete" badge once the certificate exists.
- The sidebar shows "Your progress" and "Up next" once started, and "Your certificate" (Earned with "Download certificate", or Locked with your percent).
- Before you enroll, curriculum rows show a lock and cannot be opened. Locked modules also show a lock.

### Enroll (free course)

1. Open the course and press "Enroll for free" (or "Start learning" in the sidebar).
2. A message says "You are enrolled in <title>." If it fails: "You could not be enrolled. Try again."

### Buy a paid course (web only)

1. A paid course you have not bought shows its price (GST included) and the button "Buy course" instead of "Enroll for free". Cards show the price too. A live offer shows a discounted price and a ribbon; the offer price is charged if you start paying while the offer is live.
2. Press "Buy course". Checkout (`/candidate/courses/:id/checkout`) shows the course, the price, "One payment, GST included." and a card form with "Pay now".
3. On success you see "Payment received. Your course is open." and the course opens; you are enrolled automatically.
4. If a card is declined at once, you stay on checkout with the error and can try another card. If the payment fails you return to the course with "Payment failed"; if you go back you see "Payment cancelled" (both with "Dismiss").
5. Your purchases are listed in Settings, Purchases tab (`/candidate/settings?tab=purchases`): course, date, amount, Paid or Refunded, and "View receipt". Empty: "No course purchases yet."
6. A refund (even partial) or a lost dispute closes your access to the bought course, but your progress and certificates stay.
7. If you were already enrolled before HI Hub put a price on a free course, you keep free access. Admin or organization grants never open a paid course; only buying does.

If you try to use a paid course you have not bought, you are told a purchase is required. If you try to buy a free course or one that is already open, you are sent back to the course with a message.

### Learn: modules and the lesson player

`/candidate/courses/:id/lessons/:lessonId`

1. Open a lesson from the curriculum, "Start course" or "Continue course".
2. Videos: an uploaded video plays in a 16:9 player; a YouTube link plays in an embedded player; any other web link loads in a frame with an "Open lesson" link under it (for sites that refuse to be embedded). A lesson with nothing in it says "This lesson has no content yet."
3. Readers: shown in a framed viewer. On a phone a PDF shows "Open the PDF" and "Download the PDF" instead.
4. Tabs beside the lesson:
   - Notes (video lessons): add a note at the current time, edit, delete. Empty: "No notes yet".
   - Transcript: pick a language (English first, if uploaded). "Transcript not available in this language." or "No transcript is available for this lesson." when missing.
5. The module list sits beside the player and shows your progress.
6. Buttons: "Continue" (marks the lesson done and goes to the next step), "Skip for now" (also marks it done; if the next step is a quiz it jumps past the quiz), and "Back" (goes to the previous step, completes nothing). Continue and Skip are available from the moment the lesson opens. The page does not check how much of the video you watched.
7. Order of steps: each module's lessons, then each of its quizzes, then the grand assessment once open. On the last step "Up next" says "Back to the course" with "Finish".
8. On the web the video position is not saved; reopening a video starts it from the beginning.
9. A lesson link stops streaming after about 6 hours open; reload the page.

Progress: percent = steps done out of steps (lessons plus graded quizzes). A module is Done when all lessons are done and every graded quiz is complete (passed, or all attempts used). A practice quiz never blocks anything. The course is marked complete once every module is Done.

### Module quizzes

1. On the course page (or lesson page) press a quiz row. A "Start assessment" drawer shows the name, "N questions · Attempt k of n", the "Before you start" rules, and "Cancel" / "Start assessment". A blocked quiz shows the reason (locked module, no attempts left) and only "Cancel". You can also open a quiz with `?quiz=<id>`.
2. Status marks on a quiz row: green tick passed; yellow taken, not passed, attempts left; red not passed and none left; empty before the first try.
3. Multiple-choice test screen: one question at a time with a progress bar, a countdown if timed, "Previous" and "Next". Your choice saves immediately ("Your answer could not be saved. Try again." if not). Question order is shuffled for every attempt.
4. From the last question choose submit: "Submit this test?" shows how many you answered; "Cancel" or "Submit test". At zero seconds the test submits by itself with what you answered and counts as an attempt.
5. If submitting fails: "Your assessment could not be submitted. Try again." Your answers are kept.
6. Result: score ring, Passed or Not passed, correct answers, time, marks and pass mark, and a per-question analysis (wrong ones first). The "How your score was made" card shows points per question and any "Integrity adjustment". The correct answer and explanation appear only after the last allowed attempt that you did not pass (when attempts are limited).
7. Buttons: "Try again" (not passed and attempts left), "Retake" (after a pass, module quizzes only, while attempts remain), "Continue" (next step), or "Back to the course". Past attempts open with `?attempt=<id>`. If the engine result is not recorded yet: "Your result is not ready yet" with "Try again".
8. A quiz with practice kind shows a "Practice" badge and never blocks the next module.
9. If the pass mark was changed after your attempt, the result warns "The pass mark is now <live>%. This attempt was graded at <frozen>%..." and your verdict stays as graded.
10. When every attempt is used: "You have used every attempt. Contact support to get another." Support can add attempts by hand. There is no waiting time between attempts.
11. Multiple-choice quizzes without pictures or videos run on the HI Hub assessment engine with a camera and proctoring; each proctoring problem lowers the score slightly (one point per 10 Trust Score points lost, never below 15; a clean perfect score shows as 95 to 97). Quizzes that contain question or option media run on the normal course screen.
12. Upload-style quizzes (image or video answers) cannot be taken today.

### Voice assessments (spoken tests)

Used for voice module quizzes and voice grand assessments (web `/candidate/courses/:id/assessments/:assessmentId`).

1. Open the quiz; the ready screen lists what to expect (time limit, pass mark, how checks score, attempts left, camera stays on) and a note to be in a silent room.
2. Allow the camera and microphone. "Start assessment" stays off until the camera is on and the system has heard you. If the card lets you choose your language, pick it (it also becomes your site language); otherwise it says "You answer in <language>."
3. Press "Start assessment". The test opens full screen and an AI examiner talks to you. You see the time left (amber in the last minute), the chat, the brief card and your camera. "AI can make mistakes." appears under the conversation.
4. You cannot talk over the examiner; your microphone sends nothing while it speaks. If you stay silent for 20 seconds the examiner asks "Are you still there? We can skip this one if you like."; after 20 more seconds it moves on. You can ask to skip at any time. A skipped check just earns no points.
5. Noise: steady background noise shows an amber warning on your camera tile. It is a warning only.
6. Camera or focus warnings open a dialog ("Warning n", "The call carries on. Warnings can lower your score."); returning restores full screen.
7. If the connection drops, the call reconnects up to 3 times. After that, or at the time limit, your recording is sent for grading ("Grading your answers. This can take up to a minute.").
8. Leaving with navigation asks "Leave the voice assessment?"; confirming ends it with a score of 0 and uses one attempt. Closing the tab leaves it open while the timer runs.
9. The test clock starts when the live voice first connects, not when you press Start (up to 2 minutes of start-up are free).
10. Result: score, pass mark, Passed or Not passed, attempts used and left, each check with bar, reason and quotes from what you said, strengths, practice points, and the certificate once issued. "Play report aloud" reads the report (up to 20 times a day per attempt). "Try again" returns to the microphone check.
11. Problem messages: a grading failure shows "Try again" (re-sends the same recording); if nothing was heard the message says your browser stopped the microphone, often because the computer is busy, and "Start again" restarts the call; an ended attempt shows its closed message with "Back to the course".
12. Voice tests in Japanese cannot start yet: "Voice tests in Japanese are not available yet, so this test cannot start for now."
13. A passed module voice test cannot be retaken ("You already passed this assessment, so it cannot be retaken."). A passed grand assessment can never be retaken.

### Grand assessment and certificate

1. The Grand assessment card on the course page shows Locked, Open or Passed, the question count (or Voice), time limit, pass mark and attempts left (or "Unlimited attempts"). It is Open only after every module is done.
2. Press "Start grand assessment". After at least one attempt, "View last result" shows. A grand assessment report shows only the score per module, never the answers.
3. When you pass, the certificate is issued at once, you see a success message and "View certificate".
4. The certificate (modal) says "Certificate of Completion", "Certified by HI Hub", your name, the course, date awarded, certificate ID (form `HIH-XXXX-XXXX`) and skills. Press "Download certificate" for a PDF named `certificate-<number>.pdf`. If it fails: "Try again". Certificates stay readable even if the course is later unpublished or you lose access. They are never revoked.
5. Course certificates also appear on your profile and to Hirers (see the profile guide (`03-profiles-and-organizations.md`)).

### Restart after the last failed grand attempt

- If the grand assessment has a limited number of attempts and you fail the last one, a multiple-choice grand assessment asks "Restart this course?" with "Not now" and "Restart course".
- "Restart course" archives your attempts, clears lesson completion, sends you back to module 1 at 0% and gives you all attempts again. Enrollment, notes and reviews stay. If it fails: "We could not restart the course. Try again."
- "Not now" keeps everything; the question comes back next time you open the result (a reload asks again). Nothing restarts by itself.
- Grand assessments with unlimited attempts never ask for a restart.
- On the web, a voice grand assessment has no restart: you retake while attempts are left; when all are used you see "You have used every attempt. Contact support to get another."

### Rate and review

1. At the bottom of the course page, in Reviews, choose 1 to 5 stars and add an optional comment (up to 1000 characters).
2. After posting you see "Edit review" and "Delete review". Errors: "We couldn't post your review. Try again." or "We couldn't delete your review. Try again."
3. You must have enrolled first: otherwise "Enroll to rate this course and share a review."
4. Reviews appear immediately with your first name and last initial and profile title. There is no moderation or report option for reviews.

### Language-learning courses (web only)

- A Language-learning course (Japanese today) can contain an "AI adaptive learning" lesson (shown as "AI tutor") and a Language quiz.
- AI tutor lesson: before it starts you see the goal, six short instruction tiles and the sidebar tutor "Kenji" ("Your AI tutor · Not started"). Test your microphone (records 3 seconds and plays them back, "Try again" if blocked), then press the full-width "Start". The lesson runs full width with a status line (Listening, Speaking, Hearing you, Checking, Correct, Try again and so on), the target, "You said", "Heard as", and attempts. "View instructions" explains it; "End" asks "End lesson early?" with "Keep practising" and "End & save progress". "Repeat" replays the last line.
- Each item is mastered by saying it correctly the required number of times in a row; after repeated misses it is set aside for later ("queued") and marked weak. The lesson counts as done only when the session ends with the goal met (every item mastered or marked weak); it cannot be marked done by hand. Weak items are revisited in your next tutor session in that course.
- Lesson report: summary (if it could be written, otherwise "The tutor summary could not be written. Your recorded results are below."), attempts recorded, items mastered, status Complete or Incomplete, coaching notes and your sound check per item.
- Language quiz: an AI examiner asks spoken items; each scores 0, 1 or 2, with no feedback during the test. "Next question" skips an item (skipped ones come back after the rest). "End" asks "End quiz early?" with "Keep answering" and "End & submit" (unanswered items score 0). The report lists each item, "Heard as" and score; the expected answer and feedback show only when answers are revealed. Pass mark, attempts and the grand assessment follow the usual quiz rules.
- A session resumes if you reopen the same lesson. Audio is never stored.
- If the tutor service is unavailable it says so; try again later.

## Candidate (mobile app)

The app is candidate-only. Learning is under `/learning` with three tabs: Discover, Courses, My learning (chips: In progress, Completed, Certificates, Saved, with counts).

1. Discover: search bar, "Continue learning" carousel (cover, rating, percent, next step), "Recommended for you" (if empty: "No recommendations yet" and "Add skills to profile"), "Top skills in 2026" (tap a skill to search) and a beginner carousel.
2. Courses tab: search, Filters (All, Technical or Non-technical, role, skill, one level), sort, chips and an endless list. Search is also at `/learning/search`.
3. "Saved courses" in the header opens My learning on Saved. Pull down to refresh on the home tabs.
4. Course screen: cover, title, level, rating, learners, curriculum (done, current or locked), the button Enroll, Start or Continue, bookmark, Share (shares the course web link that opens the app) and a review sheet to rate, edit and delete.
5. Module screen: lists lessons (for example `2.1 · 9 min`) and quizzes. Finishing the last lesson opens the next module's first lesson, or returns here; it never starts a quiz by itself.
6. Lesson screen: video (position saved and resumed) or reading (Mark as read unlocks after reaching the end), Notes (add and list only; no edit or delete on mobile), Transcript (highlights the current line; tapping does not seek). "Continue" completes the lesson.
7. Quizzes: native multiple-choice with one question at a time; leaving asks "Stay" or "Leave" (the attempt stays open). Voice quizzes run with microphone and camera checks, a chime check, and the same examiner flow as the web; a language chip can switch language on a card that allows it. Upload and fill-in quizzes have no app screen.
8. Grand assessment intro (`/learning/courses/:courseId/grand`): rules, attempts, pass mark, "Complete N modules" lock banner, "Start assessment" or "Start attempt n", "View last result".
9. Certificate screen: the same certificate as the web, "Download PDF" (saves; "Certificate PDF saved."), Share (shares the PDF) and "Add to LinkedIn".
10. The app never shows a price or a buy button. A paid course you have not bought says "Buy this course on the HI Hub website." in place of Enroll. A course you bought on the web opens in the app: enrolled shows "Continue"; not yet enrolled shows "Purchased" with "Enroll".
11. The app asks "Restart course" / "Not now" after the last failed limited grand attempt, but currently the restart does not actually run: the result says the course restarts from module 1 while nothing changes and attempts are used up. Contact support for more attempts.
12. Lost access: the app shows a plain message ("You do not have access to this course") instead of the web's dedicated panel.
13. Language-learning courses (AI tutor, Language quizzes) are web only for now.

## Hirer

Give courses to candidates you have hired. Sidebar: HIRES, "Course access" (`/hirer/course-access`). Needs the Courses module on your plan; otherwise you see an upgrade panel.

1. Open "Course access". The list shows Course, Type, Level, Access (Free or Restricted) and the number of your candidates who hold it. Search with "Search courses"; page sizes 25, 50, 100.
2. Only restricted courses HI Hub shared with your organization can be managed. Free courses have no action; clicking a row does nothing.
3. On a restricted course open the actions menu and choose "Manage access". A drawer "Course access" opens.
4. The drawer lists your hired candidates (name, email, Access). Search by name or email. Ticked rows already have the course. The Access column reads Added by HI Hub, Added by your organization, Removed by HI Hub, Removed by your organization, or No access.
5. Tick the people who should have it, untick to take it away, then press "Save changes" (enabled only when something changed). Message: "Course access saved". The footer shows "N candidates have access".
6. Who counts as hired: candidates with a signed contract at the Hired stage on one of your jobs. Access stops when the contract is revoked or the candidate leaves the Hired stage. No hires yet: "No hired candidates yet. Candidates appear here once their contract is signed."
7. Saving sends changes in batches of 200. If a batch fails, earlier batches stay applied and Save changes stays enabled.
8. Taking access away removes only your organization's grant; access from HI Hub by name or other organizations stays. After you edit a course HI Hub had set for "everyone", candidates you hire later are not added automatically.
9. The locale also shows a "Progress" tab label in this drawer; Hirers do not have a progress view in the current spec.

## Vendor

Sidebar entry "Courses" (`/vendor/courses`). Employees means your agency's currently engaged employees.

1. The list shows Course (tagged Free or Restricted), Type, Level and Candidates. Search courses; pages of 25, 50 or 100. Empty: "No courses are shared with your organization yet." (Courses appear when HI Hub shares them.)
2. Press a course row to open the drawer "Course access". A free course says "Open to every employee" and needs no rules. If HI Hub stopped sharing it: "This course is no longer shared with your organization."
3. A restricted course has two tabs: "Access" and "Progress".
4. Access tab: a table of employees (checkbox, name, email, Access state). Search by name or email. Footer "N employees selected". Owners and admins tick or untick people and press "Save changes" ("Course access saved"). Ticking every employee saves "everyone"; otherwise the ticked list is saved.
5. Limits: at least one employee must be ticked ("Tick at least one employee to save."); more than 500 ticked gives "Tick 500 employees or fewer, or tick every employee." Other members see disabled checkboxes and "Only owners and admins can change access."
6. Saving replaces your organization's earlier choices, so nobody keeps access that the table does not show. For each person the latest change, by HI Hub or by you, wins.
7. Progress tab: employees who have access with department, "Access through" (HI Hub or Your rule), lessons done of total, status (Not started, In progress, Completed) and last active.

## Institution

Sidebar "Courses" (`/institutions/courses`). Works like the Vendor page, for students.

1. Open a restricted course drawer. Tabs: Access and Progress.
2. Access tab has "Choose by": "Students" or "Groups". Students is a checkbox table of current students (up to 500 ticked, or everyone).
3. Groups shows "Programs", "Departments" and "Batches" pickers. A student must match every kind you pick and any one group within a kind. Students who join a picked group later get the course automatically. Saving with nothing picked says "Pick at least one program, department or batch."
4. Only owners and admins save; other members see a view-only note. A group that is not yours or a person who is not a current student is refused.
5. Progress tab shows students with program, department, batch, access reason, lessons done, status and last active.
6. A student who leaves, or whose status is no longer Registered or Studying, loses the course.
7. Free courses say "Open to every student".

## Admin

Admin menu, Learning, Courses (`/admin/learning/courses`; `/admin/learning` redirects here). Job Roles are under Catalogs.

### Course list

- Columns: Course, Type, Level, Roles, Skills, Modules, Status (Published, Draft, or "Draft · no modules"). Search by title; filters Type, Level, Status. 25, 50, 100 per page. Sorting only reorders the page shown.
- Row actions: Edit, publish toggle, Delete, View enrollments.
- Delete asks to confirm; "Course has modules or certifications - remove them first" if any module, certificate or attempt exists.

### Create or edit a course

`/admin/learning/courses/new` and `/admin/learning/courses/:courseId/edit`. A stepper shows Course, Modules, Access.

1. Fill title (up to 200), type (Technical, Non-technical or Language learning), level, description (up to 10000), at least one learning outcome (one per line, up to 500 characters each), at least one job role, at least one skill, an uploaded thumbnail, the tutor name, and an optional Price in rupees (GST included, from 1 to 100000; empty means free). A Language-learning course needs a Language and has no job roles or skills.
2. Save. A new course starts as a draft, open to all, unpublished. A duplicate title says "A course with this title already exists".
3. Modules, grand assessment and Publish sections appear once the course exists.
4. A published course is read-only ("This course is published. Move it to draft (Unpublish) to make changes.") including price. Change content only while unpublished. The type cannot change to or from Language learning once modules exist.
5. A draft without access set shows a banner with "Configure access".

### Modules, lessons and quizzes

`/admin/learning/courses/:courseId/modules/new` and `.../modules/:moduleId/edit`

1. Add a module: title (up to 200), description, expected minutes 1 to 10080 ("Duration must be between 1 and 10080 minutes"). It stays on the edit view ("Module ... added - add content below").
2. Reorder modules with the move up and down arrows. Delete a module: refused if candidates have progress ("Candidates have progress on this module - cannot delete").
3. Add lessons (only after the module exists): upload a video (MP4, WebM or MOV up to 2 GB), upload a reader file (PDF, Word or PowerPoint, 50 MB), or give an https link. Transcripts upload per language (up to 6; `.vtt`, `.srt`, `.txt`, 2 MB each), "Transcript upload failed. Use .vtt, .srt or .txt under 2 MB." Deleting a lesson removes the progress candidates have on it.
4. Add quizzes in the Assessments section. Fields: name, type (multiple choice, voice, and in Language courses a Language quiz), Graded or Practice, pass mark 1 to 100, time limit 1 to 600 minutes, max attempts 1 to 20 (leave empty for unlimited). Errors: "Name the assessment", "Pass % must be between 1 and 100", "Time limit must be between 1 and 600 minutes", "Max attempts must be between 1 and 20".
5. Multiple-choice questions need a question, exactly 4 options and one correct option ("Question n: exactly 4 options are required"), up to 500 questions. Bulk import from a CSV (up to 200 questions, 5 MB; columns stem, option_a to option_d, correct, explanation, media type, media URL); skipped rows are named. Question type is locked once questions exist.
6. A quiz with candidate attempts cannot be deleted.
7. Voice quiz: write a description of the assessment (20 to 4000 characters), optionally tick the lessons toggle, press "Build examiner" (see AI features), read the card, and save. Saving needs a built card, weights totalling 100 and a time limit of 2 to 10 minutes ("Build the examiner before saving").
8. Language courses: add AI adaptive learning lessons (goal, 1 to 30 target items, mastery rule) and Language quizzes (1 to 20 spoken items). Both can be filled by importing a JSON file (use "JSON template"); errors name the item and field and change nothing; nothing saves until you press Save.

### Grand assessment

In the course editor, "Grand assessment" holds the one graded final test (multiple choice or voice, and Language in Language courses). It needs at least one module. Set Max attempts if you want the restart path (unlimited never restarts). It is locked while the course is published.

### Access

`/admin/learning/courses/:courseId/access`

1. Choose "Open to all" or "Restricted". Open to all can be saved at once.
2. Restricted needs at least one complete rule:
   - Organization rule: pick a verified organization and face (Institution, Vendor or Hirer), then scope: all, pick specific candidates, or by program, batch or department.
   - Region rule: 2-letter country, optional state and city, optionally a candidate subset.
   - Standalone rule: all candidates with no organization, or pick specific candidates.
3. "Save" shows "Course access saved" and allows publishing. Crossing out a candidate under an organization rule removes only that organization's access for them; the organization's table then shows "Removed by HI Hub". Picking them again clears it. Progress and certificates are kept.
4. The spec disagrees on whether this page can be edited after publishing (one rule says edits reach learners at once even when published; the page itself shows a disabled banner on published courses). If you cannot edit, unpublish first.
5. Access grants for region and standalone rules are a snapshot at save time; someone who joins later gets access only after you save again.

### Publish and unpublish

- "Publish" needs: at least one module; access saved once; a saved graded grand assessment. The editor also expects a publishable item in a module. Messages: "Configure course accessibility before publishing", "Create the graded grand assessment before publishing".
- "Unpublish" hides the course from learners at once; their progress stays. Published learners who already started see "This course is no longer published" with their progress and certificate kept.

### Sale offers

On a paid course Admin can set one sale offer: a whole percent from 5 to 90 between a start and an end date and time; it can be set while published and stopped. A free course cannot have one. Removing the price stops the offer. During the offer, the course costs the list price minus the percent, rounded down to a whole rupee (never under 1).

### Enrollments

Row action "View enrollments" opens a panel: search by name or email, filters for status (Not started, In progress, Completed) and source (HI Hub or organization), progress, current module, certificate and grand score. It can open a candidate's course list. Per-candidate module quiz scores are not shown yet; only the grand score. Finance, Course purchases shows paid course purchases.

## AI features

All of these are free to the user; no credits are charged.

- Voice examiner (Candidates): a live AI voice examiner runs voice quizzes. It asks the checks on the card, one at a time, follows up, and ends when every check is covered. Grading scores each check 0 to 4, only counting quotes it can prove you said, then weights the checks. Integrity flags are stored but do not change your score. Warnings from the camera can lower the score slightly. Cards can speak English (India), Hindi, Kannada, Telugu, Tamil, Bengali or a fixed language; the app can switch language mid-call when you clearly ask and confirm. The result can be read aloud (20 times a day per attempt).
- Examiner builder (Admin): "Build examiner" turns the Admin's description into an examiner card (role, scenario, opening line, language, 1 to 6 checks with weights totalling 100, must-ask, avoid, lesson facts). The card is read-only; to change it, edit the description and build again (the card turns stale and cannot be saved until rebuilt). Up to 10 builds a minute. Failure: "Examiner build failed" or "Examiner builder is unavailable, try again".
- AI tutor (Language-learning courses, web): described above; it listens, checks the words, checks pronunciation from audio, speaks, and writes a lesson summary. If a provider is down the session says it is unavailable.
- Voice recordings of course voice tests are kept for up to 90 days (sooner on retake or account deletion). Tutor audio is never stored.

## Rules and limits

- Enroll before anything else: lessons, quizzes and notes need enrollment.
- Modules open in order; a locked module cannot be opened by link either.
- Notes: video lessons only, up to 2000 characters, up to 500 per lesson.
- Review: rating 1 to 5, comment up to 1000 characters, one review per candidate per course.
- Catalog search up to 100 characters; 24, 48 or 96 courses per page.
- Quiz pass mark 1 to 100; time limit 1 to 600 minutes; max attempts 1 to 20 or unlimited; up to 500 questions; CSV import up to 200 questions.
- Voice quiz time limit is 2 to 10 minutes.
- Voice reconnects: up to 3 per call. Report read aloud: 20 per day per attempt.
- Module quiz answers are revealed only after your last allowed attempt that you did not pass.
- A passed grand assessment cannot be retaken; a passed module voice test cannot be retaken; a passed multiple-choice module quiz can be retaken while attempts remain and stays passed.
- The grand assessment opens only when every module is done.
- Certificates are never revoked and stay after unpublishing or losing access.
- A course price can only be changed while the course is unpublished; price range 1 to 100000 rupees.
- Organization access tables save up to 500 named people or "everyone".
- Hirer access: 1 to 200 candidates per batch, only your hired candidates.
- Only organization owners and admins can change course access for Vendors and Institutions.
- Course notifications (Learning category): access given, all modules done (grand assessment open), certificate earned, and 7 days idle. A failed attempt, a restart or a lost access sends nothing.
- Deleting your account removes your certificates, attempts, notes and progress.
- A published course is read-only for content.

## Common problems

| Symptom | Why | What to do |
|---|---|---|
| "You no longer have access to this course." with "Back to courses" | Your access to a restricted course ended (left the college, engagement ended, contract revoked, or the grant was removed) | Ask the organization or HI Hub to give it again. Your progress and certificates are kept. |
| "This course is no longer published" | HI Hub unpublished a course you started | Wait for it to return; your progress and certificate are kept. |
| Course missing from the list | It is restricted and you have no access, or it was unpublished | Ask your organization or support; check the Saved filter was not hiding it. |
| Lessons are locked / a lock icon | You have not enrolled, or the previous module's lessons are not done | Press "Enroll for free" or finish the earlier module's lessons. |
| "Buy course" shown, or "purchase required" | It is a paid course you have not bought | Buy it on the website. The app cannot sell courses. |
| App says "Buy this course on the HI Hub website." | Paid course not bought | Buy on the web, then it shows in the app as "Purchased". |
| "Payment failed" / "Payment cancelled" | The card was declined, the payment failed, or you went back | Try Buy course again with another card. You are not charged without a confirmed payment. |
| Paid but course not open | Payment confirmation can take a short time | Wait a few minutes and reload; if it stays locked, contact support. |
| Start grand assessment is not available | A module is not done yet, you passed already, or no attempts remain | Finish all modules; if all attempts are used, contact support to get another. |
| "You have used every attempt. Contact support to get another." | Attempt limit reached | Contact support; they can add attempts. |
| Do not see correct answers after a failed quiz | Answers are revealed only after the last allowed attempt | Use remaining attempts; answers appear after the last one. |
| "Your result is not ready yet" | The engine has not recorded the result | Press "Try again" after a moment. |
| Voice test: "Start assessment" stays off | Camera not on or microphone not heard | Allow camera and microphone, speak a few words. |
| Voice test: "Your browser stopped your microphone..." | Nothing was heard, often a busy computer | Close other apps and tabs, reload, press "Start again". |
| Voice test grading error with "Try again" | Grading was busy or timed out | Press "Try again"; the recording is re-sent. |
| "Voice tests in Japanese are not available yet..." | Japanese voice cards are not supported yet | Contact support or try another quiz. |
| Restart dialog does not appear for a voice grand assessment (web) | Web voice results offer no restart | Retake while attempts remain; contact support when all are used. |
| App says the course restarts but nothing changes | Known app problem; the restart call is not made | Contact support for more attempts, or use the web for multiple-choice grand assessments. |
| Video stops playing after a long time | The video link expires after about 6 hours | Reload the lesson page. |
| Video starts from the beginning on the web | The web does not save video position (the app does) | Use the seek bar or the app. |
| Cannot edit or delete notes in the app | The app can only add and list notes | Edit notes on the web. |
| Hirer: course has no "Manage access" | The course is free, or not shared with your organization | Only restricted courses HI Hub shared with you can be managed. Ask HI Hub. |
| Hirer: candidate not in the list | Contract not signed or not at Hired stage | Finish the hire; the candidate then appears. |
| Vendor/Institution: "Tick 500 employees or fewer, or tick every employee." | Over 500 ticked | Tick fewer, or tick everyone. |
| Vendor/Institution: checkboxes disabled | You are not an owner or admin | Ask an owner or admin to save the change. |
| Admin: cannot publish | No module, access not saved, or no saved graded grand assessment | Add a module, open Access and save, create the grand assessment. |
| Admin: "Course has modules or certifications - remove them first" | The course is in use | Unpublish instead, or remove content that has no candidate activity. |
| Admin: "Candidates have progress on this module - cannot delete" | Someone has progress or attempts there | Keep the module. |
| Admin: Build examiner is off | The description is under 20 characters | Write at least 20 characters. |
| Admin: course form disabled | The course is published | Unpublish, edit, republish. |
