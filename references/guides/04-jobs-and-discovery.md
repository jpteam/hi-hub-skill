# Jobs and discovery

Hirers write and publish jobs in a three-step job composer (or with an in-app AI job assistant), and find candidates in a talent pool. Candidates find jobs through search, recommendations and shared links, and vendors browse jobs and nudge the candidates they represent. A "Fit score" ranks jobs for candidates and candidates for jobs. It is calculated by fixed rules, not by AI.

## Contents

- Job statuses at a glance
- Hirer: post a job (assistant or composer), job form fields, pipeline, screening gate, publish checklist, draft/edit/duplicate/close/reopen, jobs list, invite to apply, talent pool, tags, filter chat, matched candidates
- Candidate: find and apply to jobs, filters, eligibility, save, recently viewed, recommendations, app differences
- Vendor: jobs page and nudges
- Admin
- Visitors: public job pages and share links
- Fit score (including the personality dimension)
- AI features and credits
- Rules and limits
- Common problems

## Job statuses at a glance

| Status | Meaning | Who sees it |
|---|---|---|
| Draft | Being written. Not visible to candidates or vendors. | Hirers of the organization |
| Published | Live. Candidates and vendors can find it (subject to hiring mode, see below). | Everyone allowed by the hiring mode |
| Closed | No longer taking applications. Closes by hand, or automatically when hires reach the number of openings. | Hirers; a candidate who already applied sees it as closed |
| Archived | Put away. Read-only. | Hirers |

- A closed job can be reopened (back to Published) from the jobs list. If every opening is filled, reopening is refused until openings are raised.
- A target close date only sends reminders (7 days and 1 day before, to the person who created the job). It never closes the job by itself.
- A job is only open to candidates and vendors while its organization is active, verified and its Hirer identity is enabled. If an admin suspends the organization, its jobs disappear from search, dashboards, saved lists, invitations, nudges and public pages without changing their status. They return when the organization is restored.

---

## Hirer

Needs a plan that includes the Jobs module (and the Candidates module for the talent pool). On a plan without it you are blocked from those pages. Admins are not hirers: they see an empty jobs list.

### Post a job: choose how

1. Go to **Jobs** (`/hirer/jobs`).
2. Click **Post job** (toolbar, or in the empty state). A menu offers:
   - **Create with the assistant** (`/hirer/jobs/new/assistant`): chat with the AI job assistant.
   - **Write it myself** (`/hirer/jobs/new`): the job composer form.
3. Hirers can also build drafts from their own AI tool (see the HI Hub MCP guide (`../mcp-connect.md`)).

### Write it myself: the job composer

The composer has three steps in a header stepper: **Job details** (the Overview), **Hiring pipeline**, and **Review & publish**. A step shows a check when it has no open issue. Footer buttons: **Back**, **Next** (or **Review**), **Save draft** on every step, **Publish job** on the Review step, and **Clear** (new job) or **Discard changes** (editing) on the left.

**Autosave.** On a new job the form saves 500 ms after your last change, both in your browser and to your account (an account draft per user and organization). Reopen Post a job and it restores whichever was saved later. A form with nothing entered is not saved. **Clear** empties the form and both drafts ("Form cleared"). Closing (X) leaves at once with no prompt: a new job's form survives, but unsaved edits to an existing job are lost.

**Fill form from JD.** Click the JD banner or the floating mascot to open the **Fill form from JD** drawer.
1. Choose **Upload JD** (PDF, DOC, DOCX or TXT, up to 10 MB) or **Paste JD** (100 characters or more).
2. Click **Fill form**. The footer reads "Reading your JD...".
3. A green toast says "Filled N fields from your JD". If everything was already filled you see "Nothing new to fill from your JD".
- It fills only empty fields. Nothing is saved until you save. Check every value it filled.
- Multi-location JDs add one location row per place named. Notice period and shift are filled only if the JD states them and the fields are empty.
- Skills it could not match to the catalog show under nice-to-have skills as "Skills not in the catalog: n" with **Review**. Review opens a drawer with a **Request** button per skill and **Request all**. A skill is never requested unless you press a button. A requested name reads Requested.
- JD errors: too short; "It may be scanned or protected. Paste the JD text instead." (scanned PDFs are not OCR'd); not a job description; "That file is over 10 MB"; wrong file type; reading is unavailable right now; "Too many JDs in a minute" (limit 5 per minute). Japanese and other non-English JDs are translated to English; a TXT file must be UTF-8.
- Running it again may return different values; it only fills fields still empty. It costs no AI credits.

### Job form fields and their rules

**Job details step** (cards, two columns on wide screens):
- **Title**: 2 or more characters to save a draft. The assistant and composer both need a title.
- **Description, Responsibilities, Requirements**: description is needed to publish.
- **Skills**: at least one **required skill**, each with a level (the composer adds new ones at Intermediate; publish needs an explicit level on each). **Nice-to-have skills** carry no level. The search shows skills containing what you typed or another name for the same skill. If nothing matches, the empty state shows **Request skill**: it sends the typed name to HI Hub staff for review (the request stays Pending), shows a success or failure toast, and on success clears the search. On failure you keep what you typed. Duplicate or already-catalogued names are refused.
- **Job type**: Full-time, Contract or Internship. Changing type resets the salary period to the default (Full-time Annual, Intern Monthly, Contract Hourly). Contract and Internship offer Hourly or Monthly; Full-time offers Monthly or Annual. Contract needs start and end dates. An unpaid internship is allowed.
- **Changing type on a live job** that has applications first asks you to confirm in a side drawer (cancel keeps the current type). Applicants who have not yet reached an offer are notified. Applicants at offer, pre-boarding or hired keep the terms they were offered (salary, period, dates, joining timeline).
- **Work mode / Visibility**: Onsite, Hybrid, Remote. Onsite or Hybrid need a country and city to publish; Remote does not.
- **Location**: country, state, city. You can add up to 20 locations, each with its own **openings** (1 to 100000); the job's total openings is the sum (for example Chennai 3 plus Bengaluru 2 reads 5). Once a job has been published you cannot remove a location ("A location cannot be removed once the job has been published"), and a location with active applicants cannot be removed. A location's openings can only go up.
- **Shift** (optional): India, US, UK or Japan.
- **Experience**: minimum and maximum years. The minimum cannot be above the maximum ("experienceMin cannot exceed experienceMax").
- **Notice period** (optional): the longest candidate notice you accept: 0 days (Immediate joinee), 14 days, 30 days, 3 months, 6 months. Candidates whose notice is longer get a soft warning and a lower Fit on that part; they can still apply.
- **Education**: minimum qualification (Any, Diploma, Bachelor's, Master's, PhD).
- **Languages**: with required proficiency.
- **Salary**: currency INR, USD or JPY (defaults to your organization's currency), range min and max. Salary is optional; if both are empty candidates see "Salary not disclosed". If both are set, max must be at least min. Currency is locked once a job is published.
- **Openings**: at least 1; a blank or too-low value is set to 1. Openings can only be increased on an existing job: "Openings can only be increased. Minimum allowed: N".
- **Target close date**: today or later ("Target close date cannot be in the past"). Hirer-only; candidates never see it. Used for reminders.
- **Joining timeline**: Immediate, Within 15 days, Within 30 days, Within 60 days, Flexible. Candidates see it as a chip (for example "Immediate joiner", "Joins within 15 days").
- **Project details** (up to 4000 characters) and **project type** (Client project or In-house project). Candidates see them after Requirements.
- **Benefits**: up to 20, each up to 120 characters; picked from suggestions (health, paid time off, learning, flexible hours, remote, equipment, relocation, visa, bonus, meals) or typed. Duplicates are merged, including the same suggestion in different languages.
- **Hiring process (hiring mode)**:
  - **Open**: any candidate who passes the rules can see and apply (shown to hirers as "Open to applicants").
  - **Gated** ("Invite only"): only selected groups can see it. Pick approved **vendors** (the first 100 vendor organizations by name) and/or approved **institutions** (colleges), and optionally switch on **Allow standalone candidates** (candidates with no vendor or institution). A Gated job needs at least one vendor or institution on the list to publish. Candidates also see a gated job if they have a pending invitation or vendor nudge for it. Gated jobs list approved vendors and institutions by name on the Review step.

**Hiring pipeline step**
- **Use existing**: pick a built-in template (Standard, Campus, Engineering, Executive Hiring) or one of your team's saved templates. Clicking a card applies it at once; **Set up** copies it into Build your own so you can edit it as this job's own pipeline (edits never change the template).
- **Build your own**: a route map: Applied, a fixed **Shortlisted** stage (cannot be removed, renamed or moved), up to 5 **Interview** stages (each with a type: Technical, HR or Cultural; default Technical), up to 5 **assessment rounds**, one **AI Interview** round, Offer and Hired, plus an optional **screening gate**. Round names must be unique and not match a system stage name ("Round name collides with system stage"). Blank or duplicate names are dropped. Up to 30 rounds in a template.
- Switching between Use existing and Build your own keeps both setups.
- **Save as template**: saves your flow (interview types, screening gate without its job-specific questions, AI interview settings) as a team template and toasts its name. It then reads Saved as "<template name>" while everything still matches; any other edit offers Save as template again. When a job with custom rounds is published, a team template named after the job title is created automatically (skipped if the name is taken).
- Assessment rounds open the assessment builder, and the AI Interview round opens its setup (see the assessments and interviews guide (`06-assessments-and-proctoring.md`, `07-interviews.md`)s).
- If the template list fails to load, Build your own is still available.

**Screening gate** (optional filter that runs when candidates apply)
- Methods: **Assessment score**, **HI score**, **Experience**. All chosen methods must pass. Pass mark and minimum HI score accept 0 to 100 ("Set an assessment pass mark from 0 to 100", "Set a minimum HI score from 0 to 100"); out-of-range blocks publishing.
- **Auto-shortlist**: candidates who pass are shortlisted automatically.
- Candidates see a summary of the gate (methods, thresholds, whether there is a test and how long) but never the questions.

**Review & publish step**
- Read-only cards per section marked **Complete** or **Needs attention**, each with **Edit** to jump back. Notice period and shift are listed.
- Validation messages appear only after you try to publish, then update live.

### Publish, save a draft and what the buttons do

- **Save draft** needs only a title of 2 or more characters ("Add at least a job title to save as draft", "Job title must be at least 2 characters"), valid round names and no past close date. It toasts "Draft saved!" and returns you to the jobs list. A saved draft is your job in Draft status, not visible to candidates.
- **Publish job** runs a checklist: title, description, at least one required skill with a level, openings, salary max at least min (when both set), country and city (unless Remote), contract dates (Contract), vendor or institution list (Gated), and assessment/AI interview setup. If something is missing: "Fill in the required fields to publish this job. They are marked below." The sections say Needs attention and the first problem is focused.
- On success: "Job published!" and the job's page opens (`/hirer/jobs/:id`). Publishing builds assessments and the AI interview paper first. If one cannot be built: "Job saved but not published: its assessment couldn't be set up (reason). Publish again once that's fixed." A new job is then left as a draft.
- Failures keep all your values and toast "Failed to publish job", "Failed to update job" or "Failed to save draft" with the reason.
- Buttons are disabled while saving.

### Create with the assistant (in-app AI job assistant)

Route: `/hirer/jobs/new/assistant`. Each Post job click opens a new chat; an earlier chat is never resumed (its draft stays in your jobs list).

Layout: chat on the left with a live status (Online, or Reading your JD), a preview/edit panel on the right (below 1024 px a Chat / Job post switch shows one at a time). The stepper reads Role basics, Skills, Pay and perks, Hiring pipeline.

1. The empty chat offers three cards: **Upload a JD**, **Paste a JD** (asks for the full text) and **Start from scratch**. You can also type, attach a file (PDF, DOC, DOCX, TXT up to 10 MB), drag a file onto the chat, or dictate with the microphone button (browser speech recognition; you see a named message if the mic is blocked or unsupported).
2. A first message of 100 characters or more, or an attached file, is read as a JD. A shorter first message becomes the job title.
3. The assistant works like a senior recruiter: it fills in what you said, infers the rest (for example seniority from years of experience, required skills from the title, 5 to 8 responsibilities, a short description) and asks about what matters most (location, pay, openings, contract dates, focus of a broad title). It never invents pay, location, languages, benefits, contract dates, education or who can apply. If you give no job type or work mode it assumes Full-time and Onsite and one opening, and says so.
4. Replies are short, with tappable suggested answers. While it works you see rotating status lines such as "Sizing up the role" or, for a JD, "Skimming your JD".
5. Preview shows the post as candidates will see it; "Not added yet" marks empty parts. Switch to **Edit** at any time to use the full form (tabs **Role**, **Details**, **Hiring pipeline**). Edit is always available. If no draft exists yet, your next message saves what you filled in as a draft and the assistant builds on it.
6. Your edits in the form are saved before every message, so the assistant treats them as decisions and does not undo or re-ask them. If they cannot be saved: "Couldn't save your edits, so the message wasn't sent. Fix the highlighted fields, then send it again." and your text stays in the box.
7. While the assistant answers, the form is read-only: "The assistant is updating this job. You can scroll and read; editing comes back when it replies." It reloads with the assistant's changes.
8. If the assistant wants to change a field you set yourself, it asks. Answer "Keep the form values" to keep yours (it won't ask again in that chat) or "Use yours"-style wording to accept its value.
9. **Reply to a part**: hover (or on touch always see) a small reply icon beside a heading in Preview or Edit. It opens the chat with "Replying to <part>" above the box; **Cancel reply** removes it.
10. **Hiring pipeline** changes: the assistant only changes the pipeline when you ask. It can add, rename, reorder or remove rounds (shortlist, assessment up to 5, AI interview, interview up to 5 with Technical, HR or Cultural), apply a saved template, set the screening gate, write an assessment (screening test or a round, including adaptive "Galton" tests) and set up an AI interview. A test you ask for goes live as soon as it is saved. Changes to a test are applied at once and the reply says what changed. It never suggests auto-reject and only turns it on if you explicitly ask in that message, and then says it rejects candidates without a review. Setup of tests and AI interviews opens in place inside the Hiring pipeline tab (no build-method choice; change things in words).
11. A turn that writes a test can take up to about two minutes.
12. Footer (Preview and Edit): **Unsaved changes** with **Discard** while edits exist, then **Save draft** (saves, closes to the jobs list, "Draft saved") and **Publish job** (runs the publish checklist; a gap opens Edit on the first failing field; success publishes and opens the job). On a live job the footer holds **Save changes** alone ("Job updated!") with the note "Live job: changes save straight to the posted job".
13. **Close** leaves at once and ends the chat; only unsaved form edits ask "Leave with unsaved changes?" with **Stay** and **Leave without saving**. A reload or Close loses the chat transcript, not the saved job.
- Candidate-facing answers are kept in English; the chat keeps a message you sent and retries a failed one without charging twice.
- Cost: each message you send is one AI credit charge (see AI features below). A failed turn is refunded.
- Editing a job with the assistant: on `/hirer/jobs/:id/edit` click **Edit with assistant** (footer). With unsaved changes you get "Save or discard your changes before opening the assistant." The chat asks "What would you like to change in <title>?" with three suggested changes. On a posted job the assistant keeps the form's locks (pipeline and screening rules and live tests do not change; a closed job takes only openings) and never talks about publishing.

### Jobs list

Route `/hirer/jobs`.
- Toolbar: search (title and location words), **Status** (multi), **Job type**, **Visibility** (Onsite, Hybrid, Remote), **Skill**, **Sort** (Newest, Oldest, Title A-Z, Title Z-A), **Clear** (toasts "Filters reset"), **Post job**. Filters beyond status and sort run in the browser over your first 200 jobs.
- Columns: Role, Access ("Invite only" or "Open to applicants"), Status (Published green, Draft amber, Closed red, Archived grey), Applicants and matched, Posted. Below 768 px each job is a card. Page size 25, 50 or 100.
- Clicking a Draft opens the editor; any other row opens the job page (`/hirer/jobs/:id`, where Close, Archive, Restore and the matched candidates live; see the applications guide (`05-applications-and-pipeline.md`)).
- Row menu: **Edit job** (Published) or **Continue editing** (Draft); **Reopen** and **Increase openings** (Closed); **Share** (Published: Share in community, social links, Copy link). Archived rows have no menu. There is no Duplicate, Close or Archive item in the row menu.
- **Reopen** toasts "Job reopened". If all openings are filled: "All N openings for this job are filled. Increase the number of openings before reopening." and the edit form opens in openings-only mode.
- Empty states: "No jobs yet" (with Post job), "No jobs match these filters" (with Clear filters). Load error: "Jobs could not be loaded." with Retry.

### Edit a job

Route `/hirer/jobs/:id/edit` (older links like `/hirer/jobs/create` redirect to the new paths).
- **Draft**: Save draft and Publish job.
- **Published**: **Save changes** only; it stays Published and the publish checklist applies ("Fill in the required fields to save your changes."). The whole pipeline is locked: "Pipeline is locked because this job has already been posted." Currency is locked.
- **Draft with applicants**: you cannot switch template or remove existing rounds; you can rename, reorder and add rounds.
- **Closed**: only openings can change. The callout reads "This job is closed. N of M openings are filled, so every other field is locked." Raising openings (or a location's openings, or adding a location) above the number hired reopens the job: "Openings increased - job reopened"; otherwise "Openings updated".
- **Archived**: read-only.
- **Discard changes** restores saved values ("Changes discarded").
- The last save wins if two people edit the same job at once.
- Removing an assessment round retires its test first.

### Duplicate a job

Route `/hirer/jobs/:id/duplicate` opens the composer with the source job's values as a new, unsaved job. Unlimited openings become 1 and a past close date is dropped. Applicants, status, dates and the saved AI paper are not copied. There is no button for it in the list: it is reached by URL.

### Invite a candidate to apply

From the talent pool (below), open a candidate's drawer and use **Request to apply**.
1. Pick one of your published jobs (each shows the candidate's Fit).
2. A job you already invited the candidate to, or that they already applied to, is disabled. With no published job the button is disabled: "Publish a job first to invite this candidate."
3. The candidate gets a "New Job Invitation" notification and sees it under Recommendations. A declined invitation does not stop you inviting again. An active application of any kind (including rejected or withdrawn) blocks a new invitation.
4. On a Gated job you can only invite candidates inside the gate.

### Talent pool: Talent Discovery and search

Route `/hirer/candidates` (needs the Candidates module). It opens on **Talent Discovery**; add `?view=search` or click **View all candidates** for the search view.

**Talent Discovery**
- Shows the pool count and an orbital picker of categories: skills, experience, degrees, institutions, location, job roles, languages, work preference. Each opens a searchable panel (14 per page) with live counts. Location shows each city's candidate count, cities with candidates first.
- **View all candidates** and **Clear all**. Load error: "Could not load the candidate pool overview." with Retry; when busy: "Search is busy right now. Try again in a few seconds."
- **Candidate-filter chat**: type (or dictate) what you want, for example "React developers in Chennai with 3+ years", then press Enter or Send. It adds filters as chips, replies (for example "Added React, Chennai, 3+ years experience."), and narrows the list. Say "remove React" to drop one, "clear all" to empty everything, "any experience" to clear the range. Values with no exact match are not applied and are listed ("Couldn't match: ..."). Institutions can be added by name. **Close chat** clears the transcript. It never ranks candidates. See AI features for cost.

**Search view**
- Filters: location (country, state, city), skills (with **Any skill / All skills** once two or more are chosen), tags, talent source (Standalone, Any vendor, a vendor), institution, degree, languages, work preference, experience range, availability. Free-text search covers name, title, summary, city, skills, work history, education and your tags. Several words must appear together as one phrase in one field; terms match from the start of a word; a one or two letter term matches whole words only.
- Sort: HI score or experience, ascending or descending (default HI score descending). Page size 25, 50 or 100. Result paging stops at 10,000 rows.
- The list refreshes by itself every 30 seconds.
- Each row shows name, verified tick, vendor badge, title, place, experience, HI score, skills (certified first) and tags. Hover the HI score for its split (Onboarding, Skill tests, Courses, Bonus). A Fit figure appears per row only when you pick a job to match against.
- The drawer shows the profile. A full profile is available only for candidates you have shortlisted (or further: interview, offered, hired); otherwise: "Shortlist this candidate to view their full profile". If your subscription's candidate access is locked, the drawer shows a locked pane. "Profile unavailable" has Retry.
- Empty: "No candidates match these filters" with **Reset filters**.

**Tags**: private to your organization but visible to all your colleagues. In the drawer click **Add tag** to pick an existing tag or type a new one (1 to 100 characters). Toasts: Tagged "x" / Removed "x". Re-adding a removed tag restores it. Tags can then be used as a filter.

### Matched candidates (on a job)

On the job page (`/hirer/jobs/:id`, Matches tab):
- The list shows candidates ranked by Fit, then HI score. **Qualified matches** shows those with Fit of 70% or more; **Show all candidates** lifts the threshold. Rows show reasons, gaps and whether the candidate was invited or applied.
- On a Gated job only candidates inside the gate appear.
- Search by name, title or city. The **Filters** button opens a panel with **College**, **Location**, **Skills** (plus "Certified candidates only"), **Experience** (Any, 0-1, 1-3, 3-5, 5-8, 8+) and **Candidate type** (All, Represented by a vendor, Applies directly). Choices change only when you press **Apply filters** (**Clear all** empties the draft). Applied values appear as chips you can remove one by one. Filters apply only to the Matches list, not the Pipeline tab.
- Hirers can see a candidate's Fit split for a job and the Fit of one candidate across their published jobs. Candidates outside your pool give "private" errors.

---

## Candidate

### Find and apply to jobs (web)

Route `/candidate/jobs`. Four tabs: **Search**, **Saved**, **Recently viewed**, **Recommendations**. Older links (`/candidate/saved-jobs`, `/candidate/recently-viewed`, `/candidate/recommendations`, `/candidate/nudges`) redirect to the matching tab.

Which jobs you see: published, open, with openings left, and, for Gated jobs, only if you have a pending invitation or vendor nudge, or your vendor or your institution (as an active student) is on the allow-list, or the job accepts standalone candidates and you have no vendor. Otherwise you get "Job not found".

1. Open Search. The first job opens in the side drawer (on a narrow screen tap a row to open a sheet).
2. Type in the search box (title, company, skill, location). Phrases like "full time", "contract", "onsite", "hybrid", "remote" become filters. The search text is not kept after a reload.
3. Filters: **Country** and **City** (multi-select; cities follow the countries picked), **Work mode** (Remote, Hybrid, Onsite), **Job type** (Full-time, Contract, Internship), **Fit** (Any, 50, 60, 70, 80, 90, 95 percent and up). Sort: **Best match** (default, highest Fit first) or **Newest**. **Clear** resets. Below 900 px width the country, city, mode, type and fit filters are hidden (search and sort stay). Switching tab clears filters.
4. Rows show company, title, meta, Fit with a "fit" tag, stage pill, pay and a save (bookmark) toggle. Page size 25, 50 or 100.
5. Click **Apply now**; "Confirm your application" appears. Click **Confirm**. "Application launched" shows briefly.

Job drawer contents: header (company, title, place, joining chip such as "Immediate joiner"), your Fit with its split ("How this is scored" toggle shows other factors: experience, language, location, work mode, salary, notice period, and personality when the job has one; a missing item reads like "Add notice period" or "Not assessed"), required and nice-to-have skills with your certification state, screening step note, About, Essentials (including Shift and Notice period when set), languages, Responsibilities, Requirements, Project details with a Client project or In-house project pill, Benefits.

**Eligibility: what the Apply button says**
| Button / message | Meaning |
|---|---|
| Apply now | You can apply. |
| Apply through {vendor} | You are represented; your vendor handles the application. |
| Applied | You already applied. A job you were rejected from, withdrew from or declined can be applied to again. |
| Certify a skill to apply (assessment required) | You need a certified required skill first. The message names the skills. |
| Applications paused | Cooldown: you have had too many rejections from this organization recently. The message gives the date you can apply again. |
| Not open to your applications | Gated job and you are not eligible: "This job is only open to candidates from the vendor partners the hirer selected." |
| No longer accepting applications | Job closed. Pill "Closed to new applications". Share is hidden. |

- Apply is disabled for Applied, closed, cooldown, assessment-required and gated verdicts.
- Soft warnings (amber pills under the Apply button, never block): experience below the job's minimum ("Role needs X-Y years, you have Z.") and notice period longer than the job accepts. They are hidden once you have applied.
- Experience, notice period, and (in the app) CTC gaps can lower Fit; they never stop you applying (except the app's missing CTC/notice bar, which is only a prompt).
- On a job with several locations, the apply step asks your location preference (one place, several, or flexible). A full place shows "No openings left" and cannot be picked.
- Errors name what is wrong (certification refusal names the skills; cooldown names the resume date).
- **Withdraw** shows on an applied job whose stage is Applied through Interview; toasts "Application withdrawn." (rules in the applications guide (`05-applications-and-pipeline.md`)).
- **Save**: the bookmark toggles saved state. **Share**: LinkedIn, X, WhatsApp, Email, **Copy link** ("Job link copied"); hidden for closed jobs.
- A closed job you open by link with `single=true` shows only that job with no tabs or filters.
- Opening a job adds it to Recently viewed once.

**Saved** tab: your bookmarked jobs ("Nothing saved yet" when empty). A saved job that has closed or filled disappears from Saved.

**Recently viewed** tab: jobs you opened. There is no button to clear it.

**Recommendations** tab (invitations): one row per job, mixing hirer invitations ("Hirer nomination") and vendor nudges. Each shows time left ("Nd left", "Nh left", "Nm left"); an expired invitation says Expired and both buttons are disabled.
- **Accept recommendation**: toasts "Accepted - sent to your vendor for approval." (if you are represented), "Accepted - you're now in the hirer's pipeline." or "Accepted - you have been added to the pipeline."
- **Decline recommendation**: "Declined."
- Accepting a vendor nudge needs the required skill certification. Accepting a hirer invitation also needs one completed assessment attempt, otherwise you are told to get certified first.
- A recommendation can still list for a job that has since closed.

**Errors on the Jobs page**: "You appear to be offline", "Your session has expired" (Sign in), "You don't have access to jobs", "The job index did not respond" (Try again / Reload page). Empty: "No jobs to show"; with filters "No jobs match these filters" (or "No job reaches N%" with **Lower to 80%** when fit is above 80).

### Job feed on Home

Candidate Home shows your top 10 recommended jobs, ranked by Fit then newest, from the newest 50 open jobs.

### Mobile app

Candidate-only. Tabs on the Jobs screen switch **Browse**, **Applications**, **Offers**.
- **Browse** (`/jobs`): 20 jobs per page, loads more as you scroll; pull to refresh. The filter sheet has Sort (Best match, Newest), one country, one city (pick a country first), work mode (Any, Remote, Hybrid, Onsite) and minimum fit; **Apply** and **Clear all**. "N filters applied" with **Clear filters**. No job-type filter. Empty: "No jobs match those filters yet."
- **Saved** (`/jobs/saved`, from Home): "You have not saved any jobs yet." **Recently viewed** (`/jobs/recent`): "Nothing viewed yet." Errors show without a Retry button; pull to refresh.
- **Job detail** (`/jobs/:id`): no share button. It refreshes by itself every 30 seconds and when the app comes to the foreground. Bottom action follows eligibility: View application, Browse similar jobs (closed), Certify a skill to apply, Apply from {date} (cooldown), View your invites (gated), Apply now. Apply opens a confirm sheet; success "Application sent." A notice warning shows "Your notice period is {yours}. This job accepts {accepted}." and does not block. If your expected CTC or notice period is missing, an amber bar "Update your CTC and notice period to apply for jobs." opens Edit profile.
- Your application card shows your stage and next step. Tests and AI interviews cannot be started in the app: it says to open the job on HI Hub on a laptop (tests run full screen with screen sharing; AI interviews need a camera and microphone).
- **Recommendations** (`/recommendations`): cards labelled Hirer nomination or Vendor nudge, with **Accept**, **Decline** and **View job**. Accepting one with no place preference on a multi-location job opens a location sheet first. Expiry is not shown in the app. Errors for missing certification or interview-readiness say to get certified.
- Shared job links (`/jobs/:id` or `/jobs/view/:id`) open in the app when it is installed and the link is for the same environment as the app build; signed in opens the job, signed out opens the sign-in screen (the job is not reopened after sign-in for `/jobs/view` links). A non-numeric id opens the job list.

---

## Vendor

Route `/vendor/jobs` (and `/vendor/jobs/:id`, which opens that job).
- You see published, open jobs, plus Gated jobs only if your organization is on the allow-list. Filled jobs still appear. Only the newest 500 visible jobs are ranked.
- Jobs are ranked by how well your bench matches: a bench candidate counts when their skills cover at least half the required skills. Rows show company, title, meta, bench match score and matched candidate count. Gated jobs show a **Gated** pill.
- Search, plus filters for job type, work mode, skill, country and city (multi-select).
- Opening a job shows chips (location, type, work mode, openings, Gated, joining timeline), Must-have and Nice to have skill tables, About, Essentials (including notice period and shift), Responsibilities, Requirements, Project details, Benefits. Errors: "Couldn't load this job" / "It may be unavailable to your organisation."
- **Matches tab**: your represented candidates who hold at least one required skill. Search, **Status** filter (Onboarding, On bench, Interview ready, Placed, Inactive), page size 25, 50 or 100. Table sorts by Fit, highest first (re-sorts only the current page).
- **Nudge** (or **Re-nudge** if you already nudged that candidate for this job): opens "Nudge a candidate". Pick a candidate, add an optional note, click **Send nudge**. Failure: "Failed to send nudge". On a multi-location job you choose "Candidate chooses" (default), "Flexible" or "Choose places".
- A nudge pre-approves the application: when the candidate accepts, the application is created with vendor approval already granted. Nudge only candidates whose skills cover the job.
- Your sent nudges appear against candidates as Re-nudge; the Status column shows the candidate's stage, not a Nudged state.

---

## Admin

Admins have no job-posting screens in this module. An admin who opens the hirer jobs list sees an empty page. Admins can suspend or restore organizations, which hides or returns that organization's jobs (see Job statuses). Admins review Hirer skill requests (requested via Request skill).

---

## Visitors

- **Public job page** `/jobs/:id`: anyone can read a published, open job (title, company, place, type, work mode, openings, pay or "Salary not disclosed", About, Responsibilities, Requirements, Essentials, skills). Visitors see "See how well your profile matches this role" with **Log in to check fit**. A visitor's Apply goes to the login page and, after sign-in as a candidate, applies once ("Application submitted.", or "You've already applied.").
- Signed-in candidates opening it are taken to their Jobs workspace with that job selected; signed-in vendors go to `/vendor/jobs/:id`; hirers, institutions and admins stay on the page, and Apply says only candidates can apply ("You're signed in as <role>").
- A draft, closed or deleted job shows "Job not found" / "This job is no longer available."
- **Share** gives the public link (`/jobs/:id`).
- **Shared view** `/jobs/view/:id`: shows the advert only (title, organization or "A company on HI Hub", location, type, experience, description) with no Apply button. Unavailable: "This job is not available" / "It may have been closed, or the link is out of date."

---

## Fit score

Fit is a 0 to 100 number showing how well a candidate suits a job. Everyone sees the same number for the same candidate and job: on job search cards, the job drawer ("Why you match"), the hirer's matched list, dashboards and vendor matches. It uses fixed rules, no AI.

It combines three things: how confident the system is in the profile (never below 0.80 of full, so a brand-new candidate does not score zero), how well the candidate proves the required skills, and how well the candidate matches the job's requirements. Only the overall number and the per-skill and per-factor breakdown are shown.

**Match factors** (weights; any factor with no data on either side is dropped and the rest are rescaled):
| Factor | Weight |
|---|---|
| Must-have (required) skills | 36% |
| Experience | 16% |
| Personality | 10% |
| Language | 9% |
| Profile completeness | 7% |
| Nice-to-have skills | 6% |
| Notice period | 6% |
| Work mode | 4% |
| Location | 3% |
| Salary | 3% |

- **Skills**: a certified required skill counts fully if tested in the last 12 months; older results lose weight over time (halved every 2 years after month 12, never below 20%). A skill that is only listed on the profile counts 25%; a skill with prior work history counts more than a plain claim. A missing required skill counts 0. Retaking a test restores freshness. A job with no required skills scores the must-have factor neutral.
- **Experience**: within the job's range scores 100; below loses 20 points per year short; above is not penalised.
- **Notice period**: at or under the job's accepted notice scores 100; each extra day loses 2 points.
- **Location**: the best match across all the job's locations (same city, then state, then country); a remote job scores 100.
- **Salary** is compared in a common currency.
- **Personality**: built from the candidate's Personality Test and the job description. Five themes are compared: communication, teamwork, pressure, ownership, motivation. The closer the candidate's score to the job's target for each theme, weighted by how much the job cares about it, the higher it scores.
  - The candidate side uses their current counting attempt of the Personality Test (best completed attempt of the current cycle, or an earlier cycle's latest result during the 14-day grace). If none, the factor is simply left out. An expired result still shows on the profile Work Style card marked Expired, but Fit ignores it.
  - The job side is generated automatically from the job description when it is created and whenever the title or description changes, and kept for 180 days. Descriptions under 80 characters get no personality profile. If the description is poorly written, the communication theme's weight is capped. A failed generation never blocks saving the job; it is retried overnight.
  - If either side lacks it, the factor is left out and the score equals what it would have been without it. Candidates who have not taken the test see the same score as before.
  - The product notes say the personality factor is not shown on its own; only the overall Fit number moves. However the candidate job drawer's "How this is scored" tile grid does include a Personality tile when the job has a personality profile ("Not assessed" if the candidate has no result). Treat the tile as possible, not guaranteed.
- Eligibility warnings (experience below minimum, notice longer than accepted) are soft: they lower Fit but never block applying. Only "already applied" and "job not open" block.
- Best match sorting ranks, at most, the newest 10,000 matching open jobs; an open job beyond that is not ranked.

---

## AI features and credits

| Feature | Who | What it does | What you see | Cost |
|---|---|---|---|---|
| **Fill form from JD** | Hirer | Reads an uploaded or pasted JD and fills empty composer fields, matching skills to the catalog | Green toast "Filled N fields from your JD"; nothing saved until you save | No AI credits |
| **In-app job assistant** | Hirer | Chat that creates and edits a draft, writes tests, sets pipeline, screening and AI interview when asked | Chat bubbles, live preview, suggested answers | One AI credit charge per message you send; refunded if the turn fails; sending the same message again after a network error is replayed, not charged again. With too few credits the message is refused with a credits error. |
| **Candidate-filter chat** | Hirer | Turns a sentence into talent-pool filter chips | Chips, reply sentence, "Couldn't match: ..." for unmatched values | One credit charge per successful message; refunded if the model fails. Sending the same message again is charged again. |
| **Personality profile of a job** | System | Reads the JD to set the job's personality target (see Fit score) | Nothing directly | No credits |

- Fit score, search ranking, recommendations and matched lists use no AI.
- Candidate-filter chat errors all show "Could not process that request. Try again."; running out of credits shows the same generic message (no buy button there). Messages are limited to 500 characters. Ask about credits in the billing guide (`11-plans-billing-and-ai-credits.md`).

---

## Rules and limits

- Job statuses: Draft, Published, Closed, Archived. Only the owning organization's hirers change them.
- Title: 2 or more characters to save a draft. Description, one required skill with a level, openings, and the checklist items are needed to publish. Salary is optional.
- Experience minimum cannot exceed maximum. Salary max must be at least min when both are set.
- Openings: minimum 1, can only go up on an existing job. Total openings is the sum across locations. Up to 20 locations; each location's openings 1 to 100000.
- Target close date: today or later. Never closes the job. Candidates do not see it.
- Currency (INR, USD, JPY) is locked once published. Contract jobs need start and end dates. Onsite and Hybrid need country and city to publish.
- Benefits: up to 20, each up to 120 characters. Project details up to 4000 characters.
- Notice period options: 0 days, 14 days, 30 days, 3 months, 6 months. Shift: India, US, UK, Japan.
- Pipeline: up to 5 interview stages, up to 5 assessment rounds, one AI Interview round; Shortlisted is fixed; round names unique and not matching system stage names. After posting, the whole pipeline is locked in the editor. With applicants in progress you cannot switch template or delete existing rounds.
- Job type changes on a live job notify applicants who have not yet reached an offer; offered or hired applicants keep their original terms.
- Reopen is blocked when all openings are filled; raise openings first. A job auto-closes when hires reach openings (per location for multi-location jobs, closing only when every location is full).
- JD upload: PDF, DOC, DOCX, TXT up to 10 MB or pasted text of 100 to 20000 characters (longer file text is silently cut); 5 JDs per minute.
- Job assistant: one message up to 4000 characters, up to 10 messages a minute, one at a time per chat.
- Filter chat: message up to 500 characters.
- Candidate-visible gating: Gated jobs need at least one vendor or institution on the allow-list to publish.
- Candidate search: default 25 per page on web (25, 50, 100); Best match and Newest sorts. Fit filter 50 to 95.
- Talent pool: 25, 50 or 100 per page; results beyond 10,000 not pageable; Tags 1 to 100 characters, shared across your organization.
- Hirer jobs list filters other than status and sort apply to the first 200 jobs.
- Full candidate profile for hirers only after shortlisting. HI score and Fit splits are private for candidates outside your pool.
- Invitations: one pending or accepted invitation or any active application per candidate per job blocks another invite.
- Public pages show only published, open jobs; closed or draft jobs are 404 / "Job not found".
- Qualified match = Fit of 70% or more.
- The app is for candidates only and cannot start tests or AI interviews.

---

## Common problems

| Symptom | Why | What to do |
|---|---|---|
| "Add at least a job title to save as draft" | Title is under 2 characters | Type a title of 2 or more characters |
| "Fill in the required fields to publish this job. They are marked below." | The publish checklist found gaps | Look for sections marked Needs attention and fill them: description, required skill with level, openings, country and city, contract dates, allow-list for Gated, test setup |
| Gated job will not publish | No vendor or institution on the allow-list | Add at least one vendor or institution |
| "Job saved but not published: its assessment couldn't be set up" | A test or AI interview could not be built | Fix the setup named in the reason, then publish again; the job remains a draft |
| "Target close date cannot be in the past" | Close date before today | Pick today or later |
| "experienceMin cannot exceed experienceMax" | Experience range is reversed | Fix the range |
| "Round name collides with system stage" | A custom round is named like Applied, Shortlisted, Offer or Hired | Rename the round |
| "Openings can only be increased. Minimum allowed: N" | Openings set below the current number or hires | Enter N or more |
| "Currency cannot change after the job is published" | Currency locked once published | Keep the currency; duplicate the job if you need another |
| "Pipeline is locked because this job has already been posted." | The job is not a draft | Pipeline cannot be changed after posting; create a new job if needed |
| Cannot switch template or remove a round | Candidates are in the pipeline | Rename, reorder or add rounds instead |
| Cannot edit a closed job | Closed jobs accept only openings | Raise openings to reopen it, or use Reopen from the jobs list |
| "All N openings for this job are filled. Increase the number of openings before reopening." | Reopen with all openings filled | Click Increase openings, then reopen |
| Cannot remove a location | The job has been published, or the location has active applicants | Leave it; raise or keep its openings |
| "Nothing new to fill from your JD" | Every field was already filled | Clear the field you want refilled or edit by hand |
| JD "may be scanned or protected" | PDF has no readable text | Paste the JD text instead |
| "Too many JDs in a minute" | More than 5 JD reads per minute | Wait a minute |
| A skill is not in the search | It is not in the catalog | Click Request skill; staff review it |
| "Couldn't save your edits, so the message wasn't sent..." | The form has an invalid field while using the assistant | Fix the highlighted fields and send again |
| Assistant says a field was kept as you set it | You set that field in the form and the assistant tried to change it | Answer its question to keep yours or accept the new value |
| Assistant message refused for credits | Not enough AI credits | Top up credits (see the billing guide (`11-plans-billing-and-ai-credits.md`)) |
| "Could not process that request. Try again." in the filter chat | The AI could not understand the message, is busy, or credits ran out | Rephrase and try again; check your credit balance |
| "Couldn't match: ..." in the filter chat | The skill, city or school is not in the list | Pick it by hand from the filter panels |
| "Shortlist this candidate to view their full profile" | Full profile opens only after shortlisting | Shortlist the candidate from the job pipeline |
| "Publish a job first to invite this candidate." | No published job | Publish a job, then invite |
| Cannot invite a candidate | Already invited, already applied, or on a Gated job outside the gate | Check the candidate's status; not all can be invited |
| "Search is busy right now. Try again in a few seconds." | Search is overloaded | Wait and retry |
| Candidate: "Job not found" | Job closed, removed, Gated and not open to you, or organization paused | Browse other jobs; a vendor or invitation may unlock Gated jobs |
| Candidate: Apply disabled with "Certify a skill to apply" | You hold no certified required skill | Take the skill test, then apply |
| Candidate: "Applications paused" | Cooldown after repeated rejections from that company | Apply from the date shown |
| Candidate: "Not open to your applications" | Gated job outside your vendor or college | Wait for an invitation, or ask your vendor |
| Candidate: amber warning about experience or notice period | Soft warning | You can still apply; Fit may be lower |
| Candidate: saved job vanished | It closed or filled | Search for similar jobs |
| Candidate: cannot filter by job type in the app | The app has no job-type filter | Use the website |
| Candidate: cannot start a test or AI interview in the app | Tests and AI interviews run on a laptop only | Open the job on HI Hub on a laptop |
| Candidate: Accept recommendation fails asking to get certified | A required skill is not certified, or you have no completed assessment attempt (hirer invitations) | Complete the assessment, then accept |
| Candidate: Accept is disabled, "Expired" | The invitation ran out of time (web) | Search for the job and apply directly if it is still open |
| Vendor: Send nudge disabled | No candidate picked | Pick a candidate |
| Vendor: a job is missing | Gated and you are not on the allow-list, or not published | Ask the hirer to add your organization |
| Visitor: shared link shows "This job is no longer available." | Job closed, draft or removed | Ask the sender for a current link |
| Visitor: no Apply on a shared link | `/jobs/view/:id` shows the advert only | Open the `/jobs/:id` link or search in the app |
