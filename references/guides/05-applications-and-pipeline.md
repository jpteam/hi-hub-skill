# Applications and Pipeline

An application is one candidate's pursuit of one job. The candidate applies, the hirer moves the application through the job's pipeline (or rejects it), and a vendor approves the application first when the candidate is represented by an agency. The candidate can withdraw until an offer is sent. This guide covers what each role sees and does, what every stage means, and why an action is sometimes blocked.

## Contents

- Stages and what they mean
- Candidate: apply, track, withdraw, export
- Hirer: the job page and pipeline
- Vendor: approving applications and nudges
- Notifications
- Rules and limits
- Common problems

## Stages and what they mean

The hirer's pipeline has nine groups. The candidate sees slightly different names for two of them.

| Pipeline group (hirer) | What the candidate sees | Meaning |
|---|---|---|
| Applied | Applied | Application received. Screening (if the job has it) happens here; it is a check on an Applied candidate, not a separate stage. |
| Shortlisted | Shortlisted | Hirer likes the candidate. Every pipeline has exactly one Shortlisted stage right after Applied. |
| Assessment | Assessment | Candidate has a test to take (screening or round assessment). |
| (AI Interview round, a kind of Assessment round) | AI Interview | Candidate must take the AI interview (see the interviews guide (`07-interviews.md`)). |
| Interview | Interview | One or more interview rounds (for example Interview 1, Interview 2). |
| Offered | Offer | The hirer has sent the offer (SoW). Waiting for the candidate to sign or decline. |
| PreBoarding | Offered | The candidate signed the offer. The hirer then confirms the hire. |
| Hired | Hired | Hire confirmed. |
| Rejected | Rejected | The hirer rejected the application. |
| Withdrawn | Withdrawn | The candidate withdrew, or a vendor rejected it before the hirer saw it. |
| (Declined) | Declined | The candidate declined the offer. Shown as its own column on the hirer board, outside the nine groups. |

Notes on the table:
- Careful with the names: a candidate sees "Offer" when the offer has been sent, and "Offered" when it is signed. The hirer's "Offered" column is the "Offer" stage.
- Only Shortlisted, Assessment and Interview can hold custom rounds that the hirer named. The other stages are fixed.
- If the hirer named a round (for example "Technical round" or "Interview 2"), the candidate's timeline and the "stage moved" notice show that name instead of the group name.
- Applications waiting for a vendor show an amber "Pending" badge to the candidate, and do not appear to the hirer at all.

## Candidate

Applying itself is done with the Apply buttons on job pages (see the jobs guide (`04-jobs-and-discovery.md`)). This section covers what happens after.

### What happens when you apply

1. You press Apply on a job. You may add a cover letter (up to 5000 characters) and, where the job offers locations, your location preference ("Flexible" or specific places).
2. HI Hub checks, in this order: skill certification, whether the job is open, whether the job is restricted, whether you already applied, and whether you are in a cooldown. The first problem stops the application (see Common problems).
3. If you have no vendor, the application goes straight to the hirer at "Applied". If you are represented by a vendor, it waits as "Pending" for your vendor to approve it first (unless the vendor nudged you toward the job, in which case it is approved automatically).
4. You get an "Application sent" notice. The hirer gets "New Application Received".
5. If the job has a screening assessment, you are invited to take it (the invite can take up to about 10 minutes to arrive). A job can also auto-shortlist you or auto-reject you based on screening rules the hirer set.

### See your applications (web)

1. Sign in and open **Applications** in the candidate menu (`/candidate/applications`).
2. At the top, five tiles show counts: **Current applications**, **Offered**, **Hired**, **Withdrawn**, **Rejected**. Click a tile to filter the list to those stages.
3. Use the stage filter (multi-select, default "All stages") to pick any of: Applied, Assessment, Shortlisted, Interview, Offered, Hired, Rejected, Withdrawn, Declined, and AI Interview. "Offered" in the filter covers both the Offer and Offered (signed) stages.
4. Each row shows the company, job title, "Applied <date>", a stage pill, a fit percentage, an "Assessment due" pill when you still owe a test, and an amber "Pending" badge when your vendor has not approved yet. Withdrawn rows are dimmed.
5. Click a row to open its detail. On a wide screen the detail docks beside the list and the first row is already selected; on a phone it opens as a sheet.
6. The list refreshes itself every 30 seconds. Rows page 25 at a time (change the page size at the bottom).

If you have no applications you see "No applications yet" with a **Browse jobs** button. If a filter matches nothing you see "No applications in <stages>" with **Clear filter**. If the list fails to load: "Your applications did not load" with **Try again**.

Note: the page does not remember your selection or filter after a reload, and emails or notifications about an application open the list page (the first row), not that specific application.

### Application detail and timeline

The detail panel shows:
- Header: company (links to its profile), **View Job**, a share menu, and the **Withdraw application** icon when withdrawing is possible.
- Chips: stage, "Applied <date>", city, employment type, work mode, "Archived" (for rejected, withdrawn or declined), and "Pending vendor approval" if your vendor still holds it. Where assigned, "Location: <place>"; before assignment, "Location preference: <places>" or "Flexible".
- **Review offer** (goes to `/candidate/offers`) when the stage is Offer and the offer is waiting for you. It is not shown if you are represented, because your vendor handles the offer.
- Status notes: "Your vendor will accept this offer on your behalf." (represented, offer sent), "Offer declined - actions paused.", "Representation released - actions paused."
- **Get feedback** appears on rejected applications but is disabled today.
- Your assessment and AI Interview sections (hidden once withdrawn), your Job fit panel with the "How this is scored" toggle, and "About this role".
- **Application timeline** with a step count. It lists each stop oldest first: who moved you ("by <name>"), the date, "from <previous stage>", and a note in quotes if one is shown. Completed assessments also appear as "Screening assessment completed" or "Assessment round completed" with the date, a Score, "Passed" or "Below cutoff", and **View result**. The last stop says "You're here". Red stops mean Rejected, Withdrawn or Declined. While the application is still open the trail ends with "More stops appear here as your application moves."
- If a represented candidate's application reaches the Offer stage, the detail is meant to show the offer's start and end date and never any pay. Today the payload does not carry those dates, so they may not appear.

The trail shows only stage moves and assessment results. AI Interview results, interview scores and offer events are not in your trail. An "Interview - Completed" badge shows in the detail header when an interview has been completed.

### Withdraw an application

1. Open the application and click the **Withdraw application** icon in the header (web), or tap **Withdraw application** under View job (app).
2. Confirm. The web panel says "Are you sure you want to withdraw this application? This action cannot be undone." with **Cancel** / **Withdraw application**. The app sheet says "Withdrawing cancels any interview scheduled for this job and tells the hiring team." with **Keep application** / **Withdraw application**. No reason is asked.
3. You see "Application withdrawn." The row stays in your list as Withdrawn.

What withdrawing does:
- Every scheduled interview on that application is cancelled, and any AI Interview invite not yet started expires.
- The hirer is told ("Application Withdrawn") only if they could see the application. Your vendor is told too, if you have one.
- If your vendor had not yet approved it, it is closed so the vendor can no longer approve it and the hirer never sees it.

When you can withdraw: at Applied, Assessment, AI Interview, Shortlisted and Interview, and not when the application is frozen. You cannot withdraw once an offer has been sent (Offer), signed (Offered), or Hired, or after Rejected/Withdrawn/Declined. If an offer is on the table, decline the offer instead (see the offers guide (`08-offers-and-hires.md`)). You can apply to the same job again after withdrawing.

If a withdraw is refused you see "This application cannot be withdrawn in its current state."

### Re-applying

After Rejected, Withdrawn or Declined you can apply to the same job again. The same application row is reused and reset to Applied; the old timeline stays, followed by a new "Applied" stop. Any scheduled interview on it is cancelled. Applications in Offer, Offered or Hired block a second application to that job. If you have been rejected too many times by the same company (defaults: 3 rejections within 6 months, and the company can change those), applying to that company is blocked until the "resume" date shown.

### Export to CSV (web only)

1. On **Applications**, click **Export CSV** (disabled when you have 0 applications or an export is running).
2. The file `applications-<date>.csv` downloads, containing your own applications (id, job title, company, stage, source, vendor approval, applied date, frozen, rejected). The current stage filter is applied. You see "Applications exported."

### In the mobile app

The app's **Applications** screen (a tab beside Browse and Offers) is simpler:
- A filter bar opens a sheet of stages (All stages, Applied, Assessment, Shortlisted, Interview, Offered, Offer, Hired, Rejected, Withdrawn, Declined); one stage at a time. The X clears it. Dismissing the sheet without picking also clears the filter. The app's "Assessment" pill returns only older-style rows, so it can show different results from the web.
- Rows load 20 at a time as you scroll; pull down to refresh. The list also refreshes every 30 seconds, when the app returns to the foreground and when a push arrives.
- Tap a row for the detail: header, chips (stage, applied date, place, fit, work mode), **View job**, **Withdraw application**, and the timeline with notes.
- Not in the app: KPI tiles, CSV export, fit panel, assessment stops in the trail, the amber Pending marker (a vendor-held application just shows as Applied), Review offer, and chat.
- At the AI Interview stage the app shows "Please attend this interview on a desktop or laptop. It is not supported on mobile."
- Tapping a push about an application opens Notifications, not the application.
- "Application not found." shows if the application is beyond your first 100.

## Hirer

### Open the job page

1. Go to **Jobs** and open a job (`/hirer/jobs/:id`). A Draft job opens the job editor instead. A job from another organization sends you to the public job page.
2. Your plan must include the Jobs module; otherwise you see "Jobs is part of the plan" with **Upgrade plan**.
3. The header shows title, status, location or Remote, openings and dates, plus job actions (edit, close, reopen, archive, restore, publish; see the jobs guide (`04-jobs-and-discovery.md`)).
4. Above the tabs, the **stage strip** shows one segment per pipeline group (and Declined) with a count. Click a segment to filter the Pipeline tab to that stage; click it again to clear. On a job with an AI Interview round it shows AI Interview as its own segment.
5. Tabs: **Pipeline** (count of applicants), **Matches**, **Leaderboard** (only when the job has a screening or round assessment), **AI Interview** (only when the job has an AI round) and **Overview**. Pipeline is the default. The tab and view are kept in the page address.

### The Pipeline tab

- A search box ("Search candidates by name"), a **Filter by college** dropdown ("All colleges" first, from each applicant's latest college) and a **Board view / List view** toggle (default List). Name search and college filter work together and update the stage strip counts.
- Only applications that are active and visible to you appear. Applications waiting for a vendor are not shown anywhere.
- The pipeline refreshes every 30 seconds. If two people work on one card at once, the later change wins; nobody is locked out.
- On a Closed or Archived job the tab looks normal, but dragging, Move, Restore, Schedule and Reschedule show "This job is closed. Reopen it to move candidates or schedule interviews." (Archived: "This job is archived. Restore it to move candidates or schedule interviews.") and nothing moves. Reject, notes, cancelling an interview and opening a candidate's reschedule request still work. Reopening the job or raising openings unlocks it.

**List view** is one table: a select box, Candidate, Stage, Contact (email, phone), Job Fit (hover for the breakdown), Skills, Actions. It pages 25, 50 or 100 rows. Row actions depend on the stage: Reschedule (or **Review & Reschedule** when the candidate asked), Schedule on an Interview row with no live interview, **Send SoW** / **Edit SoW** on an Offered row, **Move** on every row except Withdrawn, plus **Manage in Paxi AI** on Hired rows when configured, and **Explore more candidates** on Rejected and Declined rows.

**Board view** has one column per round, grouped by pipeline group (or ten fixed columns for older jobs). Each column scrolls on its own. A card shows avatar, name (verified tick), title, assessment score pill, Job Fit badge, an add-note icon, a select box, a "Scheduled" chip for a live interview, and the stage's action buttons. Applied cards also show a screening verdict (passed, failed, not required) when screening is on. Click a card to open the candidate drawer; press and move past a few pixels to drag.

The score pill shows the score of the test that column runs (Applied shows the screening test, an assessment round shows that round's test).

### Move a candidate

Two ways, both one candidate at a time (there is no bulk move, bulk reject or bulk note):

- **Drag** a card to another column, or
- Click **Move** on a row (or **Restore** on a Rejected card).

Then a side panel "Move <name>" opens with the destination, an optional **Notes** field, an optional star rating (asked only for Assessment to Interview and Interview to Offered), and a "Cancel the live interview" choice when you leave Interview with a live meeting. Click **Move**. A toast confirms ("Moved to <stage>"); if it fails you get the error and the card returns to its column.

What is allowed:

| Destination | Rule |
|---|---|
| Applied, Assessment, Shortlisted, Interview | Allowed from any open stage. |
| Offered | Not by drag or Move. Choose Offered and **Confirm** to open the offer drawer. The stage changes only when you press Send there. |
| PreBoarding, Hired | Only after the candidate has signed the offer. Otherwise: "The candidate must sign the SoW before moving to this stage". Hired also needs an opening left. |
| Rejected | Allowed (use the reject panel). |
| Withdrawn, Declined | Never. Only the candidate sets them. They are not in the Move list. |

Moving out of a stage:
- From Withdrawn: not allowed.
- From Hired: only on contract-type jobs.
- From Rejected: allowed (restore). A contract that was revoked on rejection does not come back.
- Dropping a card outside any column shows "Drop not recognized"; dropping it on its own column does nothing.

Moving to **Hired**: a "Confirm candidate hiring" dialog shows (From and Hired, hiring notes). **Back to edit** returns; **Confirm hire** finishes, and a celebration shows ("Candidate hired!"). If all openings are filled you see "All N openings ... are filled", and for a job location with no openings left: "<city> has no openings left. Increase its openings to hire this candidate."

Moving into an **Assessment** stage invites the candidate to the test (within about 10 minutes). Moving into the **AI Interview** round creates the AI interview invite; if the job has no saved AI interview paper you get an error and the move does not happen. Moving into a Human Interview stage sets the candidate's interview type (Technical, HR, Cultural) from that stage; in the candidate drawer you can change one candidate's type while they are in that stage.

Every successful move sends the candidate an "Application Update" notice. If you cancel interviews while moving out of Interview, they are cancelled and the candidate is told.

### Send the offer from the pipeline

Choosing Offered, or using **Send SoW** on an Offered row, opens the offer drawer (content is covered in the offers guide (`08-offers-and-hires.md`)). Pressing Send there saves the contract, moves the application to Offered, and refreshes the pipeline. A job's Interview-to-Offered move stays blocked while any interview on the candidate is still open.

### Reject

1. Drop the card on **Rejected**, choose Rejected in Move, or use the reject action.
2. The "Reject <name>" panel opens. **Reason** is required (the button stays disabled until it has text; up to 1000 characters). Optionally cancel live interviews.
3. Click **Reject**. You see "Application rejected" and the candidate gets an "Application Rejected" notice.

You can reject from Applied, Assessment, Shortlisted, Interview, Offered and PreBoarding, but not from Rejected, Withdrawn, Hired or Declined. Rejecting a candidate who already signed revokes the signed contract, with no extra prompt. (Moving to Rejected with Move stores no reason, so use the reject panel when you want one on record.)

### Add a note

Click the note icon on a card, type in "Note for <name>", then **Add note**. You see "Note added" and it appears in the drawer timeline as "Note added" with your name. Notes work in any stage (even Rejected or Hired), up to 1000 characters, and send no notification.

### The candidate drawer

Click a card or row. The drawer shows identity and contact, applied date, current stage, **About**, **View profile**, and tabs **Fit & Skills**, **Assessment** and **AI interview** (only if the candidate has one). The **Application timeline** lists stage moves, notes, assessment results, AI interview completions and interview scorecards, newest marked "Latest", grouped Today / Yesterday / This week / Earlier, with a filter (All activity, Interviews, Assessments, Feedback) and Scorecard / Notes sub-tabs. Entries can offer **Submit score**, **View scorecard**, **Schedule interview** or **View offer**. Interview scoring and scheduling are in the interviews guide (`07-interviews.md`). If a candidate's account was deleted by an admin, the card disappears and changes are refused: "An admin deleted this candidate's account, so this application can no longer change."

### Compare candidates

1. On the job page, tick the select box on 2 to 4 cards or rows (the box does not exist on the all-jobs pipeline).
2. A bar shows "<n> selected", **Clear selection** and **Compare**. Under 2: "Select at least 2 candidates to compare." Over 4: "Compare takes up to 4 candidates. Deselect N candidates."
3. **Compare** opens "Compare candidates": HI Score, Job fit, current stage, experience, rate, and each job skill's verified level side by side, plus a **Ranking** (by Job fit, then HI Score, then verified skills, then experience). A lone leader on a measure gets a tag: Highest Job fit, Highest HI Score, Most experience, Most verified skills. Selection clears when you leave the Pipeline tab.

### Matches, Leaderboard, AI Interview, Overview

- **Matches**: candidates who fit the job. A scope control switches between "Qualified matches (n%+)" and "Show all candidates". Each row shows "Fit n%", "Why matched" and "Gaps" (up to 3 each). Self-declared skills show only under Gaps. The action is **Invite**; it reads Applied or Invited (disabled) once done. There is no college filter here.
- **Leaderboard**: assessment results (see the assessments guide (`06-assessments-and-proctoring.md`)).
- **AI Interview**: the ranked list of invited candidates (see the interviews guide (`07-interviews.md`)).
- **Overview**: job details (see the jobs guide (`04-jobs-and-discovery.md`)).

## Vendor

Open **Applications** (`/vendor/applications`). Two tabs: **Applicants** (default) and **Nudges**.

### Applicants: approve or reject

An application from a candidate you represent waits here before the hirer can see it.

1. Open the **Applicants** tab. The table lists applications of your represented candidates: Job, Candidate, Hirer, Source, Applied, Rate card, Duration, Start date, Actions.
2. Use search ("Search name, job, or hirer…"), the status control (All / Pending / Approved / Rejected / Withdrawn) and the Source filter (Direct Application, Vendor Nudge, Hirer Nominator). **Clear** resets them. Columns are sortable. Page sizes 25, 50, 100.
3. On a Pending row, click the **Approve** or **Reject** icon.
   - **Approve** needs no confirmation. You see "Approved <name>'s application". The application opens to the hirer (it shows in their Applied column), and the hirer and candidate are notified.
   - **Reject** opens "Reject application" with an optional Note (up to 2000 characters, "not shown to hirer today") and **Reject**. You see "Rejected <name>'s application". The application becomes Withdrawn; the hirer never sees it, the candidate sees it as Withdrawn, and nobody is notified. The candidate can apply again and it returns to Pending.
4. Click a row for the applicant drawer: candidate, status badge (Pending, Approved, Rejected, Withdrawn, Not required), source, job, hirer, job type, rate card, and for contract and intern jobs the duration and start date. Approve/Reject appear for Pending rows only. Its timeline reads "Application submitted", then "Vendor approved", "Vendor rejected", "Withdrawn by candidate" or "Awaiting vendor review", then "Stage: <value>".

Rules for vendors:
- Approve only what you will stand behind: approval opens the application to the hirer.
- If the candidate withdrew first, you cannot approve or reject: "The candidate withdrew this application, so it can no longer be approved or rejected." The row shows a "Withdrawn" badge.
- A second approve or reject of the same row is refused (it is no longer Pending).
- A candidate you released leaves the list. Their pending applications are marked withdrawn-on-release.
- The Source filter only filters the page you are on, and "Vendor Nudge" will not match anything here because nudge-sourced applications are not listed.
- The list refreshes every 30 seconds. All text on this page is English only.

### Nudges tab

Lists the nudges you sent (one per candidate and job, latest wins). Search, a status control (All / Pending / Accepted / Rejected), sortable columns, paging 25/50/100. Pending and Declined nudges show a **Re-nudge** icon: "Candidate re-nudged successfully" or "Failed to re-nudge candidate". Click a row to open the nudge drawer. How nudges are sent and accepted is in the jobs guide (`04-jobs-and-discovery.md`).

## Notifications

| What happened | Who is told |
|---|---|
| Candidate applies (not held) | Hirer users of the job's organization: "New Application Received" (email has a **View application** button to the Pipeline list). Candidate: "Application sent". |
| Candidate applies (held for vendor) | The vendor organization. No notice to the hirer yet. |
| Vendor approves | Hirer and candidate, as for a normal apply. |
| Vendor rejects | Nobody. |
| Hirer moves a candidate | Candidate: "Application Update" naming the new stage by its round name (email links to `/candidate/applications`). Moving to PreBoarding sends no email. |
| Moved into the AI Interview round | Candidate: "AI interview assigned" with the end date and a **Start interview** link (desktop only). |
| Hirer rejects | Candidate: "Application Rejected". If a signed contract was revoked, candidate and vendor are told the offer was revoked. |
| Interview cancelled by moving out of Interview | Candidate (in-app). |
| Offer sent | Candidate (stage becomes Offer); vendor if represented. |
| Candidate withdraws | Hirer (if it could see it) and vendor: "Application Withdrawn". |
| Hirer adds a note | Nobody. |

## Rules and limits

- Cover letter: up to 5000 characters. Withdraw reason: none asked. Hirer reject reason: required, up to 1000. Hirer note: 1 to 1000. Move notes: up to 1000. Rating: 1 to 5 stars, always optional. Vendor reject note: up to 2000 (not stored).
- One active application per candidate per job. Rejected, Withdrawn and Declined applications can be re-applied to; Offer, Offered and Hired block it.
- Apply is refused if the job is not published and active, so Closed, Archived and Draft jobs cannot be applied to.
- If a job requires skills and the candidate has no active certification in any of them, apply is blocked until one is certified (one is enough).
- Restricted (gated) jobs only accept candidates whose vendor is allowed or who are allowed to apply on their own, unless a pending nudge or nomination exists.
- Cooldown: default 3 rejections within 6 months by the same organization blocks a new application there.
- A represented candidate's application is always held for vendor approval, except when the vendor sent a nudge.
- Hirers can never move cards to Withdrawn or Declined, to Offered by drag, or to PreBoarding/Hired before the offer is signed.
- Hired cards on non-contract jobs cannot be moved; Withdrawn cards cannot be moved.
- No bulk actions for hirers. Compare takes 2 to 4 candidates.
- A closed job or a job whose openings filled up locks moves, scheduling and sending offers. Reject, notes and cancelling interviews stay available.
- The pipeline Pipeline-tab count is the job's applicant count; it does not go down when applications are withdrawn or rejected.
- Lists refresh every 30 seconds on web and in the app.

## Common problems

| Symptom | Why | What to do |
|---|---|---|
| Apply is blocked with a skills message | The job lists required skills and you hold no active certification in any of them | Take a skill test for one required skill, then apply again |
| "This application cannot be withdrawn in its current state." or no Withdraw button | The application is at Offer, Offered, Hired, Rejected, Withdrawn or Declined, or frozen | If you have an offer, decline it from Offers; otherwise nothing to withdraw |
| Apply is blocked, saying you applied already (409) | An active application already exists on that job (including Offer/Hired) | Open Applications and find it; withdraw it first if you want to re-apply |
| Apply is blocked with a resume date | Cooldown after repeated rejections by that company | Apply again after the shown date |
| Apply blocked on a restricted job | Your vendor is not allowed, or the job does not accept standalone candidates | Ask your vendor, or wait for a nudge or nomination |
| Candidate sees "Pending" and the hirer sees nothing | Your vendor has not approved yet | Ask your vendor to approve it in Applications |
| Vendor Approve/Reject shows the "candidate withdrew" message | The candidate withdrew first | Nothing to do; the row shows Withdrawn |
| Hirer: dropping a card on Offered does not change the stage | Offered happens only when the offer is sent | Confirm in the Move panel, then press Send in the offer drawer |
| Hirer: "The candidate must sign the SoW before moving to this stage" | PreBoarding and Hired need a signed offer | Wait for the candidate to sign, then move |
| Hirer: "This stage transition is not allowed." | The move is not permitted (for example from Withdrawn, to Withdrawn/Declined, or Hired on a non-contract job) | Pick another stage; those states are set by the candidate or are final |
| Hirer: "All N openings ... are filled" or "<city> has no openings left..." | The job or that location has hired as many as it needs | Raise the openings on the job, then try again |
| Hirer: "This job is closed. Reopen it to move candidates or schedule interviews." | Job is Closed (or Archived, or filled) | Reopen or Restore the job. You can still reject and add notes |
| Hirer: move into AI Interview fails | The job has no saved AI interview paper | Set up the AI Interview on the job first |
| Hirer: Reject button disabled | The reason is empty | Type a reason |
| Hirer: Compare button disabled | Fewer than 2 or more than 4 selected | Select 2 to 4 |
| Hirer: card disappeared or "An admin deleted this candidate's account..." | The candidate's account was deleted | Nothing to do; the board reloads without them |
| Hirer: a candidate you expected is missing from the board | They are waiting for vendor approval, or a name/college filter is on | Clear the filters; the vendor must approve first |
| Candidate: clicking an email or notification lands on the wrong application | Links open the list, not the specific application | Find the application in the list |
| Candidate: Review offer is missing | You are represented (your vendor handles the offer), or no offer is waiting | Check with your vendor, or look under Offers |
| Candidate: "Get feedback" does nothing | It is disabled in this release | No workaround yet; the button is a placeholder |
| Candidate: stage filter gives different results on app and web | The app's "Assessment" pill matches older-style rows only | Use the web, or filter with "All stages" |
| Vendor: Source filter "Vendor Nudge" shows nothing | Nudge-sourced applications are not listed here | Use the Nudges tab |
