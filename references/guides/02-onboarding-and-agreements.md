# Onboarding and agreements

This module covers everything between "the account exists" and "the account can use its portal". Candidates finish a profile wizard (web and mobile app), including a voice-guided setup and a spoken Personality Test, and sign the Terms and Conditions. Hirers, vendors and institutions verify their organization, sign an agreement and wait for HI Hub staff approval. Invites, join links, team management and the admin Agreements workspace also live here.

Out of scope here: sign-up, OTP, sign-in, password recovery and face switching (module 01); organization document AI and profile pages (module 03); proctoring detail (module 06); per-job SoW and contracts (module 08); admin approval of organizations and the admin Invites page (module 17); institution join-link creation (module 13); credits (module 11); notification preferences (module 16).

## Contents

- Quick facts: the "Terms and Conditions" name, who signs what and when
- Candidate
  - How onboarding is entered, resumed and finished
  - Web wizard, step by step (`/signup/onboarding`)
  - Voice-guided setup (web and app)
  - Personality Test (step 5, and later from the profile)
  - App wizard (`/onboarding`)
  - Accepting a candidate invite (`/invite/...`)
  - Joining an institution by QR link (`/join/:token`)
  - Re-signing updated Terms and Conditions (`/agreement`)
- Hirer
  - Organization onboarding (`/signup/hirer-onboarding`)
  - Waiting for approval (`/pending-approval`)
  - Team members, invites and roles
  - Agreement details page
- Vendor
- Institution
- Admin
  - Agreements workspace (`/admin/agreements`)
  - Invites sent by admins
- Notifications and emails
- AI features (what they do, cost)
- Rules and limits
- Common problems

## Quick facts

- The master agreement (MSA) is shown to users as **Terms and Conditions**. Hirers see it as "Hirer Agreement", vendors as "Vendor Agreement", institutions as "Institution Agreement" (with the line "Please review and accept our standing Affiliation Agreement before completing your setup.").
- Terms and Conditions are signed once, at the last onboarding step, and again only when HI Hub publishes a new version. The SoW (statement of work) is signed per job or offer and is never signed during onboarding.
- Candidates sign individually. For an organization, only the owner signs the first time; invited team members never see the Verify step or the Agreement step and inherit the organization's signature.
- Admins are exempt from signing.
- Signing means ticking the agreement box and typing your name exactly as on your account (capitals and extra spaces do not matter). The name box opens only after the tick.
- The mobile app is candidate-only. Hirer, vendor, institution and admin work happens on the web.
- No AI feature in this module charges AI credits.

---

# Candidate

## How onboarding is entered, resumed and finished

- A new candidate profile starts in the stage Onboarding. Finishing the wizard moves it to Active, sends one welcome email, and makes the profile live.
- On the web, a candidate who is still onboarding is sent to `/signup/onboarding` from every candidate page and after sign-in ("Continue setup"). On the app, sign-in sends an onboarding candidate to `/onboarding`.
- Only finishing the wizard activates the profile. Moving between steps never does.
- The server needs a resume (uploaded and parsed, or produced by the voice guide) to finish. Without one: "A successfully parsed resume is required to complete onboarding".
- Finishing does not technically require the Personality Test or the signature, but the web and app screens gate their own buttons (see below).

Resume after quitting:
- Web: the draft is kept in the browser. It is saved shortly after each change. The agreement tick and typed name are never saved. Each Continue saves the step to the server, so signing in again (even on another device) reopens the wizard at the saved step with skills, education, work, coding handles, social links, About, work preference, location, timezone, salary range and the saved resume already filled; the resume does not have to be uploaded again. Values already typed are kept; only empty fields are filled.
- Web: **Sign out** in the wizard rail clears the local drafts (including the guided-setup draft). There is no sign-out in the rail below the `lg` screen width.
- If the Personality Test is neither completed nor skipped, steps from 5 up are treated as not done and the wizard opens at step 5. While a test attempt is in progress the wizard reopens on the Personality Test.
- App: progress is kept on the phone for 7 days (answers, current page, whether the Personality Test and guided save are done). It is kept after sign-out, ignored if it belongs to another user or is older than 7 days, and cleared after completion.

## Web wizard, step by step (`/signup/onboarding`)

The rail lists nine steps: Resume, Skills, Coding, Education & Experience, Personality Test, Background, Social, Review, Agreement. The rail is hidden on narrow screens. You can click only steps already done or the current one, and the rail is locked while a resume is being parsed. Back appears from step 2. When the server says no signature is owed, the wizard has eight steps (no Agreement); while that is still loading it shows nine.

Invited candidates (`?invited=true`) see the same steps.

### Step 1: Resume

Two cards side by side (stacked on narrow screens): **Talk to the guide** (voice setup, see below) and **Upload a resume**.

1. Choose Upload a resume and pick a PDF, DOC or DOCX of 10 MB or less. Other files show "Please upload a PDF, DOC, or DOCX file" or "File must be under 10 MB".
2. When parsing ends you see "Resume analyzed! Review your pre-filled profile." Skills, education, work, coding handles, social links, summary, work preference and city are filled. Salary is never filled. If the resume gives a place such as "Chennai, Tamil Nadu, India", country, state and city are filled and the resume card lists the location. A resume with no city keeps the city you already picked, unless it names a different state or country (then the city is cleared).
3. Continue is off while parsing, while a guide conversation is running, and until a resume exists. The hint reads "Continue opens when your resume is ready."
4. **Remove resume** clears everything the resume filled (including the whole location) and deletes the stored resume. If that fails, every field is restored.

After a guided save instead of an upload you see "Your resume is ready. Review your profile in the next steps."

### Step 2: Skills

- The button reads "Skip & Continue" with no skills, otherwise "Continue".
- Resume skills that are not on the platform appear under "Skills not on the platform", with a note that they cannot be tested. You can remove them. They are shown for reference only and are never marked verified.
- Up to 50 skills.

### Step 3: Coding

Add Codeforces, GitHub, GitLab or LeetCode handles; each handle is verified. Optional.

### Step 4: Education & Experience

Optional, but any entry you start must be complete:
- Education: institution, degree, field of study, start year and end year (start not after end; years 1950 to 2040). Degree and Field of study are searchable dropdowns. A degree or field from a resume or the guide that is not in the list is left empty for you to pick. If the lists fail to load the step says so.
- Work: company, role and start date are required ("Company is required", "Role is required", "Start date is required"); an end date is required unless "Are you currently working here?" is Yes ("End date is required"); end must be after start. Switching to Yes hides the end date.
- Every entry can be removed, including the only one. The footer reads "Education and experience are optional. Each entry you add needs every field marked (required)."
- Limits: institution and company names up to 255 characters; work description up to 5000.

### Step 5: Personality Test

See the Personality Test section. Primary button: **Start Personality Test** on the ready screen. Continue stays off until the test is completed or skippable, and always while the conversation runs. **Skip for now** replaces Continue only when the microphone or camera is missing or will not start, or when the interviewer could not join twice in a row. A camera or microphone that is blocked or in use by another app gets only **Try again** (allow it and take the test). Leaving step 5 during the conversation (Back, rail, Continue, Skip) first asks "Leave the Personality Test?".

### Step 6: Background

- **Location (required)**: Country, State (when the country has states; it must belong to the country) and City ("Select your city."). Picking a city with no state fills the state when only one state has a city of that name. Finishing with an incomplete location returns you here with "Select your country.", "Select your state." or "Select your city.".
- **Work preference (required)**: "Select your work preference." appears when missing. It is pre-filled from the guide or resume so you can check it.
- Optional phone number with OTP (an entered phone must be valid), timezone, currency and monthly salary.

### Step 7: Social

Optional social links (up to 500 characters each).

### Step 8: Review

Six sections plus "Personality Test · Completed" or "Not completed", and a percentage "{n}% Complete". On steps 2 to 7, if a field is flagged, fixing it keeps the message until the next Continue, which re-checks the whole step.

### Step 9: Agreement

1. You see "Candidate Agreement" and the agreement text in its own scroller ("Agreement terms could not be loaded." if it fails). You do not have to scroll to the end.
2. Tick the box. The name field opens.
3. Type your name exactly as registered. Otherwise: "Signature must exactly match your registered name ({name})".
4. Press **Complete Profile**. This signs the agreement (if owed) and completes onboarding.

Outcomes:
- Success: "Profile setup complete! Welcome to Human Intelligence." then the welcome loader, then `/candidate/home`.
- Signature failed: "Your signature didn't save — try again." and nothing else happens.
- An earlier step is invalid (for example you cleared a required field after finishing it): one error toast "Fix {step names} before signing."; each blocking step turns red with an alert mark in the rail and stays clickable.
- Session expired: "Your session expired. Please sign in again to finish setting up your profile." and you go to `/login`; signing in returns you to onboarding.
- Any other completion error: the message, the local resume is cleared, you return to step 1 and are told "Please re-upload your resume to continue."

## Voice-guided setup (web and app)

An alternative to uploading a resume. A voice guide asks questions in your language and builds your profile and a resume PDF. Nothing is saved to your profile until you press Save, and you can edit every field later from your profile.

Languages: English, Hindi, Tamil, Kannada, Telugu and Bengali.

### On the web

1. On step 1 choose **Talk to the guide**. (The screen says it usually takes 5 to 10 minutes.)
2. Before it starts, an amber note says "Please ensure you are in a silent room, free from any background noise or external voices." Allow the microphone.
3. The guide greets you by first name and asks one opening question about the work you do or want, skills, studies and past jobs. Then it asks only what is still missing, one part at a time: for example job title, whether you worked or studied, skills, projects, languages, reading and writing, city, work preference.
4. Answer by speaking or typing. The speaker button (on the Talk to the guide card and beside Upload a resume instead) turns the guide's voice off ("Turn off the voice to chat with the guide by typing.") or on again ("Turn on the voice to hear the guide speak each question."). Tap-answer suggestions (up to 8 choices) appear above the answer box. The answer box takes up to 8000 characters.
5. You can talk over the guide; your words are kept.
6. At the end the guide reads your profile back (every skill, job and course with dates, projects, languages, city, work preference). It finishes only after you say yes. If you say yes while it is still reading, it asks once "Please look at your details on the screen. Is all of this correct?".
7. You see "Check your details". Choose **Change answers** to change anything (the guide asks "What would you like to change?" and tells you what it changed), or save. A **Skip** choice stops the read-back.
8. A translated read-back is available in Hindi, Kannada, Tamil, Telugu and Bengali; if the translation fails the screen says "Your resume is shown in English."
9. Save creates the profile data and a PDF resume. Then you see "Your resume is ready. Review your profile in the next steps." Continue is enabled.

### In the app

1. On the path page choose **Guided setup** ("Answer a few questions by voice. We write your resume.", Speak or type, Your language). This opens `/onboarding/guided`.
2. First screen "Let's get you ready": pick your language under "Language you'll speak" (the tile you pick also becomes the app language), then the **Sound check** (speaker and microphone: Yes, I heard it / Play again). The button reads "Finish the sound check" until both pass and is off until a language is chosen. A blocked microphone shows "Microphone is off" with Open settings. **Type my answers instead** skips the call.
3. The guide (a robot) speaks its question in a bubble; the mic shows live sound bars when it is your turn. A round document button at the top right opens "Your resume" as it fills.
4. If the call drops it is rebuilt up to 3 times in a row, then switches to tap-the-mic mode with "Voice chat stopped. Tap the mic to answer."
5. Back asks "Leave voice setup?" (Stay or Leave); your answers stay on the phone and reopening continues where you stopped, or opens the review if you had finished.
6. Review: "Check your details", "You can edit them later from your profile.", a language switch with "Hirers see it in English.", a "Your resume" card ("N of 7 filled") and cards for Summary, Experience, Education, Projects, Skills, Languages, Licences ("Not added" when empty). Buttons: **Change answers** and **Save**. Save shows "Setting up your profile" and returns to onboarding.

### Things the guide does that users ask about

- Skipping: say "skip", "next", "pass", "leave it" or "I don't want to say" (also in the other five languages); that question is declined. Say "I do not know" for a date and the field is left empty. A date part is asked only once.
- It never asks the same thing twice in the same words; a question is asked at most twice, then it moves on.
- Silence: after about 20 seconds with no answer it asks "Are you still there?"; a second silence skips the question. Saying "okay, wait" or "hold on" gives "Take your time."
- If it has not replied in 15 seconds it shows "Reconnecting…" (app: "The connection dropped. Reconnecting.") and carries on.
- If live voice cannot start, setup switches to typed answers with the notice "Live voice could not start. Type your answers below, or try voice again in a minute."; try voice again later.
- A resume holds up to 50 skills; if you name more it keeps the first 50 and asks whether those are your most important.
- There is no limit on the number of jobs or courses.
- Save refuses a profile with no title, no skills, no jobs or no education, and a job or course that ends before it starts. A job with no company or course with no institution is added to your summary text instead of saved as its own row.
- Saving never removes skills that were verified by an assessment or added by the platform. It replaces self-reported skills, education and work. A resume PDF that cannot be stored shows "Your resume could not be stored. Please try again." and nothing is saved.
- Voice setup conversations are recorded and kept 90 days.
- The guide may make mistakes; check the screen before saving. A short line on the live screen says so.

## Personality Test

Five spoken questions with a live AI interviewer, five minutes in total, one question per theme: communication, teamwork, pressure, ownership, motivation. It produces a descriptive "work style" (a summary of two sentences and one trait per answered theme). It is never scored as pass or fail and has no right or wrong answers. Your answers add to your HI Score (personality points, 0 to 30) and give employers a short picture of how you work.

Where: onboarding step 5 on the web; on the app, a page in onboarding; later from your profile at `/candidate/personality-test` (app: `/profile/personality-test`) via the Work style card ("Take the Personality Test", "Retake", "Continue"), the done "Personality test" chip in the HI Score breakdown, the Home "Personality test due" card, or a notification. Outside onboarding the web page is full screen (no sidebar or top bar) so you cannot open other pages mid-test.

### Taking the test (web)

1. Ready screen: "Instructions to follow" ("5 questions in 5 minutes, timed from when the interviewer joins"; pick the interviewer language; connect camera and microphone; finish in one sitting) and "What to expect". Badges: "5 quick questions" and "5-minute timer starts when the interviewer joins".
2. Pick the language from the dropdown: English, Kannada, Tamil, Hindi, Telugu, Bengali. Picking one also switches the site language.
3. Camera and microphone check. **Start Personality Test** stays off until the camera is on and the microphone has heard about 0.8 seconds of speech. If the mic is muted: "Your microphone is off", "Turn it back on and say a few words to start." Ready clears after 10 seconds of silence and asks "Say a few words" again. A recording notice and the amber silent-room note are shown.
4. Press Start. Status reads "Connecting to the interviewer". The interviewer greets you, explains the test in three sentences, says "Answer each question with the first thing that comes to mind.", and asks question 1.
5. During the call: "Question N of 5", "mm:ss left", the chat thread, your mirrored camera. You cannot talk over the interviewer (your microphone sends nothing while it speaks). If the room is noisy, your camera tile gets an amber outline and a noise icon ("Noise detected — please keep your surroundings quiet.").
6. If you say nothing the interviewer asks "Are you still there? We can skip this one if you like."; a second silence skips the question; a spoken "skip" skips at once. A reply that is not an answer (other people talking, only "OK") hears "Please answer this question in your own words."; a second non-answer on the same question is saved as the answer. A cut-off answer hears "Please go on, I am listening."
7. After the last answer (or time up: "Time is up. Thank you for your answers.") you see "Writing" and then "Your work style": two sentences and a tile per theme, with "AI wrote this from your answers. You can't edit it. The full version is on your profile." and **Back to profile**.

### The clock

- The 5 minutes start when the interviewer actually joins, not when you press Start. Time on the camera and microphone check costs nothing.
- Leaving mid-test asks "Leave the Personality Test?" (Stay in the test / Leave the test). The clock keeps running. Saved answers are kept. Coming back within the time left shows the ready screen with **Continue the Personality Test** and the time left; after time has run out it shows **Start again**.
- Connection drops are rebuilt automatically (up to 3 times); if the interviewer stays silent for 10 seconds it asks the question again, then rejoins.
- If time runs out with at least one answer, the work style is written from the answered themes only. If no question was answered: "Time ran out before you answered a question. Start again." (app) and that attempt counts as used.
- If all answers are empty: "We didn't hear any answers, so we couldn't write your work style. Check that your microphone works, then start again."

### Skipping the test (onboarding only)

Skip for now appears only when the interviewer could not join twice in a row ("The interviewer couldn't join. Try again."), or a microphone or camera is missing or will not start. Blocked/busy devices get only Try again. The test page outside onboarding offers no Skip. Device messages on the web: "Allow your microphone to take the Personality Test.", "We could not find a microphone. Connect one, then try again.", "Allow your camera to take the Personality Test.", "We could not find a camera. Connect one, then try again.", "Another app is using your camera. Close it, then try again.", "We could not start your camera. Check that it is connected, then try again."

### Retakes and the 6-month rule

- You get 3 attempts every 6 months. The first onboarding attempt is attempt 1. An attempt is used when its 5-minute clock starts (a check or a failed connection does not use one). A void attempt still counts.
- Your 6-month cycles run from the earlier of your first Terms and Conditions signing and your first used attempt.
- The page shows the attempts as a "{used}/3" chip (hover: "You get 3 attempts every 6 months. 1 used, 2 left until {date}."), **Retake** while attempts are left, and, when none are left, "You can take the test again from {date}". If your latest result is lower than your best, the page says "Your best result is the one shown on your profile." The best result of the current cycle counts.
- Every 6 months it is due again (soft only, nothing is blocked). The previous result keeps counting for a 14-day grace; you get "due", "stops counting soon" and "expired" notices once per cycle. After that the result shows an Expired badge, the HI Score personality points drop to 0, and Home shows the "Personality test due" card. Employers still see the card with "Taken {Mon YYYY}".
- Exhausted attempts: "PERSONALITY_ATTEMPTS_EXHAUSTED" with the date you can try again.
- You cannot edit the work style. The 3 attempt limit is per cycle.
- At most 10 test plans can be prepared per 24 hours. Past that: "The Personality Test was started too many times today. Try again tomorrow."

### Taking the test (app)

Ready screen: "5 quick questions", "5 minutes in all", a language chip (EN, HI, KN, TA, TE; the language you pick becomes the app language), "Camera, microphone and speaker" checks, recording notice and the five topics. **Start personality test** (or **Continue personality test** with "Your answers so far are saved. The timer is still running.") opens only with camera on and microphone and speaker checks passed. A blocked camera offers Try again and Open settings; this screen offers no Skip. Going to the background turns off camera and microphone; coming back repeats the check or restarts the camera and re-syncs the clock. Back during the call asks "Leave the Personality Test?" (Stay or Leave; Leave returns to the ready screen). Messages: "We could not reach the interviewer. Check your connection and try again.", "Writing your profile" / "This takes about 10 seconds. Your answers are saved.", "Your profile wasn't written. Try again.". Result: "Your work-style profile" with full summary and traits in your app language when a translation exists. The app is the only place the translation is shown; employers see English.

The camera is recorded during the test (30-second segments on web, 15 seconds on app) and recordings are kept 90 days; upload failures are never shown and do not stop the test. Proctoring warnings may show for a few seconds but never end the test.

## App wizard (`/onboarding`)

Pages in order: Welcome ("Welcome to HI Hub", "Get hired in Japan and the US", button **Build your profile**), path choice ("How do you want to set up?": **Guided setup** or **Fill it yourself**), then:

- Form path: Resume upload, Skills, Your journey (education and jobs), Preferences.
- Voice path: Guided setup (see above), then Preferences if still needed.
- Both: Personality Test, Photo, Social links, Review, Agreement.

Progress shows as a pill at the top right: a green ring and "Step N of M". The path starts on Guided setup so Continue is ready. Continue needs: a path; a parsed resume; work preference plus location (country, state where the country has states, city: "Select your country.", "Select your state.", "Select your city."); the Personality Test done or skippable and not running; and on Agreement the tick and typed name.

Details:
- Resume upload: PDF, DOC, DOCX up to 10 MB. Errors: "We couldn't read the details from this resume. Try a different file." or "Couldn't reach the server. Check your connection and try again."
- Skills: type to search the catalog (a plus adds); a skill not in the catalog is added with Add "{name}". Skills, education and jobs are saved to the server as you add them; a failure shows a snackbar and a failed skill is removed again.
- Add education needs institution, degree, field of study, start year and end year; Add job needs company, job title and start date.
- Preferences: work preference first, as three cards: Remote ("Work from anywhere"), Hybrid ("Mix of office and home"), Onsite ("At the workplace daily"). Then location. On the voice path, once Preferences opens it stays next until you tap Continue on it. The guide never asks your state; Save fills it from the city when only one state has that city name (Bengaluru gives Karnataka; a city name that exists in two states gives none and you are asked to choose).
- Personality Test page: footer action hidden until Continue is allowed. Skip is possible only when the interviewer or devices cannot work (blocked or missing).
- Photo: optional profile picture and cover. Errors: "Could not upload photo. Try again." / "Could not upload cover. Try again."
- Social links: "Link your social profiles." Optional fields: LinkedIn profile URL, Facebook profile URL, Instagram handle, X handle. URL fields are checked (for example LinkedIn must be a linkedin.com URL).
- Review: seven rows with edit jumps, the last naming linked platforms or "Add a social link", including "Personality Test · Completed" or "Not completed yet".
- Agreement: "Candidate agreement." with the full text on the page. The tick and typed name are in a "Sign to finish" card above **Complete profile**; a "Scroll to sign" pill appears if the card is below the screen. A failed load shows "Could not load the agreement." with Try again and blocks completion. **Complete profile** signs (if owed), completes onboarding, clears saved progress and opens `/home`; a failure shows a snackbar and stays.
- System Back goes to the previous page; on Welcome it leaves. The app has no Coding step, phone, salary, currency or timezone step.
- All app text is translated into English, Hindi, Kannada, Tamil and Telugu.

## Accepting a candidate invite

Vendors and institutions can invite candidates by email. The link is `/invite/<token>` (also `/invite?token=...`).

1. The page shows "Validating your invitation", then "{org} invites you to join as a candidate" with the program, department and batch assigned.
2. The form has Full Name, an Email that is pre-filled and cannot be changed, and a password of at least 8 characters. Press **Accept & Continue**.
3. You see "Invitation accepted!" and land on `/signup/onboarding?invited=true` (the full wizard).
4. A new email creates a verified candidate account. If the invited email already has a candidate account, sign in and accept through that account instead. A vendor invite creates a vendor engagement (blocked with a message if another vendor already actively represents you); an institution invite creates or reactivates your enrollment.

Link states:
- "Invalid invitation link" (no token or unknown token; offers Sign in and Sign up).
- "Invitation expired": "Ask {org} to send a new one." Invites last 7 days.
- "Invitation revoked": the sender cancelled it ("This invitation was cancelled by the sender. Ask them to send a new one.").
- "You already have an account" with Sign in (email carried over) and Forgot password?: the invite was already used ("This invitation has already been accepted.").
- "Something went wrong": any other error; there is no button, reload or ask for a new link.

## Joining an institution by QR link (`/join/:token`)

A college can show a QR code that students scan.

1. The page loads "Loading institution details", then "Join {org}" with the program, department and batch chips.
2. Enter Full Name, Email, Password and Confirm Password and press Continue.
3. If the email already has a verified account you are taken to "Sign in to join {org}"; **Sign in & join** links you and shows "Linked to your institution!" (lands on `/candidate/home`). Only candidate accounts can join.
4. A new email registers and sends a code: "Verification code sent!". Enter it under "Verify your email" (30-second resend timer) and press **Verify & join**. You see "Email verified!" and land on `/signup/onboarding?invited=true`.
5. If the link filled up or expired before you verified, the account is not created or linked, and a warning says so; you will need a fresh link.

Link states: "This QR code isn't valid", "This QR code has expired", "This QR code has reached its join limit" (each with Sign in and Back to home); any other error "We couldn't load this invite" with no retry. A fourth registration attempt for one email within 15 minutes is refused. One-time codes expire after 10 minutes and allow 5 attempts.

## Re-signing updated Terms and Conditions (`/agreement`)

When HI Hub publishes a new version of the Terms and Conditions you must sign again. Nothing is blocked while it is outstanding, but you have a sign-by date after which the platform may sign for you (see Rules and limits).

Web:
1. A banner appears in the signed-in page: "Kindly review & sign". It opens `/agreement?next=<page>`. Dismissing it lasts until you reload.
2. The page says "Please review the updated Terms and Conditions", "Replaces {prev}." and "Sign by {date} or we will sign on your behalf."
3. Tick "I have read and agree to the {name} (v{version}), and I accept its terms.", type your name, and press **Sign and continue**. A wrong name shows "Signature must exactly match your name ({name})". Success returns you to the page you came from (or your portal home). Error: "We could not record your acceptance. Please try again."
4. If you are already covered: "Terms and Conditions signed", then it returns after about 3.5 seconds.
5. Failure to load: "Agreement terms could not be loaded."

App:
- While a new version is owed, Home shows a card first: "Important Update", "Updated Terms and Conditions", "Review and sign to continue.", with "N days left", "1 day left", "Due today" or "Sign-by date passed". It cannot be closed and stays until signed. Tapping it opens `/agreement`. Pull to refresh re-checks.
- The notification "New Terms and Conditions are ready" (and its push) opens `/agreement`. "We signed your Terms and Conditions" opens nothing.
- The page shows an amber warning with the sign-by sentence, the document in a box (up to 45% of the screen), the tick and name. Same name rule and messages as the web. Nothing to sign shows "No Terms and Conditions to sign" / "There is nothing for you to sign right now." with Close.

---

# Hirer

## Organization onboarding (`/signup/hirer-onboarding`)

Who: the organization owner (the person who registered the company). Team members invited later skip all of this.

Rail: Verify organization, Company Info, Organization Contact & Social, Agreement, Approval. An owner invited by an admin sees a "Create account" step first. The returning owner lands by stage: no document on step 1; document stored on step 2 or 3; details saved on step 4; signed goes to `/pending-approval` (or the dashboard once approved).

1. **Verify organization**: upload an organization verification document. The heading names your account type (for example "Verify your institution organization", or "Verify your organization" if nobody is signed in). Continue needs one stored document and nothing still being read. (Document AI is module 03.)
2. **Company Info**: company name (filled from the document and read-only), industry, country (2-letter code) and a valid postal / ZIP code ("Required for accurate tax billing."). The postal code is prefilled from the document's address and can be edited. Required labels carry a red asterisk.
3. **Organization Contact & Social**: phone, email, website and social links are optional; `https://` is added automatically to links. Continue saves the organization and moves on.
4. **Agreement**: "Hirer Agreement" with the text. Tick the box, type your name exactly as on your account, press **Accept Agreement** (it stays off until both are done). Success shows "Company setup complete." and lands on `/pending-approval`.
5. **Approval**: see next section.

Messages and rules:
- Saving company details with no stored document returns you to step 1 with the error inline (document required).
- A company name that differs from the document's legal name is refused (the name is locked to the document).
- Accepting before the company details are saved returns you to step 2 with the error inline.
- The draft is kept in the browser; the agreement tick always starts unticked. Sign out in the rail clears drafts and goes to `/login`.

## Waiting for approval (`/pending-approval`)

An organization cannot use its portal until HI Hub staff approve it. The web holds you on this page.
- Pending: "Approval pending" and "Thanks for signing up. Our team is reviewing {org} — typically within 3 business days. You'll get an email once it's approved and you can sign back in."
- Rejected: "Application not approved", and when staff gave one, "Reason from the HI Hub team" with the reason.
- Both show "Need help? Email support@joinhihub.com." There is no resubmit button.
- The page does not refresh itself. A decision shows after reload, or after you return to the window once your user data is about 5 minutes old.
- An organization that has not signed yet is sent to its wizard; an approved one is sent to its home. A signed-out visitor goes to `/login`.
- Purchase of credits and plans is blocked while unapproved.
- Staff are alerted by a Slack message when an organization signs; an organization that stopped before signing is not in the admin queue.

## Team members, invites and roles

Where: Settings, Team tab (also available to vendors and institutions in their own Settings).

- Any member can list members and invites and send or cancel team invites. Only an organization ADMIN or OWNER can remove a member or change a member's faces. (For hirers, creating or cancelling invites, removing members and changing faces needs the Team edit permission, which only the company admin role holds by default.)
- Sending an invite: enter the email and press **Send invite**. A hirer also picks a Role (the roles offered come from the company's role list). An invite with no role is a recruiter invite. The invited person's faces default to the inviter's role.
- Limits: at most 50 pending invites ("TEAM_INVITE_LIMIT_EXCEEDED"); a second pending invite to the same email is refused; an email that already has an active account is refused ("AUTH_EMAIL_EXISTS"). Invites expire after 7 days. Cancel marks the invite cancelled.
- Removing: you cannot remove yourself; you cannot remove the last member. A removed member loses their HI Hub MCP connections for the organization.
- Accepting (`/invite/team?token=...` or `/invite/<token>`): the page shows "{org} invites you to join as a team member" and the faces granted. Full Name, pre-filled Email, password of at least 8 characters, **Accept & Continue**. The team member lands on the home of their role. The invite goes through the same states as candidate invites (expired, revoked, already used, invalid). An existing account with the invited email is moved into the organization.
- Team members never see the Verify step or sign the first agreement; they only see the re-sign banner when a new version is published.

Hirer roles (Settings, Team, Role access at `/hirer/settings/roles`): a company admin ticks which modules each role can use. Starting roles are platform templates; a company can create, rename, re-scope and retire its own roles. A role flagged "Assigned jobs only" sees only jobs it is assigned to; "All jobs" sees all. New roles start with nothing ticked. Changes apply on the person's next request. A role that members or pending invites hold is retired rather than deleted (holders keep access; new invites cannot use it; it can be restored). The company admin role is locked and always has every module. A hirer can change a member's role from the Team tab (not their own and not an owner). A blocked screen shows "ROLE_ACCESS_DENIED".

## Agreement details page

`/hirer/settings/agreements/:agreementId` is a placeholder: "Master services agreement", "Reference {id}", "The agreement record and acceptance status are not available from the hirer service." and "No acceptance, signature, or document action has been recorded." for any id. Return to settings goes to `/hirer/settings`. It does not show signed copies; there is no user-facing way to download a signed copy.

---

# Vendor

Route: `/signup/vendor-onboarding`. Same five steps as the hirer wizard with these differences:
- Rail step 2 is "Organization". It needs organization name, city and country. The name field is labelled "University / Organization Name"; it is filled from the document and locked.
- Step 4 is "Vendor Agreement" (active template text). Button: **Complete Setup**, enabled after the tick and a matching name.
- Success shows "Organization setup complete!" and sends you to `/pending-approval`.
- Draft kept in the browser. Same approval wait, team, invite and re-sign rules as the hirer.
- Vendors invite candidates from their own portal (Send invite); see Candidate for what the candidate sees.

# Institution

Route: `/signup/institution-onboarding`. Same as vendor except:
- Step 2 "Organization": pick your college from the AICTE list or choose **Other**, plus name and city. The document's legal name is shown as a hint: "Name on your {document}: {name}. Search for it in the list, or choose Other." With India (or no country yet) the name is a searchable AICTE list; for any other country it is plain text with no AICTE list. Changing the country away from India clears an AICTE pick.
- Duplicates: an institution already registered (same AICTE id or same name) shows "This institution is already registered. Please contact support@joinhihub.com for assistance."; an unknown AICTE id is refused.
- Step 4 is "Institution Agreement".
- Success shows "Organization setup complete!" then `/pending-approval`.
- Students join with a QR link or an emailed invite (see Candidate). Creating join links and the Invites page are in module 13.

---

# Admin

## Agreements workspace (`/admin/agreements`)

Four tabs (kept in the address): **Terms and Conditions Templates**, **SoW Templates**, **Terms and Conditions Agreements**, **SoW Agreements**. An unknown tab value resets to the first.

Templates tabs:
1. Empty: "No Terms and Conditions template yet" with **Author the first template**. Otherwise **Add template (v{n}.0)** opens a side sheet; Create shows "Template {n}.0 created as a draft". A template starts as an inactive draft.
2. Version chips show Current, Draft, Published, signature count and grace days.
3. A draft opens a rich editor with tables, variable buttons (USER_NAME, USER_EMAIL, MSA_VERSION, SIGN_DATE, TYPED_SIGNATURE) and an "Auto-sign after (days)" field of 1 to 90. Saving over another admin's change: "Another admin saved this draft first. Reload before editing."
4. **Publish** saves, asks for grace days (0 to 90, default 7) and confirms "Publishing is permanent". Success: "Version x.y published". An unknown `{{TOKEN}}` in the text is refused with the server error. A published version is read-only: "Read only. Version x.y is published. N signatures are bound to this exact text." Edit (creates v{next}) asks to confirm a new draft version seeded from the current text.
5. **Make this the active Terms and Conditions** asks to confirm; the other family is deactivated in the same step. A family needs a published version to be activated.
6. A red strip "No Terms and Conditions is active. All signups are blocked." shows when none is active (in practice users are let through without signing when there is no active template).
7. Publishing a version of the active family, or first activating one, immediately notifies every signer of an older version (admins excepted) and starts their grace period. No version with signatures can be deleted or archived.
8. SoW Templates mirror this with variant sub-tabs marked Missing when no template exists for a variant.

Agreements tabs (signed lists):
- Search signer or organization (after 500 ms); filter by party, version, signed dates and Show superseded (on by default). Rows show signer, party, organization, **Signed** or **Auto-signed**, template (Legacy when unpinned), signed at, PDF status and a document cell. Page sizes 25, 50, 100; sorting applies to the loaded page only.
- **PDF** opens a fresh signed link (valid 10 minutes) in a new tab; failure: "Could not open the agreement PDF". **Regenerate** shows for rows whose PDF is not READY and reports "Agreement PDF regenerated" or "Could not regenerate the agreement PDF".
- States: "Failed to load Terms and Conditions." with Retry; "No signed Terms and Conditions yet"; "No Terms and Conditions match your filters". On narrow screens only the search filter shows.

## Invites sent by admins

Admins send an owner invite to a Hirer, Vendor or Institution from Admin, Invites (module 17 owns the page). The invite email links to `/signup?invite=<token>`; the invited owner signs up with the matching email and skips the OTP, and sees a "Create account" step first in the wizard. An existing user or a still-valid pending invite to the same email is refused (duplicate). A pending invite that has expired does not block a new one: sending again issues a new link with a fresh 7-day expiry and the old link keeps failing as expired. A mismatched email or invalid token falls back to ordinary OTP sign-up.

Bulk institution invites: admin uploads a CSV with headers name, email, program, batch, department (at most 1000 rows; "validate" first writes nothing). Rows already enrolled or already invited are skipped; the rest receive an email with an `/invite/<token>` link. A failed email becomes a row error and the invite row stays.

---

# Notifications and emails

- Welcome email: sent once when a candidate completes onboarding.
- Candidate/team/admin invite emails: with the invite link; 7-day expiry.
- "New Terms and Conditions are ready": in-app, email and push to every signer of an older version (admins excepted). For an organization this goes to the person who signed the organization's agreement; every member still sees the web banner and may re-sign.
- "We signed your Terms and Conditions": sent when the platform signs for you after the grace period. It opens nothing.
- Organization signing: staff get a Slack message; the organization gets an email when approved (via module 17). Signing itself sends no notification to the user.
- Personality Test: "due", "stops counting soon" and "expired" notices, once per 6-month cycle, open the test on the app.
- Dates and other copy outside the wizard follow the user's language where translated; the web wizard and admin agreement text are English only.

# AI features (what they do, what the user sees, cost)

1. Voice-guided profile setup (candidate). A spoken or typed conversation builds a profile and resume PDF. The AI understands what you said and words the next question; the system decides what to ask, when to finish and what is saved. You press Save; you can edit everything later. The recording is kept 90 days. No credits are charged; use is only metered.
2. Personality Test (candidate). A live AI interviewer asks the five questions in your language and writes a descriptive work style from your answers (summary, one trait per theme, verbatim quotes, and a translation in Bengali, Hindi, Kannada, Tamil or Telugu shown only to you). It never approves, ranks or rejects you, and you cannot edit it. No credits charged.
3. Neither AI feature approves an organization, signs an agreement or ranks a candidate.
4. Both voice flows run on the platform's voice relay (Sarvam voices and GPT text). If voice cannot start, the guide falls back to typed answers and the test shows "The interviewer couldn't join. Try again." with Try again.

---

# Rules and limits

- Resume: PDF, DOC or DOCX, 10 MB maximum. One resume is required to finish onboarding.
- Skills: at most 50. Years 1950 to 2040. Institution and company names 255 characters; work description 5000; coding handles 255; social links 500; typed voice answers 8000 characters.
- Candidate invites, team invites, admin invites and bulk institution invites expire after 7 days and work once. Pending team invites: at most 50.
- Sign-up and join registration: 3 attempts per email per 15 minutes. One-time codes last 10 minutes and allow 5 attempts.
- Signing: typed name must equal your account name (ignoring capitals and repeated spaces). No scrolling to the end is required.
- Organization onboarding order: document, company details, then signature. Name is locked to the document's legal name for hirers and vendors.
- Approval target is typically 3 business days. Rejection shows the reason; there is no resubmit button, contact support@joinhihub.com.
- Updated Terms and Conditions: sign-by date is publish date plus the grace period (default 7 days, admin sets 0 to 90). Auto-signing after that date happens only when the platform switch is on (daily at 03:00 IST); otherwise nothing is signed for you and the banner stays.
- Nothing in the API blocks portal use for an unsigned agreement. The web wizard and the web/app screens are what ask you to sign.
- Personality Test: 5 questions, 5 minutes, 3 attempts per 6 months, due every 6 months (soft), 10 plans per 24 hours. Answers are accepted for 30 seconds after time is up. Recordings kept 90 days.
- Voice setup: save needs a title, skills, jobs and education; no limit on jobs or courses.
- App onboarding progress is kept 7 days.
- Team: only ADMIN or OWNER removes members or edits faces; you cannot remove yourself or the last member.
- Admin template rules: only a draft with no signatures can be edited; publishing is permanent; a template body may use only allowed formatting and known variables.

# Common problems

| Symptom | Why | What to do |
|---|---|---|
| Web keeps sending a candidate to `/signup/onboarding` | Candidate stage is still Onboarding; every candidate page redirects there | Finish the wizard (Complete Profile) |
| Continue on step 1 is off with "Continue opens when your resume is ready." | Resume not parsed yet, parsing still running, or a guide chat is running | Wait for "Resume analyzed!", upload again, or finish the guide and Save |
| "Please upload a PDF, DOC, or DOCX file" / "File must be under 10 MB" | Wrong type or too large | Use PDF, DOC or DOCX of 10 MB or less |
| "A successfully parsed resume is required to complete onboarding" | No resume stored | Go back to step 1 and upload or use the guide |
| "Please re-upload your resume to continue." after Complete Profile | Completion failed; local resume cleared | Re-upload the resume and repeat the steps |
| "Company is required" / "Role is required" / "Start date is required" / "End date is required" | An experience entry is partly filled | Complete or remove the entry; mark Currently working Yes to drop the end date |
| Step 6 says "Select your country." / "state" / "city" | Location incomplete; State must belong to Country | Fill all three; state and city must match |
| Step 5 Continue is off | Test not completed, not skippable, or a conversation is running | Take the test; Skip for now appears only after device problems or two failed joins |
| Start Personality Test stays off | Camera is off or the microphone has not heard speech | Allow devices, say a few words; check mic is not muted |
| "Microphone blocked" / "Camera blocked" / "Another app is using your camera." | Browser permission or another app | Allow in site settings or close the other app, then Try again |
| "The interviewer couldn't join. Try again." | Voice service could not start | Try again; Skip for now appears after the second failure in onboarding |
| "Time ran out before you answered a question. Start again." | Clock ended with no answer; that attempt is counted | Start again if attempts remain |
| "We didn't hear any answers, so we couldn't write your work style." | Every answer was empty | Check the microphone and restart |
| "Your profile wasn't written. Try again." | AI could not write the work style; answers are saved | Press Try again |
| "The Personality Test was started too many times today. Try again tomorrow." | More than 10 test plans in 24 hours | Wait until the next day |
| "You can take the test again from {date}" | All 3 attempts in this 6-month cycle used | Wait for the date; your best result still counts |
| Work style shows "Expired" | Result is older than the 6-month cycle plus 14 days and no retake | Retake from Work style card |
| "Live voice could not start. Type your answers below, or try voice again in a minute." | Voice relay could not open | Type your answers or retry voice later |
| "Voice setup did not answer. Check your connection and try again." (web) or "Reconnecting…" | Network or server slow (more than 15 to 60 seconds) | Wait or press Try again |
| "Voice setup lost its connection. Try again to continue where you stopped." | Dropped 3 times in a row | Press Try again; your answers are kept |
| Guided Save fails with "Your resume could not be stored. Please try again." | PDF could not be stored; nothing was saved | Press Save again |
| Guided Save refuses | Profile has no title, skills, jobs or education, or a date ends before it starts | Say or add the missing parts via Change answers |
| "Signature must exactly match your registered name ({name})" | Typed name differs from the account name | Type the account name exactly (capitals and extra spaces do not matter) |
| "Your signature didn't save — try again." | Signing failed; completion stopped | Try again |
| "Fix {step names} before signing." | An earlier step became invalid | Click the red step in the rail and fix it |
| "Agreement terms could not be loaded." / "Could not load the agreement." | Agreement text did not load | Reload or Try again; completion is blocked until it loads |
| "Your session expired. Please sign in again to finish setting up your profile." | Login expired | Sign in again; you return to onboarding |
| "Invalid invitation link" | No token or unknown token | Ask the sender for a new link |
| "Invitation expired" / "Invitation revoked" / "You already have an account" | Over 7 days, cancelled, or already accepted | Ask the sender to send a new one, or sign in |
| "Something went wrong" on an invite or "We couldn't load this invite" on a join link | Unexpected error, no retry button | Reload; otherwise ask for a new link |
| "This QR code isn't valid" / "has expired" / "has reached its join limit" | Link deleted, past date or used up | Ask the college for a new QR code |
| Join warning "account is ready but not attached to the institution" | Link filled up or expired before you verified | Get a new link and join again |
| Organization user stuck on `/pending-approval` | Admin has not approved, or application was rejected | Wait up to 3 business days; check email; for rejections read the reason and email support@joinhihub.com |
| Approved but still on the pending page | Page does not refresh itself | Reload or sign in again |
| Hirer or vendor step 1 will not continue | No stored document, or still being read | Upload a verification document and wait until reading finishes |
| Company name cannot be edited | Locked to the document's legal name | Upload the correct document |
| "This institution is already registered. Please contact support@joinhihub.com for assistance." | Same AICTE id or name already exists | Email support |
| Team invite refused | 50 pending invites, a pending invite to that email, or the email already has an account | Cancel old invites or use a different email |
| Team member cannot remove someone or change faces | Needs organization ADMIN or OWNER (hirer: Team edit permission); cannot remove yourself or the last member | Ask a company admin |
| Hirer sees "ROLE_ACCESS_DENIED" | Their role lacks that module | Ask the company admin to change the role in Role access |
| Banner "Kindly review & sign" / Home card "Updated Terms and Conditions" | New Terms version published | Open `/agreement`, sign before the sign-by date |
| "Terms and Conditions signed" then redirect | Already signed or covered by your organization | No action |
| "Another admin saved this draft first. Reload before editing." (admin) | Two admins edited the same draft | Reload and re-apply |
| "Could not open the agreement PDF" (admin) | PDF not ready | Use Regenerate, then open again |
| Team member asks to sign the first agreement | Only the owner signs for the organization | Owner signs; no action for members |
