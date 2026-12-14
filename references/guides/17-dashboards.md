# Dashboards and reports

The pages each role reads to see its own numbers: the candidate Home (needs-your-response items, KPIs, interviews, the HI Score and how to raise it), the hirer Dashboard and Trends, the vendor Dashboard and Reports, and a pointer to the institution dashboard. It also covers how anyone sends feedback to HI Hub.

## Contents

- Candidate Home (web)
- HI Score: what it is and how to raise it
- Candidate Home (mobile app)
- Hirer Dashboard and Trends
- Vendor Dashboard and Reports
- Institution dashboard
- Sending feedback
- Rules and limits
- Common problems

## Candidate Home (web)

Route: `/candidate/home` (sidebar **Dashboard**). Only candidates can open it. A page spinner shows until the data loads. If the dashboard fails you see an error banner with the error code and message but no retry button; reload the page.

### Needs your response

A card titled **Needs your response** with a count and at most 3 items, each a link to where you act. Items appear in this order:
1. **Confirm your interview** (or "Confirm N interviews"): interviews among your next three that you have not confirmed. AI interviews are excluded.
2. **N offers awaiting you** ("Highest <amount> - review and respond"). Not shown to candidates represented by a vendor.
3. **An assessment is waiting for you**: a job assessment you have not completed (opens `/candidate/applications`).
4. **Vendor approval pending**: your vendor is reviewing your application.
5. **N invitations awaiting your response**: pending job invitations, naming the one expiring first.
6. **Take your HI Hub Assessment** ("Unlocks your HI Score and better job matches", button **Start**), or **Assessment retake available** ("N of M attempts left", button **Retake**).
7. Pinned first, so they never get pushed out: **Take your HI Hub Assessment**, **Complete your profile** ("N% done", button **Build Your Profile**, shown while the profile is under 100%) and **Apply for your first job** (button **Find Jobs**, shown until you have applied once). Each disappears when done.
8. A **Personality Test due** prompt can also appear when the test needs retaking to keep counting.

A fourth eligible item is dropped. With none, the card reads **You're all caught up** ("Nothing needs you right now. Spend the calm on your HI Score.").

### KPI tiles

Four tiles that open Recommendations, Offers, Interviews and Applications:
- **Nudges** (pending invites; "No pending invites" when none).
- **Offers** / **Offers & Hires** / **Hired**: shows offers awaiting your response if any, else hires, else live offers ("No active offers yet"). Represented candidates are meant not to see this tile.
- **Next interview**: hours until the next interview ("hrs"), or the upcoming count if it starts in under 30 minutes or has passed, or "No interview scheduled".
- **Applications in flight**: your application count with "N interviewing" and offers or hired counts.

Counts come from the first 50 applications, 200 offers and 3 interviews, so very large numbers can be understated.

### Upcoming interviews

1. The **Upcoming interviews** card lists your next interviews with type (Video call, On-site, AI interview), company, time in your time zone ("Today", "Tomorrow", or weekday and date) and a **View all** link.
2. **Accept**: confirms an unconfirmed interview. Success: "Interview accepted!" If it is no longer acceptable: "This interview is no longer in an acceptable status." Otherwise "Could not accept interview."
3. After accepting, a video interview shows **Join call** (opens the link in a new tab). In-person shows **Get directions**. **Add to calendar** downloads an invite ("Calendar invite downloaded.").
4. **Reschedule** (only for scheduled or rescheduled interviews you have not confirmed and with no pending request) opens a dialog. After a request the row shows **Reschedule requested**.
5. With none: "Your calendar is wide open - Apply to roles that fit and the invites follow."

### Your top matches (Recommended jobs)

- Shows up to 5 unapplied matches on Home with a fit pill ("N% fit": strong from 85%, good from 70%), **See all** opens `/candidate/jobs`. With none: "No matches yet - A fuller profile brings sharper matches." with **Build Your Profile**.
- The fuller table has search (title, company, city), country and city filters (city is disabled until a country is chosen), sort **Best match** or **Newest**, pages of 25, 50 or 100. Columns: Role, Region, Access (represented candidates only: Open or "Gated - invited"), Job Match (percent or "Not scored"), Compensation ("Not disclosed" if none), Posted. At most 10 recommendations load. Jobs you already applied to disappear.

### Learning hub

Beside the HI Score: with no lessons or certificates it shows "Your learning starts here" and **Explore courses**. Otherwise you get a year dropdown, lessons count, time learned, certificates, and a monthly chart ("No lessons in <year> yet" for empty years). **All courses** opens courses. Each part can show its own retry if it fails.

### Timesheets

Hired contract candidates see a timesheet card; details are in the timesheets guide (`09-timesheets.md`).

## HI Score: what it is and how to raise it

The HI Score is your readiness score out of 100. It is the same number everywhere (gauge, drawer, app), saved on your profile.

- Formula: Onboarding 30%, Skill tests 50%, Courses 10%, Bonus 10%.
- **Onboarding (0 to 100)**: personality test (30 points; the test is taken during onboarding), skills (20, full at 3 skills), work experience (7.5 per entry, up to 2 entries), education (10), best language (10: Native or Fluent 10, Advanced 7.5, Intermediate 5, Beginner 2.5), work preference (10), and at least one social link (5).
- **Skill tests**: your certified skill scores, newer attempts counting a bit more than old ones. The best 5 scores are averaged and multiplied by a breadth factor: one certified skill counts 40%, and 10 certified skills give full breadth.
- **Courses**: the best 3 issued course certificate scores, scaled by number of certificates (one counts about 47%, five give full breadth).
- **Bonus**: coding profiles that show real activity, and projects (a project counts only with a description of at least 30 characters or a web link).
- Level bands for a skill score: below 35 Beginner, 35 and up Intermediate, above 75 Expert.
- The score is recalculated when your profile changes and every night, because old skill attempts count less over time. Screens read the saved value, so it can lag a moment after you change things.
- A null score shows **Not assessed**.

### The gauge (Home)

- Card titled **HI Score** with an **Improve** button; clicking the moving marker opens the same drawer. The gauge counts up to your score; a score of 95 or more adds a crown. A speech bubble rotates tips, including the action that would add the most points.

### The drawer

1. Click **Improve** (or the marker). A right-side drawer "HI Score" opens.
2. It shows your score "out of 100", a bar split by part, then a card per part (Onboarding 30, Skill tests 50, Courses 10, Bonus 10) with the points that part adds, a tip, and chips for each signal.
3. Click an unfinished chip: the drawer closes and takes you to the place to fix it. Green chips are done. A dashed chip means partly done ("Add more to earn full points"). Bonus coding chips open the Coding profiles tab of your profile.
4. At 100 a part shows "Full marks". If it fails to load you see "Your score breakdown could not be loaded." with **Retry**.

Tips shown in the drawer:
- Onboarding: finish your profile details (skills, work experience, education, languages, work preference, social links).
- Skill tests: certify more skills; higher test scores count more. Skill tests are the heaviest part.
- Courses: complete more courses; each certificate raises the score.
- Bonus: add projects with a description or link and link coding profiles that show real activity.

A candidate sees "Certify skill" tiles for each certified skill with its level, plus an unmet "Certify skill" tile until 10 skills are certified.

## Candidate Home (mobile app)

The app Home (`/home`) is candidate only and is organized around the HI Score.
- Greeting by time of day, avatar (opens Profile), bell with a dot for unread notifications. Read-aloud says "Read-aloud coming soon."
- **HI Score climb card**: your whole-number score, a stage line ("Finish your profile", "Prove your skills", "Your profile is complete"), and a path from 0 to 100 with a flag on the next multiple of 10. Tap it to open the HI Score screen (`/profile/strength`).
- **Your next steps** carousel (up to 5 cards, then a "done" card): profile steps first (Add skills, Add experience, Add a language, Add education, Set preferences, Link profiles), then Certify a skill (once the profile is finished), Take a course, Add a project, Link a coding profile, and **Refresh <skill>** when a skill's last attempt is about six months old. Tap a card to go there; the score refreshes when you return. When complete the section is "Keep your score current".
- A stat row (Applications, Interviews, Invites) shows only when any is above 0.
- Then: upcoming interview (only ones with a date), recommended jobs (bookmark to save; Browse jobs when empty), saved and recently viewed jobs, learning, and events.
- Differences from the web: no "Needs your response" list, no interview accept or reschedule, no offers tile, no HI Score drawer (it uses the HI Score screen), and no way to send product feedback.
- Pull down to refresh. If Home fails: "Home didn't load" with **Try again**. There is no offline copy.
- The timesheet card shows only for hired contract candidates and opens `/timesheets`.

## Hirer Dashboard and Trends

### Dashboard (`/hirer/dashboard`)

Needs a plan that includes the Dashboard; otherwise you see "Dashboard is part of the plan". A hirer who has never published (or closed or archived) a job sees a setup view instead: hero **Post your first job** with **Post a job** and **Add a JD**, a Talent discovery tile with top candidates by HI Score, Events and Community tiles, and an "Also set up" panel (Complete your company profile, Invite a teammate). Drafts do not count.

Six tiles (all-time counts, live):
- **Active Jobs**: published, active jobs.
- **Applicants**: candidates across all columns of your All jobs pipeline (Applied through Declined), including vendor-approved candidates only.
- **Interviews**: candidates currently in the Interview stage (not the number of scheduled calls).
- **Hires**: candidates in the Hired stage.
- **Time to hire**: average days from application to first move to Hired. Shows a dash if no hire yet.
- **Offer acceptance**: share of offered candidates who were hired, never above 100%. Dash if no offers.

The first four tiles are buttons that choose what the first panel lists: Active jobs by default; click Applicants, Interviews or Hires to list the 5 most recently updated people (name, verified tick, vendor badge, job, stage, applied date; the next interview or "Not scheduled" for Interviews). Click the open tile again to go back. See all goes to `/hirer/jobs`, `/hirer/interviews` or `/hirer/my-hires`. On **Applicants**, **Show more** reveals 25 loaded rows then loads 25 more per click; **Show less** folds back to 5.

Panels:
- **Active jobs** (up to 5): city or Remote, salary, hired against openings, applicant count, Open or Gated.
- **Upcoming interviews** (up to 5): candidate, round, job, date, time, mode; **Join call** for video. When none, an Events tile appears instead.
- **Top matches** (up to 3): highest HI Score candidates on the platform, with the best Fit percent and the job. Empty with no published job. Can lag up to 30 seconds.
- **Review timesheets** (first 3, with status) and **Invoices** (latest 3). Each can fail on its own; when empty they are replaced by Community or Talent discovery.

The dashboard refreshes by itself every 30 seconds and right after a stage, contract or interview change. A suspended or unapproved organization still loads the dashboard.

### Trends (`/hirer/trends`)

The navigation item is hidden; open the address directly. A plan without Trends shows a plan notice. The period is fixed at the last 3 months with no selector.
- Tiles: **Time to hire**, **Offer acceptance**, **Applicants per role**, **Interview to offer** (dash when not computable).
- **Applications by week** (last 8 weeks with total), **Hiring funnel** (Applied, Assessment, Shortlisted, Interview, Offered, Hired: counts by current stage of applications created in the period, not a cumulative reach), **Application sources** (source, count, percent), **Role performance** (up to 10 published jobs with applicant count and accept rate, or "No offers").
- Errors: "Hiring trends could not be loaded." with **Retry**; no data: "Trend data will appear as the pipeline grows."

## Vendor Dashboard and Reports

All numbers are about the candidates currently on your bench (active representation). A candidate you release drops out of all past totals.

### Dashboard (`/vendor/dashboard`)

With an empty bench and no accepted invite you see the setup view: **Invite your first employee** with **Invite** and **Upload a CSV** (up to 500 rows), or **Invite employees** and **View pending invites** once an invite is pending, plus events, courses, jobs, community and an "Also set up" panel. Releasing every employee later keeps the normal dashboard.

Tiles (each is the size of the first page of its list, so applications pending is capped at 20): **Invoices pending**, **Timesheets to review**, **Offer Pending** (opens `/vendor/offers`), **Applications pending**, **Total** on bench, **Placed**. The first four are clickable.

Panels: **Applications pending approval** (candidate, job, hirer, "Awaiting approval"; replaced by Courses when empty), **Top job matches** (up to 6 jobs where bench candidates hold at least half of the required skills, "N candidates"), **Timesheets** ("Pending review" before "With hirer"; replaced by Events when empty), **Invoices pending** (replaced by Community when empty), **Bench candidates** pie by stage (Active, Interview-ready, Placed).

Error: "The vendor dashboard could not be loaded."

### Reports (`/vendor/reports`)

1. Choose a range: **Last month**, **3 months**, **6 months** (default), **Last year**.
2. Tiles: **Placements** (hired candidates in the range), **Placement rate** (placements divided by current bench size), **Active applications** (not rejected, withdrawn or hired), **Bench candidates**.
3. Sections: **Monthly performance** (Month, Applications, Interviews, Placements), **Bench by stage**, **Placements by company** (up to 8, with average HI Score of hired candidates), **Time to place by role** (average days).
4. On an error the banner shows and tiles read 0. Reports count Hired only as placed; other places count Offered as well, so numbers can differ.

## Institution dashboard

The institution Dashboard (`/institutions/dashboard`) and Reports are described in the institution academics guide (`13-institutions.md`). It is not covered here.

## Sending feedback

### Sending feedback (all web roles)

1. On the web, click the floating mascot in the sidebar. A right drawer opens with a screenshot of the current page, the route, and your name and email as read-only context ("Capturing screenshot" while it captures).
2. Give a rating from 1 to 5, choose a type (Bug, Idea, Praise, Other), write a message (up to 4000 characters), and send. If the screenshot fails, the feedback still sends without it. Limit: 5 a minute.
3. The mobile app has no feedback entry.

## Rules and limits

- Hirer top matches up to 30 seconds old; hirer dashboard counts are live and refresh every 30 seconds.
- HI Score: Onboarding 30, Skill tests 50, Courses 10, Bonus 10; recalculated on profile changes and nightly; same number on every screen.
- Candidate Home lists: 3 Needs-your-response items; counts based on 50 applications, 200 offers, 3 interviews.
- Hirer dashboard: all-time counts; up to 5 jobs and interviews, 3 top matches; Trends fixed to 3 months.
- Vendor numbers cover the current bench only; dashboard tiles are capped at the first page (applications 20); Reports ranges 1 month, 3, 6 (default), 1 year.
- Flag: severity Low, Medium or High and a reason of 1 to 1000 characters. Force release: justification 1 to 1000 characters.
- Stalled release request: pending more than 3 days.
- Rejecting an organization needs a reason (up to 2000 characters).
- Catalog: name 1 to 120 characters, description up to 500, unique names, delete refused while in use.
- Bulk invite CSV: one file up to 5 MB, up to 1000 rows; message up to 1000 characters.
- Feedback: rating 1 to 5, message up to 4000, 5 a minute.
- Activity log and outbox pages: 25, 50 or 100 per page.
- Feature flag changes apply within 30 seconds.

## Common problems

| Symptom | Why | What to do |
|---|---|---|
| Candidate Home shows an error banner and no retry | The dashboard request failed | Reload the page; check connection |
| "Needs your response" lists only 3 things but you have more | Only the first 3 show, in priority order | Resolve one and more appear; open Interviews or Offers directly |
| Offers tile or "offers awaiting you" missing | Represented candidates are not meant to see offers | Check with your vendor |
| "This interview is no longer in an acceptable status." | Interview was changed or cancelled | Reload; check Interviews |
| HI Score shows "Not assessed" | No score yet | Take the HI Hub Assessment and finish onboarding |
| HI Score dropped without changes | Old skill attempts count less over time | Retake the skill assessment to refresh it |
| Score in the drawer headline differs from the sum of parts by a point | Parts are rounded to one decimal, headline to a whole number | Normal |
| Hirer sees "Dashboard is part of the plan" | The plan has no Dashboard module | Change plan under billing |
| Hirer Interviews tile differs from scheduled calls | It counts candidates in the Interview stage | Use `/hirer/interviews` for calls |
| Hirer Time to hire or Offer acceptance shows a dash | No hire or no offer yet | Normal until the first hire or offer |
| Trends page hard to find | Nav item hidden | Open `/hirer/trends` directly |
| Vendor tiles look low | Tiles count the first page (applications max 20) and the current bench | Open the full list for exact numbers |
| Vendor Reports show 0 with an error | The report failed to load | Reload |
| Admin Dashboard panel shows "Everything looks clean" | Panel query may have failed (shown as empty) | Open the full page to confirm |
| Slack command answers "Unknown command." | Not one of the four commands | Use `/help` |
