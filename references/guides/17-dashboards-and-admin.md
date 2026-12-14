# Dashboards, Reports and Admin Console

This guide has two halves. The first covers the pages each role reads to see its own numbers: the candidate Home (needs-your-response items, KPIs, interviews, the HI Score), the hirer Dashboard and Trends, the vendor Dashboard and Reports, and a pointer for the institution dashboard. The second covers the Admin console used by HI Hub staff to moderate candidates and organizations, manage catalogs, read the activity log and event outbox, run reports, and change platform settings.

## Contents

- Candidate Home (web)
- HI Score: what it is and how to raise it
- Candidate Home (mobile app)
- Hirer Dashboard and Trends
- Vendor Dashboard and Reports
- Institution dashboard
- Admin: Dashboard
- Admin: Candidates
- Admin: Organizations
- Admin: Catalogs
- Admin: Invites
- Admin: Feedback (moderation) and how everyone sends feedback
- Admin: Activity log
- Admin: Event outbox
- Admin: Reports
- Admin: Settings and feature flags
- Admin: Maintenance windows
- Admin: Slack reports and TV metrics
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

## Admin: Dashboard

Route `/admin/dashboard`. Admin only. Counts are up to 2 minutes old.
- Tiles: **Total users**, **Candidates**, **Hirers**, **Vendors**, **Institutions**, **New this week** (users created in the last 7 days). Candidates opens `/admin/candidates`; Hirers, Vendors and Institutions open `/admin/organizations`.
- Panels: **Flagged candidates** (up to 10, Flagged or Banned pill, opens the profile), **Organizations awaiting approval** (pending ones who passed the agreement step, with badge Hirer, Vendor or Institution), **Skill request queue** (opens Catalogs), **Recent activity** (latest 10 mutations by any role; its empty text reads "No signups yet in this window"; **See all** opens Candidates), and a **User distribution** pie by role.
- A dashboard error shows "The admin dashboard could not be loaded." Failures of the other four panels show up as empty states (for example "No flagged candidates. Everything looks clean."), so an empty panel may be a load failure.

## Admin: Candidates

Route `/admin/candidates`.

1. Use the toolbar: search by name, title or city; employment status multi-select; experience bucket; **Clear**. Page size 25, 50 or 100. Sorting by Candidate sorts everything; other columns sort only the loaded page. Deleted candidates are not listed.
2. Click a row to open the candidate profile with the admin lens. The HI Score column shows the saved score.
3. Row menu actions:
   - **Override market state**: choose primary state and current status (at least one must change: "Change at least one state to override"). Changing either clears a flag. No password is asked.
   - **Approve** / **Unapprove**: approving an already approved candidate fails.
   - **Flag**: pick a severity (Low default, Medium, High) and give a required reason up to 1000 characters ("Reason is required"). **Unflag** reverses. Flag and unflag are disabled for banned candidates.
   - **Ban**: optional reason and a **revoke applications** checkbox (withdraws every open application and cancels scheduled interviews). The account is set to suspended; the candidate cannot sign in. Ban shows a pill after the list refreshes. A banned candidate's already-issued session may keep working until it expires.
   - **Unban**: asks to confirm; does not restore withdrawn applications.
   - **Force release** (only with a vendor and not stalled): needs a justification ("Justification is required"). Ends the vendor representation today. It skips the vendor's own checks (no active-contract block, no candidate notice).
   - **Resolve release** (only when a release request has been pending over 3 days, "stalled"): choose Approve or Deny and write a resolution note ("Resolution note is required"). Approve releases the candidate.
4. Success toasts name the candidate; failure toasts do not give the cause.
5. **Bulk actions**: select rows to get **Approve**, **Flag** and **Ban** on the selection. These run at once with no confirmation. Bulk Flag uses severity Low and reason "Bulk flagged" and skips banned rows. Bulk Ban sends no reason and does not revoke applications. The toast reads "<action> applied to N/M candidate(s)". Selection survives page changes.
6. Filters for market state, account state, stage, campus and batch exist behind the scenes but have no controls on the page.
7. Banning or unbanning a hirer or vendor user is done from that person's profile view.

## Admin: Organizations

Route `/admin/organizations`.

1. The list shows organizations that signed the agreement or already have a decision, excluding deleted ones. Unapproved ones come first (newest first), then approved by name. Filters: search, face (Hirer, Vendor, Institution), status (Active, Suspended), verification (Pending, Verified, Rejected). Page size 25 by default. Narrow screens show cards.
2. Click a row to open the company page with the admin lens. Tabs: Overview and Team always; Jobs (Hirer face); Represented and Placements (Vendor face); Candidates and Assessment (Institution face); Money.
3. Row menu: **Approve** / **Unapprove**, **Review documents**, **Reject**, **Suspend** / **Reinstate**, and **Enable** / **Disable** for each of the Hirer, Vendor and Institution faces.
4. **Approve** sets Verified ("<name> -> Approved"). It sends the owner one welcome email (once per organization ever). Approval deletes the uploaded verification document files (the details read from them are kept); unapproving does not bring them back.
   - Institution with no AICTE id: the item reads **Approve...** and opens "Add to Institution Master": name and district are read-only; full address (up to 1000 characters), institution type, tier level (Tier 1, 2 or 3) and NIRF ranking (whole number 1 to 10000, else "Enter a whole number between 1 and 10000") are optional. Click **Approve & Add to Master**.
   - Hirer face: the item reads **Approve & allot plans...** and opens the drawer "Approve Hirer - <organization>": **Plans this Hirer can choose** (every active paid plan, Plan 1 ticked, Free always available), hiring fees, and contract commission if the organization is also a Vendor. **Approve** stays disabled until at least one plan is ticked. **Cancel** leaves it pending. The hirer's Change plan screen then lists Free plus these plans.
   - Vendor only: same form titled "Approve <organization>" with no plans.
5. **Reject** opens a dialog where a reason is required (the button stays disabled while blank). The owner sees the reason on the pending-approval screen and in the rejection email ("<name> -> Rejected").
6. **Review documents** opens a drawer with the verification documents (PAN unmasked). Footer: "Approving deletes the document files and keeps the details read from them" with **Approve**; for a verified organization "This organization is approved." Reading documents is not logged.
7. **Suspend** / **Reinstate** and each face toggle run at once with no confirmation and no password. A failure says "Failed to update <name>".
8. Suspension only affects listings and the HI Hub MCP connections of that organization. Members still sign in and act on the web, so do not use Suspend to lock an organization out.
9. Moving between Pending, Verified and Rejected is allowed in any direction. Only Verified and Rejected email the owner.
10. Admin can also change a job's publish status from the organization's Jobs lens (Draft, Published, Closed, Archived). There are no transition rules, plan checks or notifications.

## Admin: Catalogs

Route `/admin/catalogs`. Four tabs: **Skills**, **Job Roles**, **Degrees**, **Education fields**. The tab is not remembered in the address, so `/admin/learning/roles` opens Skills rather than Job Roles.

### Skills, Degrees, Education fields

1. **Skills** has **Live** and **Pending** sub-tabs. Live has search, a type filter (All, Technical, Non-technical on Skills), page size (default 25), add, edit and delete.
2. Click add or edit. A right-side panel takes **Name** (required, up to 120 characters), a description (up to 500) and, on Skills only, a logo (https address) and Technical or Non-technical (default Technical). Save is disabled until a name exists and, on edit, until something changes. Closing with unsaved edits asks "Discard unsaved changes?".
3. Names must be unique, ignoring capitals ("Already exists").
4. Renaming keeps the id and reaches existing candidate and job data at once.
5. Delete asks for confirmation. It is refused ("In use - cannot delete") while a candidate skill, job skill or candidate education row uses it. There is no merge, so a duplicate cannot be folded into another.
6. Saves of skills and degrees update the search index in the background; the toast does not wait for it. Education fields do not sync.
7. Errors: "Already exists", "In use - cannot delete", "Item not found", otherwise the server message.

### Pending skill requests

1. Open **Skills** then **Pending**. Requests are grouped by skill name with the request count and latest date; filter by status (Pending default, Approved, Rejected).
2. Select a group to see requesters, organizations and dates.
3. **Approve group** adds the skill to the catalog and approves every pending request of that name; each requester is notified. Toast: '"<name>" approved and added to catalog'.
4. **Reject group** rejects every pending request of that name ('"<name>" requests rejected'). **Reject** on a single request rejects only it ("Individual request rejected").
5. Approving one request approves all pending requests with that name.

### Job Roles

Search, type filter (Technical, Non-technical), add or edit in a dialog (name, type, description), delete with confirmation. Names must be unique. Delete is refused while a course uses the role ("Role is used by one or more courses - cannot delete"). Errors: "Failed to load: <message>".

### AI note

Catalog entries power automatic matching (for example mapping skills from a pasted job description or resume to catalog entries). Admin edits are what the matching uses; a name that does not match becomes an unmatched name or a skill request. No credits are charged to users.

## Admin: Invites

Route `/admin/invites`. Two tabs: **Organization invite** (default) and **Institution bulk invite** (`?tab=bulk`; `/admin/institution-bulk-invite` redirects there).

### Organization invite

1. Enter full name, a valid non-disposable email, and a role (Institution, Vendor, Hirer). Each failure shows its own toast and nothing is sent.
2. Click send. It shows "Sending..." then "Invite sent to <email>" and clears the form. A duplicate email or pending invite shows the server's message.

### Institution bulk invite

1. The tab starts with "Choose an institution to begin". Search and pick the institution; its program, department and batch counts appear.
2. Click **Download template** (columns: name, email, program, batch, department).
3. Drop one `.csv` of up to 5 MB. It is checked at once (nothing sent) and shows totals and row errors under "Ready to send". Invalid headers or more than 1000 rows are rejected.
4. Optionally write a message (up to 1000 characters).
5. Click **Send invites** (enabled only with an institution, a file and a successful check). The result shows Total, Succeeded, Skipped, Failed and error rows; **Download failed rows** is offered if any failed.
6. Changing or clearing the institution clears the file, message and result. There is no history of invites sent on this page.

## Admin: Feedback (moderation) and how everyone sends feedback

### Sending feedback (all web roles)

1. On the web, click the floating mascot in the sidebar. A right drawer opens with a screenshot of the current page, the route, and your name and email as read-only context ("Capturing screenshot" while it captures).
2. Give a rating from 1 to 5, choose a type (Bug, Idea, Praise, Other), write a message (up to 4000 characters), and send. If the screenshot fails, the feedback still sends without it. Limit: 5 a minute.
3. The mobile app has no feedback entry.

### Triage (`/admin/moderation`; `/admin/feedback` redirects here)

1. Filters: search (name, email, message), status, type and rating multi-selects, sort by date or rating, page size 25, 50 or 100.
2. Click a row for the full message, stars, type, status, page route, submitter and screenshot (or "No screenshot").
3. Use the dialog's **New**, **Reviewed**, **Resolved**, **Archived** tabs to set status ("Marked <status>"). Any status can move to any other; moving back to New or Reviewed clears the resolver.
4. **Export** downloads a CSV of every row matching the current filters, including submitter email ("Failed to export feedback" on error).
5. There is no assignee or reply.

## Admin: Activity log

Route `/admin/activity-log`, read-only. A banner says every privileged action is recorded.
- Filters: search, role, action, time window (last hour, 24 hours, 7 days default, 30 days, all time), page size 25, 50 or 100; **Clear**.
- Columns: Role, Time, Date, Actor, Action, Status (Failed for actions ending `_failed`, else Success).
- It logs changes (create, update, delete) by every role, not just admins, but not page reads. The reason or justification typed for an action is not shown. Sorting a column reorders only the loaded page. There is no export.
- If the search service is down the list is empty rather than an error. Errors read "Failed to load activity log." with **Retry**.
- Some actions (candidate ban, organization verification, suspension, face toggles) leave less detail than catalog, outbox and settings actions.

## Admin: Event outbox

Route `/admin/event-outbox`. This is where undelivered system events (emails, notices, catalog syncs) are checked.
1. Filters: status (All, Pending, Processing, Published, Failed), event type (exact text), From and To dates (on the published time, so never-published rows are hidden). The header shows the event count. Page size options at the bottom.
2. Click a row. The drawer shows status, retry count, recipients, lock owner and time, next retry, timestamps, error detail, full payload (which may include recipient emails) and per-channel deliveries.
3. **Replay** (shown for Failed and Pending rows) re-queues the event with a fresh retry budget: "Event queued for replay". If it is being processed: "Event is currently processing and cannot be replayed."
4. **Discard** (Failed rows only) marks it reviewed: "Event marked reviewed". It stays Failed with a reviewed marker.
5. Neither asks for confirmation; both are recorded in the activity log. Retries back off automatically and a row fails after 8 attempts.
6. Errors: "Failed to load outbox events", "Failed to load event", empty: "No events".

## Admin: Reports

Route `/admin/reports`. Tabs **Overview** (default), **Hirers**, **Institutions** (`?tab=`). The page's numbers are live.
- **Overview**: tiles for Candidates, Hirers, Institutions, Vendors and charts **Signups over time**, **Hiring pipeline**, **Candidate lifecycle**, **Top hirers by hires**. Failure: "Failed to load overview." with **Retry**.
- **Hirers**: tiles Active jobs, Applied, Interview, Offered, Hired and a table (25, 50, 100 a page). The date range (presets or custom From and To; custom needs From not after To) filters by job posting date. Click a row for a drawer with **Jobs** and **Applicants** tabs, each paged and exportable (only Jobs respects the date range). Empty: "No hirers yet" or "No hirers with jobs posted in the selected range."
- **Institutions**: invites sent and accepted, registered, assessed, interview, offered, hired; a row opens a candidate journey drawer. Empty: "No institutions yet".
- **Download CSV** on each tab and drawer exports all matching rows (ignoring page size), with formula-safe cells. Failure: "Download failed. Try again."
- Sorting reorders only the loaded page.
- Growth, monitoring and role analytics exist as data but have no page.

## Admin: Settings and feature flags

Route `/admin/settings`. Tabs: General, Integrations, Feature Flags, Notifications, Team (Security and Social Logins are described in the sign-in and security guide (`01-account-and-sign-in.md`)).
- **General**: name, support email (must not be a disposable address), locale, currency, timezone (IST, JST, ET), and toggles for Maintenance mode and Open self-signup. **Save** shows "General settings saved". Important: Maintenance mode, Open self-signup and the Security tab settings are recorded but not enforced, whatever the page text says. Changes are not versioned; each save writes one activity entry.
- **Integrations**: cards for Azure Active Directory, SendGrid, Razorpay and Twilio with a toggle ("<name> connected" / "disconnected"). The toggle has no effect on the integration.
- **Feature Flags**: each flag has a name, description, rollout badge and a toggle. Success: "Flag updated - takes effect within 30 seconds". There is no control for rollout percentage; only the on/off switch counts. Flags labelled "NOT WIRED" do nothing. Eight notification outbox flags and two search flags are the ones that change behavior. The search flags (Candidate search index, Job search index) are both off by default, switch the search to the search index only when it has been built, and can be switched off to roll back.
- **Notifications**: your own matrix of email and push toggles per category; in-app is always on; locked categories cannot change.
- **Team**: list of active members and pending invites (50 each). Invite by email ("Invitation sent to <email>"), **Remove** cancels an invite ("Invite cancelled") or removes a member ("Team member removed").
- Errors show a "could not be loaded" callout with **Retry**.

## Admin: Maintenance windows

The composer is on the Announcements page (see the notifications guide (`16-notifications.md`)). The history is at `/admin/announcements?tab=maintenance` (`/admin/maintenance-window` redirects there).
- Scheduling a window needs a title, message, start and end (end after start) and an optional banner message. It emails every active user at once (in batches) and shows a banner to every signed-in role as soon as it is scheduled, not when it starts. There is no future-start or overlap check, so double-clicking sends twice.
- History columns: Notice, Date, Starts, Ends (IST), Status (Scheduled, In progress, Completed, Cancelled), Recipients. Search by title; status filter; pages of 25, 50 or 100. Empty: "No notices sent yet - Schedule a maintenance window to email every active user."
- There is no Cancel button on the page and no edit, so write the final wording before scheduling.

## Admin: Slack reports and TV metrics

- Slack commands: `/institution-list`, `/generate-report <name-or-id>`, `/hihub-stats`, `/help`. They reply in Slack; any Slack user who can invoke the app gets results, not only admins. `/generate-report` produces an institution PDF (cover, summary, invitations, assessments, placements, cohort pages) and a student CSV (includes email and phone). A daily 07:00 IST "Institution invite report" PDF posts to a configured channel.
- TV metrics: a bearer-token endpoint showing four tiles (Sign Ups, Candidates, Institutions, Assessments Taken) for wall displays. The token never expires; do not share it outside the display.

## Rules and limits

- Admin pages are for HI Hub staff only; other roles are redirected or get a forbidden error.
- Admin dashboard counts can be up to 2 minutes old; Reports are live; hirer top matches up to 30 seconds old; hirer dashboard counts are live and refresh every 30 seconds.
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
| Admin: bulk Ban banned people with no reason | Bulk Ban has no confirmation or reason | Unban and ban individually with a reason |
| Admin: cannot Force release | Candidate has no vendor, or the request is stalled | Use **Resolve release** for stalled requests |
| Admin: suspended org members still sign in | Suspension does not block web access | Do not rely on Suspend for lockout |
| Admin: Approve disabled in the approval drawer | No plan ticked (hirer) | Tick at least one plan |
| Admin: "In use - cannot delete" | A candidate, job or education record uses the item | Rename instead; there is no merge |
| Admin: "Already exists" | Duplicate name, ignoring capitals | Pick a different name |
| Admin: Replay says "currently processing" | The event is being worked on | Wait and try again |
| Admin: activity log is empty | Filters too narrow or the search service is down | Clear filters; try again later |
| Admin: Settings toggle did nothing | Maintenance mode, self-signup, security and integration switches are not enforced | Do not rely on them |
| Admin: maintenance notice cannot be cancelled | No Cancel control exists | Contact engineering; plan wording carefully |
| Slack command answers "Unknown command." | Not one of the four commands | Use `/help` |
