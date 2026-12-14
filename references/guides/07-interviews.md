# Interviews, AI Interview and AI Job Interview

HI Hub has three kinds of interview. A **human interview** is scheduled by a hirer as Video or In person, with optional panelists who score it. The **AI Interview stage** is a pipeline stage where the candidate has a spoken interview with an AI interviewer that scores them. An **AI job interview** is a hirer-scheduled interview whose mode is AI: the candidate answers a planned question set at a set time. No AI result moves a candidate or decides an offer; people do that. None of these AI features spends AI credits.

## Contents

- The three interview types at a glance
- Candidate: Interviews page, accept, reschedule, join, calendar
- Candidate: taking an AI job interview
- Candidate: taking the AI Interview stage
- Hirer: schedule, reschedule, cancel, score
- Hirer: panelists and feedback links
- Hirer: Hi Hub Meet video calls and AI call analysis
- Hirer: AI job interview assessment
- Hirer: set up and read the AI Interview stage
- Vendor
- Notifications and reminders
- Rules and limits
- Common problems

## The three interview types at a glance

| | Human interview | AI Interview stage | AI job interview |
|---|---|---|---|
| Who starts it | Hirer schedules it | Hirer moves the candidate into the AI Interview round | Hirer schedules an interview with mode AI (only available through a direct API call or on an existing interview; the web Schedule form lists Video call and In person only) |
| Candidate opens | `/candidate/interviews` | `/candidate/ai-interview/:jobId` | `/candidate/interviews/:interviewId/ai` |
| Format | Video call or In person | Spoken live interview with an AI interviewer; camera, microphone and screen share | Planned questions; voice-recorded (transcribed) or typed answers |
| Where the hirer reads it | Interviews page, Scorecard | Job page, AI Interview tab, and a full report | Interviews page, AI assessment |
| Mobile app | View, accept, join | Not possible; desktop or laptop only | Not possible |

## Candidate

### Your Interviews page

Open **Interviews** (`/candidate/interviews`; in the app, the Interviews screen).

1. Two tabs: **Upcoming** and **Past**. Upcoming shows scheduled and rescheduled interviews whose start is less than an hour in the past or later. Past shows finished ones and those that started over an hour ago. Past interviews are grouped by job; click a group for details and the application timeline.
2. Tiles show **Upcoming interviews**, **Completed interviews**, **Total interviews**.
3. Each card shows company, round (Technical round, HR round, Culture round), format (Video call, On-site, AI interview), date and time, and status: Scheduled, Rescheduled, Accepted, Reschedule requested, Completed, Cancelled.
4. Open an interview for **Interview History** and details (date and time, format, status, meeting link).
5. The AI Interview stage invites appear on this page too, after your interviews.

On any candidate page on the web, if a Video or In person interview starts within 24 hours, a drawer "Upcoming interview" (or "Upcoming interviews") opens with a countdown ("Starts in" hh:mm:ss, "Interview started"). It offers **Join** (a video interview with a link, once you accepted it or it has started) or **View interview**. Closing it hides it until you next sign in. The app shows the same kind of pop-up when it opens.

### Accept an interview

1. On a scheduled or rescheduled interview, click **Accept** (shows "Accepting…", then "Interview accepted").
2. Accept is offered only if you have not accepted yet and you have no reschedule request pending. If it can no longer be accepted you see "This interview can no longer be accepted."

### Ask to reschedule (web)

1. On the card, click **Reschedule** to open **Request reschedule**.
2. Pick a **Proposed date** and **Proposed time**, add an optional reason (up to 1000 characters), click **Send request**. You see "Reschedule request sent".
3. The card shows "Reschedule requested" and hides Accept and Reschedule. The hirer either approves with a new time or declines, in which case the original time stands and you are told.

You cannot request a reschedule for an interview you already accepted, one with a request already pending, or a finished one. Choosing the same time as the current one gives "Please choose a different date or time to reschedule the interview." The app cannot send a reschedule request.

### Join a call, get directions, add to calendar

- **Join call** appears on an accepted Video interview that has a link. On the web it opens the link or the Hi Hub Meet room; in the app, an interview with a Hi Hub Meet code opens in the app, otherwise the link opens outside it ("could not open link" if it fails).
- **Get directions** appears for an In person interview with an address.
- **Add to calendar** (web) downloads a calendar file ("Calendar invite downloaded"). The scheduling email to you also carries a calendar invite that adds, moves or removes the event in Google, Outlook and Apple Calendar automatically.

### Before a Hi Hub Meet call

You see "Ready to join?" with a camera and microphone check, who is already in the call (for example "No one else is here yet" or "Ashwinth is in this call"), and the notice "This call is recorded": audio and video are recorded and transcribed, and the hiring team can review the recording, transcript and an AI summary. You join with your HI Hub account without a passcode or waiting. In the call you can use chat, share your screen (Android app only, not iOS), and pick the caption language (English, Hindi, Tamil, Telugu, Kannada) under **More options**. If the interview was marked complete, the link shows "Interview complete" and does not start a call. In the app, tiles are shown in one or two columns, with captions and a **Leave** button; after the call you can go **Back to interviews** or rejoin.

### Taking an AI job interview

When it applies: your interview card shows an **AI interview** badge. Its action reads **Start** or **Resume** inside the window, "Opens at <time>" before it, and "Not taken" or "Sent" after. It cannot be taken in the app.

1. Open the card and click **Start AI interview** (`/candidate/interviews/:interviewId/ai`). The window opens 10 minutes before the scheduled start and closes at start plus duration (15 to 45 minutes, default 20). Before then you see "This AI interview isn't open".
2. **Before you start** notice. It says how many questions the AI interviewer will ask, that your camera and microphone record each spoken answer (typed answers have no recording), that each time the tab is hidden is counted (switching tabs or apps, minimizing, reloading) and shared with the company, that only the company's hiring team sees your answers, recordings and scores, that the company makes the hiring decision, "To delete your recordings, email support@paxi.ai.", and the finish-by time. Tick "I agree to an interview that an AI conducts, records, and scores." Then **Start** unlocks. (If consent fails: "Your consent wasn't saved. Try again.")
3. **Check your camera and microphone**: you see a preview and a mic level. Blocked, missing or busy devices show a message (for example "Allow camera and microphone access for this site in your browser settings, then try again."). Then **Start interview** (or **Resume interview**); "Preparing your questions" shows while the AI prepares them.
4. For each question: segmented progress and time left, an AI interviewer that is Speaking, Your turn, Listening or Thinking, your camera, and a card with "AI question" ("1 of N"), the question text (labelled "From the hiring team" if the hirer set it, or "Follow-up"), **Play** / **Replay** and **Mute voice**. The question appears word by word as it is spoken. If audio fails: "Voice unavailable for this question. The text above is the full question."
5. Answer by voice: **Record answer** (up to 3 minutes), then **Stop recording**. Your transcript appears in "Your answer" for review: "Transcript ready. Review it, then send or re-record." Use **Send**, **Re-record**, or **Type your answer instead**. You can also type up to 1500 characters. "Mute my mic" silences your microphone; Record is disabled while muted. With no microphone, typing is offered.
6. After sending: "Preparing your next question" ("Sending your answer" on the last planned question). A planned question may get one follow-up; a follow-up never gets another.
7. At the end: "Interview sent. Thanks. <company> will review your interview." You will see the card as "Sent" afterwards.

Time and leaving:
- 1 minute before close you see "1 minute left. Finish your current answer." At close: "Time is up. Send your answer within 5 minutes to finish the interview."
- If you leave, you come back to your current question while the window lasts. A recording in progress at the moment you reload is lost.
- If you were partway through and never finish, your interview is assessed on the answers you gave once the grace period passes.

If something fails: "Your answer couldn't be transcribed. Try again." (keeps the recording; if audio over about 30 seconds fails, type the answer), "No words were picked up. Record again or type your answer.", "Your answer wasn't sent. Try again.", "The interviewer didn't respond. Try again." (the AI could not prepare questions; press Start again). A load problem shows "Your AI interview didn't load" with Try again; your sent answers are saved.

### Taking the AI Interview stage

The AI Interview is a hiring stage, not a scheduled time slot. When the hirer moves you into it, you get an "AI interview assigned" notice by email, in-app and push, with an end date, and a **Start interview** button. It appears on the Interviews page with status Not started, In progress, Completed (shown as Submitted) or Expired, with time left ("Ends in 2d 3h") and **Start interview** / **Resume**. You get reminders 24 hours and 2 hours before it closes.

**Desktop or laptop only.** On a phone, or any device that cannot share its screen, you see "Use a laptop or desktop" with "Please attend this interview on a desktop or laptop. It is not supported on mobile.", **Copy link**, **Send link to email** ("Interview link sent to your email") and **Back to interviews**. The app shows the same warning on the application.

Steps on a laptop (`/candidate/ai-interview/:jobId`):
1. **Before you start**: an amber note says "Please ensure you are in a silent room, free from any background noise or external voices." The checklist needs: Camera ("We can see you"), Microphone (test it; "We can hear you") and Screen ("Your entire screen is shared"; share the entire screen, not a window or tab). **Start interview** stays locked until all three are ready. The timer begins when you press Start; the page tells you HI Hub records camera and microphone.
2. The interview is spoken in your app language if it is Bengali, Hindi, Kannada, Tamil or Telugu (otherwise English). You may answer in that language, in English, or a mix. The interviewer reads each question word for word as shown on screen, and it is warm and neutral: no hints, feedback or scores.
3. Speak your answer. The interviewer will not be talked over: your speech while it speaks is not counted as an answer. The transcript shows the current question and your answers; the status line reads connecting, speaking, listening, hearing, or microphone blocked. "AI can make mistakes." appears under the conversation.
4. If you say nothing for about 20 seconds after the question, the interviewer checks in once ("Are you still there? We can skip this one if you like."). After another 20 seconds of silence, the question is skipped (any words you did say are submitted as the answer). You can ask to skip at any time ("skip", "next", "pass"). A skipped question scores 0 and is not asked again. Background noise only delays this, it does not cancel it. An amber noise icon on your camera tile means steady background noise; it is a warning only and does not affect your Trust Score.
5. **Submit** is enabled after the last question or while the interview wraps up, and asks "Submit the interview?" (you cannot resume afterwards). The interviewer may also end the interview if you ask to stop early; unanswered questions then score 0.
6. Leaving with the page's Leave interview button asks "End this interview?"; ending now grades you on what you answered. Closing or refreshing the tab submits it. You get "Interview submitted. Your result is being prepared."
7. If your camera or screen share is lost, the interview pauses behind a dialog ("Turn camera on" / "Share screen again") and the timer keeps running. If your microphone stops, you see "Microphone stopped" with **Retry microphone**. A proctoring violation shows a violation dialog with **Return to the test**. Proctoring rules and your Trust Score are in the assessments guide (`06-assessments-and-proctoring.md`); proctoring never ends the interview by itself.
8. If it cannot start: "The live interview could not connect. Check your connection and microphone, then retry." or "Voice interviews are unavailable right now. Try again shortly." Messages for a wrong stage: "There is no AI interview for you at this stage. You may have finished it already." / "Your vendor hasn't approved this application yet. The AI interview opens once they do." / "You can take the AI interview only for a job you have applied to."

You get one sitting. The clock starts at the first live voice connection (the first 2 minutes of connecting are free), and it never runs past the invite's end date. A reconnect does not extend it.

Your recording, answers and scores are used by the hirer; the hirer's report may lower your score slightly if the Trust Score is low (see below). Recordings are meant to be deleted after 90 days.

## Hirer

### Schedule a human interview

From the **Interviews** page (`/hirer/interviews`) click **+ Interview** (disabled with "Publish a job first to schedule an interview." until you have a published job). From the Pipeline you can also use **Schedule** on an Interview-stage candidate, or Schedule in the candidate drawer.

1. Pick **Job** (only jobs not Closed or Archived), **Interview Stage**, and **Applicant** (candidates in that stage). Empty steps read "No jobs found", "No interview stages configured for this job" or "No candidates found in this stage".
2. Choose **Interview type** (Technical, HR, Cultural) and **Interview mode** (**Video call** or **In person**; AI is not in this list).
3. Video call: enter a **Meeting link** (a valid URL such as https://...). If Hi Hub Meet is on for your account, leave it empty and HI Hub creates a meeting link (`/meet/<code>`) for you. In person: enter a **Location** (office address or meeting point).
4. Pick **Date** and **Time**, **Duration (minutes)** (live interviews 15 to 480, default 60), optional **Notes**, and optional **Panelists** (see below).
5. Click **Schedule interview**. You see "Interview scheduled with <name>. Invites sent to <name> and panelists." (or "Invite sent to candidate." with no panelists).

Checks you may hit: "Date and time are required"; "Meeting link is required for video interviews"; "Meeting link must be a valid URL (e.g. https://...)"; "Location is required for in-person interviews"; a date before today is refused; the same type at the same date and time for the same application is refused as a duplicate; an interview whose time overlaps another interview of the same candidate is refused and names the clashing start time. On a Closed or Archived job scheduling is refused ("This job is closed. Reopen it to move candidates or schedule interviews."). You cannot schedule for a deleted candidate.

An interview belongs to the stage the candidate was in. In a Human Interview stage, the card shows only that stage's open interview, so a candidate moved from Interview 1 to Interview 2 shows **Schedule**, not Interview 1's meeting. Moving from Interview to Offered stays blocked while any interview is open.

### The Interviews page

- Tabs **Upcoming** and **Past**, grouped Today / Later this week / End of week (and Recent / last 7 days for Past).
- Filters: **Interview type** (All types, Technical, HR, Cultural) and **Job**, both multi-select; "Clear filters" resets. Search ("Search candidate, job title, interviewer, or interview ID") filters only the page you are on.
- Card status: Scheduled, Rescheduled, Reschedule requested, Completed (with scores), Awaiting feedback (completed with no scores), Cancelled.
- Actions: **View Profile**, **Join call** / **Join meet**, **Reschedule** (or **Review & Reschedule** when the candidate asked), **Decline** (only with a pending request), **Cancel**, **Submit scores**, **Scorecard**, **View AI assessment**.
- Open a card for Round Details: Interview Created By, Job Details, Interview Details (round, date and time, duration and mode, meeting URL or location), the Interview Scorecard, Panelist Evaluations and Candidate Timeline (round created, scheduled, candidate confirmed, candidate proposed time).
- Plan: your plan must include the Interviews module, otherwise the page is blocked. Admins see an empty list.

### Reschedule, decline a request, cancel

- **Reschedule**: the drawer ("Reschedule interview") has New date, New time, Duration, Meeting link or Location, and optional Reason ("Shared with the candidate and panelists in the notification"). For a Video or In person interview you can switch mode with the **Interview mode** dropdown. When the candidate asked, the button reads **Approve & Reschedule** and shows "Candidate proposed <time>". You see "Interview rescheduled · invites resent to panelists". Rescheduling clears the candidate's acceptance and any request, and gives each panelist a fresh 14 days on their link and a new Hi Hub Meet passcode. You cannot reschedule a Completed or Cancelled interview, and an AI interview must stay 15 to 45 minutes ("AI interviews run 15 to 45 minutes").
- **Decline** a candidate's request: click **Decline** in the drawer. "Reschedule request declined". The original slot stands.
- **Cancel**: **Cancel interview** requires a reason ("A reason is required to cancel this interview"). Warning: "This cannot be undone. The candidate and panelists will be notified immediately." A live Hi Hub Meet call ends. Buttons: **Keep interview** / **Cancel interview**.

### Submit the scorecard

1. On a Scheduled, Rescheduled or Awaiting feedback interview, click **Submit scores** (**Scorecard** to read later).
2. Score four areas from 0 to 100 (slider or number): **Technical**, **Communication**, **Problem solving**, **Cultural fit**, each with a "Brief reason", plus **Interviewer notes**. The average is shown.
3. Click **Submit scores**: "Scores submitted successfully". The interview becomes Completed, and any pending reschedule request is cleared.

Scoring is locked once the candidate has signed the offer ("Interview scoring is locked: the candidate has signed the offer"). For an AI interview, Submit scores shows only when the AI assessment is Ready or Failed, and is pre-filled from the AI ("Pre-filled from the AI assessment. Review each score before you submit.").

### Panelists and feedback links

- In the schedule form, **Panelists**: add by email and press Enter (or **Add**). Invalid emails give "Enter a valid email address (e.g. name@company.com)"; repeats give "This panelist is already added". Remove with the x. Panelists that are members of your organization are team members; any other email is an External Panelist.
- Each panelist gets their own invitation ("Each panelist receives an individual interview invitation with access to join the interview and submit their evaluation") with a feedback link valid for 14 days, and for Hi Hub Meet video a 6-digit passcode.
- Panelist link `/panelist/feedback/:token` (no sign-in): the panelist rates four dimensions with dots (1 to 5, saved as 20 to 100) with optional reasons and notes (up to 4000 characters). All four must be rated: "Rate all four dimensions before submitting". On success: "Feedback Submitted!". An expired or unknown link shows "This link is no longer active". The page shows no job or candidate details. Resubmitting through the link before it expires overwrites the first submission, and feedback is accepted even on a cancelled interview.
- You read it on the interview detail under **Panelist Evaluations**: "<n> of <m> Feedback Submitted", per panelist Submitted or Pending, score out of 100, criteria breakdown, comments, with "Feedback Pending" for those who have not sent it.
- The overall panelist score is the average of the four scores. The hirer's final scorecard is separate and completes the interview. There is no web screen for signed-in team members to submit panelist feedback; use the link.

### Hi Hub Meet video calls and AI call analysis

- A Video interview scheduled with no link gets a Hi Hub Meet call at `/meet/<code>`, kept across reschedules. You (any hirer of the organization) are the host: you and the candidate join with no passcode or waiting. Panelists join with their email and passcode (5 wrong passcodes lock it for 15 minutes; **resend** the passcode from your side) or, if registered and signed in, without it. Others must sign in and wait for the host to admit them ("Waiting for the host to let you in"); a removed person cannot rejoin.
- The host can **Leave** (call continues) or **End for everyone**. Everyone sees a "This call is recorded" notice. Captions (English, Hindi, Tamil, Telugu, Kannada) and chat are included.
- After the call you see each call with its recording and transcript. Recordings and transcripts are deleted after 90 days ("Deleted after 90 days"); the analysis stays.
- **AI call analysis** (visible to hirers only, never the candidate): "AI-generated from the transcript. Review it before you decide." It holds a 5 to 8 point summary, topics with times, each job skill as STRONG, WEAK or NOT_DISCUSSED with a quote, up to 3 strengths and 3 concerns, and **conduct flags** for inappropriate interviewer questions (age, marital status, pregnancy, religion, caste, nationality, disability, family, health) or inappropriate language from anyone. It gives no overall score and no hire recommendation, and every quote must appear word for word in the transcript. Status: pending, ready, no speech (candidate said fewer than 40 words) or failed. This costs no AI credits.

### AI job interview assessment

1. Open the **Interviews** page. An interview with mode AI shows an AI badge and "AI interview" as its format.
2. **View AI assessment** appears when it is Ready. The panel is titled "AI assessment — the hiring decision is yours" with status Not started, In progress, Not taken, Ready or Failed:
   - Not started: "The assessment appears here after the candidate finishes the AI interview."
   - In progress: "The candidate is taking the AI interview now."
   - Not taken: "The interview window closed before the candidate finished."
   - Failed: "The assessment could not be generated from the candidate's answers." with **Retry assessment** (error: "The assessment retry failed. Try again in a few minutes."). You can also score by hand.
   - Ready: a **Recommendation** (Advance, Consider, Do not advance), a rationale, four dimensions with scores, reasons and **Evidence** quotes (only quotes that appear in the answers), "Left the interview tab N times", "Partial — answered N of M" if incomplete, and **Questions and answers** (labelled "From the hiring team", "Follow-up", "Typed answer"), with **Play answer** for voice answers ("The answer video failed to load." with Try again).
3. When it is ready every active hirer of the organization gets an "AI assessment ready" notice (in-app, push).

Facts: the question count is the duration divided by 3, between 3 and 15; you can add up to 5 must-ask questions (1 to 300 characters each), asked first, word for word. Tab switches are shown but do not change any score. There is no camera proctoring. The AI is told not to ask about or judge age, gender, caste, religion, nationality, disability, health or family status.

### AI Interview stage: set up and read

Set up (on the job, see the jobs guide (`04-jobs-and-discovery.md`) for the page): choose or draft an interview paper and settings. Settings:
- Level: Junior, Mid or Senior; 1 to 5 distinct criteria from Technical accuracy, Problem solving, Communication, Depth of knowledge, Practical experience, with weights summing to 100.
- Length 5 to 60 minutes; window 1 to 7 days; pass mark 1 to 100; question style Conceptual, Scenario, Behavioural or Mixed (default); follow-up depth 0 to 2 (default 1); up to 10 topics and up to 5 deal-breakers; language English, Hindi, Kannada, Tamil or Telugu (candidate's app language overrides it).
- A paper has 1 to 100 questions with no images or video. The interview name must be 2 to 255 characters ("Give the interview a name (at least 2 characters).").
- A job holds one AI Interview round. Once any candidate has been invited or has an attempt, the paper and settings become read-only.

**Setup chat** (AI assistant in the AI Interview drawer): you describe the role; it asks at most five questions, one at a time, proposes level, criteria, style and topics, and drafts questions (pasted questions are used word for word). It saves nothing; you review and save yourself. Quick-reply buttons offer the fixed choices. At the end it says "This interview has N questions. Preview them, download them, or edit them." Limits: messages up to 2000 characters, 10 turns a minute. Errors: "The interview setup chat is unavailable right now. Try again in a few minutes.", "Could not read that request. Say how candidates should be evaluated, or what to ask.", "This chat changed in another tab. Reload to continue.", "I could not draft enough usable questions. Try naming the topics to cover." The conversation is kept in your browser tab for 30 minutes of inactivity. It costs no AI credits.

Run it:
1. Move a candidate into the AI Interview round on the Pipeline. An invite opens and the candidate is notified; their window is the paper's window in days from now. Moving back in after the invite is completed or expired re-opens it with a new window.
2. Open the job's **AI Interview** tab: it lists every invited candidate with Rank, Candidate, Score, Verdict (Eligible, Borderline, Not eligible), Status and date. Completed interviews come first, highest score first (rank 1 has a crown). Filter by status (All, Completed, In progress, Not started, Expired). The pass mark shows at the top.
3. Click a row for the result drawer: verdict, **Score**, **Pass mark** (Met / Not met), each criterion with weight and score, and **Open report** for the full report (`/hirer/assessment-responses/:jobId/:attemptId`, opens in a new tab). A candidate who has not finished shows the status and "No result yet".
4. The report's "How the score was made" shows each criterion's points, the question average, and a Trust adjustment row when the proctoring Trust Score lowered the score by 1 or more. "Compared with this job" shows rank, average and top score once at least two interviews are done.

Scoring: the score is half the criteria score and half the question average; unanswered questions count as 0. The verdict is Eligible at or above the pass mark, Borderline when within 10 points below it, otherwise Not eligible. A low Trust Score subtracts one point per 10 points under 100 (never below 15 unless it was already lower; a score above 95 is stored as 95). The verdict never moves the candidate; you do. Grading can take a little while after submission; until then the report says it is not graded yet.

## Vendor

Vendors do not take or schedule interviews. If a candidate you represent has an interview scheduled, rescheduled or cancelled, your organization gets a notice. The AI Interview stage invite is not opened until the vendor has approved the application ("Your vendor hasn't approved this application yet...").

## Notifications and reminders

| Event | Who gets it |
|---|---|
| Interview scheduled, rescheduled, cancelled | Candidate (email with a calendar invite, in-app), panelists (invite with link and passcode), the hirer (confirmation email), vendor if represented |
| 24 hours and 1 hour before an interview | Candidate (not sent if the interview is cancelled or already completed) |
| Reschedule requested | Hirer sees "Reschedule requested" and a proposed time |
| Reschedule declined | Candidate |
| AI Interview stage invite | Candidate (email, in-app, push), with Start interview link; reminders 24 h and 2 h before close |
| AI assessment ready (AI job interview) | Every active hirer of the organization |
| Moving out of Interview with "cancel interviews" | Candidate (in-app) |

## Rules and limits

- Statuses: Scheduled, Rescheduled, Completed, Cancelled, No-show (shown as Cancelled; nothing in the product sets it).
- Live interviews: 15 to 480 minutes, default 60. Video needs a link unless Hi Hub Meet is on; In person needs a location. No date in the past. No clashing times for one candidate.
- Candidate reschedule reason: up to 1000 characters. Panelist link: valid 14 days, extended 14 days on reschedule.
- Scorecard: four scores from 0 to 100, locked after the candidate signs the offer.
- AI job interview: 15 to 45 minutes (default 20), answers up to 1500 characters, voice up to 3 minutes, video clip up to 60 MB (WebM or MP4), window opens 10 minutes before start and answers are accepted until 5 minutes after the end.
- AI Interview stage: desktop or laptop only, needs camera, microphone and entire-screen share; one sitting; paper 1 to 100 questions; length 5 to 60 minutes; window 1 to 7 days.
- Recordings (AI Interview stage and AI job interview answers) are intended to be deleted after 90 days; Hi Hub Meet recordings and transcripts are deleted after 90 days.
- A person always decides: AI scores, recommendations and verdicts never move a stage or make an offer.
- None of these AI features spends AI credits; the cost is recorded against the hirer who scheduled or set it up.
- App: the candidate app can list interviews, accept, and join a call, but cannot request a reschedule, take an AI job interview or take the AI Interview stage.

## Common problems

| Symptom | Why | What to do |
|---|---|---|
| Accept is missing | Already accepted, or a reschedule request is pending, or the interview is finished | Wait for the hirer's answer to your request |
| "This interview can no longer be accepted." | The interview changed while you clicked | Refresh the Interviews page |
| "This interview can no longer be rescheduled." | Already accepted, a request already pending, or finished | Ask the hirer directly |
| "This AI interview isn't open" | Before the window opens (10 minutes before start), after it closes, or the interview was cancelled | Open it from Interviews during its window |
| "The interviewer didn't respond. Try again." | The AI could not prepare questions | Press Start again |
| Hirer sees "Failed" and no assessment | The AI could not write it | Open View AI assessment, press **Retry assessment**, or score by hand |
| Hirer sees "Not taken" | The candidate did not answer in the window | Reschedule it (this resets an unanswered session) |
| Cannot reschedule an AI interview | The candidate is taking it right now | Wait until they finish |
| After rescheduling, candidate still sees "Submitted" | A completed or failed AI session is not reset by a reschedule | Schedule a new interview instead |
| "Use a laptop or desktop" | The AI Interview stage needs screen sharing | Open the link on a laptop, or use Copy link / Send link to email |
| Start interview stays locked | Camera, microphone or entire screen share is not ready | Fix each checklist item; share the entire screen, not a window |
| "Microphone blocked" or "Microphone stopped" | Browser permission or another app is using it | Allow access, close other apps and tabs, press Retry microphone |
| Interview paused with a dialog | Camera or screen share lost | Turn the camera on or share the screen again; the timer keeps running |
| "The live interview could not connect..." | Voice service unavailable or a bad connection | Check connection and microphone, press Retry |
| Move into AI Interview fails for the hirer | The job has no saved AI Interview paper | Save the paper on the job first |
| Hirer cannot edit the AI Interview paper | Candidates have already been invited or taken it | Nothing to change; the paper and settings are read-only once an invite exists |
| "Interview scoring is locked" | The candidate signed the offer | No further scoring possible |
| "This link is no longer active" (panelist) | The 14-day link expired or is not valid | Ask the hirer to reschedule the interview, which extends every panelist link by 14 days |
| Panelist passcode locked | 5 wrong passcodes | Wait 15 minutes, or ask the hirer to resend the passcode |
| Schedule form says "No candidates found in this stage" | No one is in that interview stage | Move a candidate into the stage first |
| Schedule interview is disabled | You have no published job | Publish a job first |
| Hirer sees a Date error | The date is in the past (compared with UTC date) | Choose today or later |
| Meeting link error | Link is empty or not a URL | Paste a full link starting with https:// |
| "This job is closed. Reopen it to move candidates or schedule interviews." | Job is Closed or Archived | Reopen or Restore the job |
| Can't find the AI Interview tab on the job | The job has no AI Interview round | The tab only shows when the job was set up with an AI Interview round (see the jobs guide (`04-jobs-and-discovery.md`)) |
| Call analysis shows "no speech" | The candidate spoke fewer than 40 words | Review the recording instead |
