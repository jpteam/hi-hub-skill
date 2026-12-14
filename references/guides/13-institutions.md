# Institutions (Academics)

Institution Academics is how a college organises and tracks its students on HI Hub. The Institution sets up programs, departments and batches, brings students in by email invite, bulk CSV or a QR join link, tags each student to a program, department and batch, and reads placement and assessment outcomes on a dashboard and in reports. It is a web-only area (`/institutions/*`); the mobile app has no Institution screens. A "student" is a Candidate who has joined the Institution.

## Contents

- Concepts: who counts as a student, what "placed" means
- Menu and navigation
- Dashboard
- Programs, departments and batches
- Batch detail
- Students list, drawer and student detail
- Invites: single, bulk CSV, resend, revoke
- QR join links
- Reports
- What the Institution can see of a student
- Notifications
- Rules and limits
- Common problems

## Concepts

- A student is a Candidate who joined your Institution by accepting an email invite or by using a QR join link. There is no other way in. The student's own side of joining (accept the invite, the `/join/<token>` page, OTP, onboarding) is covered in the onboarding guide (`02-onboarding-and-agreements.md`).
- Students stay on your roster. You cannot remove a student, and a student cannot leave. The roster shrinks only if the student's account stops being active.
- Stages shown for a student: Onboarding, On bench, Interview ready, Placed, Inactive. Placed wins over Inactive, which wins over Interview ready.
- "Placed" means the student has at least one application at the Hired stage. An offer that has been sent (Offered) or a signed offer awaiting confirmation is not a placement.
- Any active member of the Institution's organization (owner, admin or staff) can do every action on these pages: create or delete programs, invite, tag students. The web only lets the Institution in once its agreement is accepted (otherwise it sends the user to institution onboarding) and once approved (otherwise to a pending-approval page).
- An Admin who has an organization context can open these pages too.

## Menu and navigation

The Institution menu (left side) groups: ACADEMICS (`Dashboard`, `Programs`, `Students`, `Courses`), OUTREACH (`Invites`, `Reports`), ORGANIZATION (`Campus`, `Settings`), COMMUNITY (`Community`, `Events`), plus `Notifications`.

Routes: `/institutions/dashboard`, `/institutions/batches` (Programs), `/institutions/candidates` (Students), `/institutions/invites`, `/institutions/reports`. `/institutions` goes to the dashboard. `/institutions/community` goes to `/community`, `/institutions/events` to `/events`. Campus profile, settings, team and courses are in other guides.

## Dashboard

Route `/institutions/dashboard`.

### Empty campus (setup view)

When you have no students and no pending invites, the page shows "Set up your campus" instead of the dashboard (even if programs exist).
1. Click `Create program` (opens the Programs page with the program form).
2. The checklist lists: create a batch, create a department, invite students. Each step ticks when that item exists, and links to the right form (`?create=batch`, `?create=department`, `/institutions/invites?send=invite`).
3. The page also shows tiles for courses, events and community and an "Also set up" panel (campus profile, invite a teammate).

### Established dashboard

- Seven tiles: Total students, Placed ("Accepted an offer"), Offered ("Received an offer"), In interview ("Interviewing now"), Programs, Departments, Batches. Placed, Offered and In interview show a share of all students (for example "12 of 50"). Each tile counts students (not applications) and is a button:
  - Total students opens Students unfiltered.
  - Placed, Offered, In interview open Students filtered (`?pipeline=placed|offered|interview`).
  - Programs, Departments, Batches open the matching tab of Programs.
- Pending invites: up to the 6 newest invites still pending (email, program and batch, how long ago). A row opens `/institutions/invites?tab=sent`; `See all` appears when there are some; otherwise "No pending invites." An invite past its 7-day expiry still shows as pending here.
- Highlights: recent enrollments and placements together, newest first, up to 9. A placement names the employer and role.
- Placement by batch: batches of the 6 highest years with a percentage (one decimal). A row opens the batch placement drawer; `See all` opens the Batches tab.
- Placement at a glance: a donut of Placed, Actively applying and Yet to apply with the total in the centre; hover a slice for count and percentage.
- Join QR: your active QR links (first 20) with a QR thumbnail, title, places left and time left. A row opens `/institutions/invites?tab=qr&qrId=<id>`. With none, it reads "No active QR. Generate one."
- When a panel has no data it is replaced by a helper tile (Community, Courses, Events).
- A failed load shows "The institution dashboard could not be loaded." with no Retry button; it refetches on the next window focus after 5 minutes.
- Numbers are live but your browser caches each query for 5 minutes, so a Hirer's stage move can take a few minutes to appear.

### Batch placement drawer

Click a batch row on the dashboard.
- Four tiles: Students, Placed, Placement rate, Fit (average readiness score, rounded), plus a progress bar.
- A Program / Department toggle switches the breakdown (sorted by percentage, "Unassigned" last).
- Top companies (Hires and Offers pills), top roles and up to 10 placed skills.
- `Open full page` opens `/institutions/batches/<id>`. This drawer is the only in-app link to the batch detail page.

## Programs, departments and batches

Route `/institutions/batches`, nav entry "Programs". Tabs: `Programs`, `Departments`, `Batches`, each with a count (tab kept in `?tab=`). The main button changes with the tab: `Add program`, `Add department`, `Add batch`. `?create=program|department|batch` opens the matching form on arrival.

### Create or edit a program

1. Click `Add program` (or the pencil icon on a row to edit).
2. Fill: Name (required, up to 128 characters in the field), Degree level (required; Bachelor, Master, PhD or Diploma), Duration (required; 0-10 years and 0-11 months; must not be zero).
3. Save. A toast says "Program "{name}" created successfully" (or updated). Errors show inline: "Program name is required", "Degree level is required", "Duration is required".
4. Program names must be unique among your active programs; a duplicate shows the duplicate-name message.
- Opening the form from a `?create=program` link starts with Bachelor and 4 years.
- A program's duration is stored as text such as "4 years 6 months".
- Programs created on this page are not linked to a department.

### Create or edit a department

1. Click `Add department`.
2. Enter a Name (required, up to 255 characters). Save. A toast says "Department "{name}" added".
3. Department names must be unique within your Institution (a duplicate gives an error toast).
- Departments cannot be linked to a program on this page. When you invite or create a QR link, a department is offered for a program if it is one of that program's departments or a department with no program.

### Create or edit a batch

1. Click `Add batch`. Enter the year (digits only, required).
2. Save. A toast says "Batch {year} created". A year already in your batches shows "A batch for this year already exists". There is no range check on the year ("Enter a valid year" is shown for an invalid value).
3. When editing, Save stays disabled until the year changes. The batch is renamed to "Batch <year>" only when its name was empty or the default.
- A batch without its own name is shown as "Batch <year>".

### Delete

1. Click the trash icon on a row. A confirm panel says "Delete <kind>" and "Delete <label>? This cannot be undone." with Cancel and Delete.
2. Deleting is a soft delete. Students are not removed: they stay on the roster and become unassigned for that program, department or batch. The confirm text does not mention this.
3. A failure keeps the panel open and shows a toast ("Failed to delete").

### Tables and the stats drawer

- Each row: name (programs show degree and duration; batches show name or "Batch <year>"), student count, placement rate (percent, or "not reported"), edit and delete icons. On a phone each row is a card.
- Click a row to open the stats drawer: Total students with the via-invite and via-QR split; Total placed; (program or department) students this year and placed this year; (batch) distinct programs and departments among its students; invites Sent, Joined and Not joined; the top 10 skills; for a batch, the top employer. Revoked invites count in neither Sent nor Joined.
- `View students` opens the Students page filtered to that program, department or batch year.
- Tab switching does not reload data. If more than 100 batches exist the page cannot load them all (load error).

## Batch detail

Route `/institutions/batches/:id` (open it from the dashboard's batch drawer via `Open full page`).
- Header shows the batch name and program. Four tiles: Students, Placed, Placement rate, Average fit score.
- A stage card lists only stages with students; a skills card lists the 8 most common skills.
- Student table: name with verified tick and email, program (or "Unassigned"), band, degree, branch and CGPA (a dash when empty), stage, readiness percent. 25 per page.
- `View` opens the student's profile at `/profile/<userId>`.
- `Assign` opens a panel with Program and Batch (no Department). Save with neither selected shows "Select a program or batch". A saved tag shows "{name} updated" and the student leaves this table if moved to another batch. A failure shows "Student assignment could not be updated".
- An invalid id shows an invalid-reference message. The table count can be higher than the Students tile because the table does not filter out inactive students.

## Students

Route `/institutions/candidates` (nav "Students").

### Find students

- Search box plus multi-select filters: Program, Department, Batch (year), Status (Onboarding, On bench, Interview ready, Placed), and an Applications filter (In interview, Offered, Hired). `Clear filters` resets everything and is disabled when nothing is set.
- Opening from a dashboard tile applies `?pipeline=` (interview, offered, placed); a drill-in from a program/department/batch applies its filter. Only the pipeline filter is kept in the URL when you reload.
- Columns: Student (avatar, name, tick, and the headline or email), Program, Department, Batch, Status (sortable: click cycles ascending, descending, off), then Band, Degree, Branch, CGPA (not sortable; a dash when empty), and HI Score (sortable; a pill rounded to a whole number: green from 70, amber from 40, grey below, dash if never computed).
- A placed student shows "{role} at {employer}" under their status.
- 25 per page. The Batch filter lists years of your 20 newest batches only.
- Empty: "No students yet" (students appear once they accept an invite), or "Reset filters" when a filter matches nothing. A load failure shows "Students could not be loaded" with Retry.

### Student drawer: view and tag

1. Click a row to open the drawer: avatar, name, stage badge, headline and `View profile`.
2. Program, Department and Batch each show their value or "Unassigned" with a pencil (edit) and a trash (remove).
3. Pick an option from the select; it saves at once with a toast ("{field} updated"). The trash button (or choosing the empty option) clears just that field ("{field} removed").
4. About and Skills show once the student is past Onboarding. Skills list verified (certified) skills first with level, score, attempts and certified date, then others; "No skills recorded" when empty.
5. An HI Score card shows the total and four meters: Onboarding (30%), Skill tests (50%), Courses (10%), Bonus (10%); a note shows when the breakdown waits for the next daily recalculation, or when there is no score.
- Tagging does not notify the student. The system does not check that the department belongs to the chosen program.
- A student's program, department and batch are stored on the student's one profile. If the student has joined several Institutions, a tag or join by another Institution overwrites yours.

### Student detail page

Route `/institutions/candidates/:userId`. No menu link; it opens only from a direct or stored URL.
- Header: avatar, name, stage chip, "Interview ready" chip, headline, email, location, `View public profile`, profile completion percent (phone is never shown to an Institution).
- Enrollment card: Program, Department and "Batch of <year>", or a warning when none; button `Assign` or `Edit`. The panel has Program, Department and Batch with a "none" choice; `Save` sends all three together.
- Applications card: one item per application (job title, employer, applied date) with a stage line APPLIED, SCREENING, SHORTLISTED, INTERVIEW, OFFERED, HIRED (earlier stages ticked) or a Rejected/Withdrawn pill, plus a timeline of stage moves oldest first.
- Interviews the system holds for the student are not shown on this page.
- A student who is not on your roster shows only public fields and assigning fails ("not in organization").

## Invites

Route `/institutions/invites`. Two tabs: `Sent invites` and `QR links`, each with a count. The bar has `Generate QR code`, `Resend pending invites` (Sent tab only) and `Send invite`. `?send=invite` opens the send drawer on arrival.

### Send one invite

1. Click `Send invite`, choose the Single mode.
2. Enter an optional name and a required email. Disposable email domains are refused before sending.
3. Choose the Assignment (marked Required): a Program and a Batch, and a Department when the program has departments. Department lists that program's departments plus departments with no program; with none it reads "No department" and is disabled. Batch is disabled until a program is chosen and lists batches that fit. Changing the program clears Department and Batch.
4. Optionally add a message (up to 2000 characters).
5. Send. On success a toast says "Invite sent to {email}", the form resets and the list goes to page 1.
6. Missing assignment shows "Choose a program for this invite.", "Choose a department. This program has departments." or "Choose a batch for this invite." An empty email shows "Please enter an email address".
- The invite is valid for 7 days. The student gets an email with a link.
- You can invite an email that already belongs to a Candidate account: the candidate signs in and chooses Join. The program, department and batch from the invite are written to their profile only when they have none, or when the existing ones all belong to your Institution.
- Refused cases: the email belongs to a non-Candidate account; the Candidate is already an active student of your Institution; or you already have a pending invite to that email ("already has an active invite").

### Send many invites (bulk CSV)

1. In `Send invite` choose Bulk. Click the download link for the template.
2. Fill it. Columns: `email`, `candidate_name`, `program`, `department`, `batch`, and optional `degree`, `branch`, `cgpa`. Every row needs its own program and batch; a department is required when the program has departments. Names must match yours (not case-sensitive). Maximum 500 data rows; file must be `.csv`.
   - `degree` and `branch` match the platform's catalogs by full name or abbreviation (for example "B.Tech"). `cgpa` is a number from 0 to 10 with at most 2 decimals. A bad value fails only that row. A blank value is fine.
3. Choose the file. It is checked immediately ("Checking the file"). The result panel shows Total, Ready, Skipped (already invited) and Failed, with a table of failed rows (Row, Field, Email, Reason). Row numbers are spreadsheet rows (the header is row 1).
4. Optionally add a message that goes to every row. There is no batch/program/department selection on the form; each row carries its own.
5. Click `Send invites` (disabled until the check finds at least one ready row). A toast says "{n} invite(s) queued. {m} duplicate(s) skipped." or a sent/skipped/failed summary. Rows that failed are not sent. Remove file clears the choice.
- Each row is checked for: email present and valid, not a disposable domain, not a non-Candidate account, not already an active student. An email that already has a pending invite is skipped, not failed.
- The same email appearing twice in one file passes the check and both rows create invites.
- Errors: "Only CSV files are supported. Please upload a .csv file.", "Choose a CSV file to upload first", "Could not validate the CSV file". A CSV with a missing header or more than 500 rows is refused.

### Sent invites list

- Search by email or name; filter by Program, Department, Batch, Status (Accepted, Pending, Revoked, Expired). Columns: Student, Program, Department, Batch, Sent (a pending row shows "Expires <date>"), Status, Actions. 25 per page. Sorting applies only to the loaded page.
- Row actions:
  - Pending: `Resend` and `Revoke`.
  - Expired or Revoked: `Re-invite`.
  - Accepted: `View profile`.
- `Resend` / `Re-invite` gives the invite a new link and a new 7-day expiry (the old link stops working). The program, department and batch stay as first sent. It can also revive a revoked invite. If the email already belongs to an active student of yours, it is refused ("already a student").
- `Revoke` acts immediately with no confirmation ("Invite to {email} cancelled"). An accepted invite cannot be revoked or resent.
- An invite past its expiry still reads Pending (the Expired status is never shown), cannot be accepted, and can be resent or revoked.

### Resend pending invites

1. Click `Resend pending invites`. A drawer explains a fresh email goes to every student with a pending invite (accepted, expired, revoked and team invitations are not included).
2. Click `Resend invites`. A toast says "{n} pending invite(s) queued for resend." The button then shows a 5-minute countdown ("Resend available in 5:00").
3. Only one run per 5 minutes per organization. An early click shows "Please wait {time} before resending pending invites." The countdown is local to the page; after a reload it may show enabled and the server then refuses.
- Pending invites past their expiry are not included, so the queued count can be lower than the Pending count.

## QR join links

Use a QR link for a room of students; they scan it and join without an email invite.

### Generate a link

1. Open `Invites` > `QR links` and click `Generate QR code`.
2. Enter a Link Title (required; Generate is disabled without it; for example "Fall 2026 Orientation").
3. Access limit: a candidate limit (a whole number of 1 or more) or the `Unlimited` switch.
4. Time limit: choose 24 hours, 3 days, 7 days, 30 days or Any, or pick a date and time at least a minute from now. Leaving it empty means no expiry (shown as "Unlimited").
5. Optionally set the default assignment for joining students: Program, Department, Batch.
6. Click `Generate QR code`. A toast says "QR code generated" and a panel opens with a branded QR code.
- Errors: "The time limit must be in the future", "Enter a candidate count of 1 or more, or leave it blank for unlimited".
- You can have any number of active links at once; generating a new one does not close the others. Closing the drawer discards what you typed.

### Use and manage links

- The QR links tab lists Link (title with program, department, batch chips), Created, Expires, Uses (used / max or used / unlimited), Status (Active, Deactivated, Expired, Exhausted) and Actions. Search by title; filter by Program, Department, Batch, Status.
- `Download` saves the QR as a PNG. Clicking a row opens the QR panel: the QR code, `Download QR code`, Uses, Expires, scope, and `Deactivate QR code` for an Active link.
- `Deactivate` is permanent and immediate. A link cannot be extended, edited or reopened; generate a new one. Students who already joined stay enrolled and the used count is kept.
- The panel lists joined students 10 at a time (name, email, joined date, stage). Click one to open that student's drawer (found by searching your roster by email); closing it returns to the QR panel. Students who joined before per-link tracking existed do not appear.
- A student can use a link only while it is active, not expired and not used up. The student sees an error when the link is invalid, expired or used up. A student already enrolled does not use a place.
- A student who has started signing up before you deactivate the link can still finish and be enrolled.
- When a student joins by QR, their program and batch are their own choice (if offered) or the link's; the department is the link's. New students start at Onboarding.
- Only Candidate accounts can join by QR. Another type of account gets an error.

## Reports

Route `/institutions/reports`. Six tabs: `Placement summary`, `Student status`, `Funnel and offers`, `Student readiness`, `Skill gap`, `Employers` (kept in `?tab=`).

### Filters

- Batch, Department and Program (multi-select). Year (current year and the five before, or All years) and Month (only with a year: Whole year or a month). Filters apply to the open tab; changing one returns to page 1.
- Every filter must belong to your Institution. If there are no matching students, the report shows zeros.
- Each tab shows a spinner until data arrives and a failure message with Retry; the previous data stays on screen while new filters load.

### What each tab shows

- Placement summary: tiles Total placed, Placement rate, Offers pending, Not placed, Average CTC (INR), Average time to placement (days). Sections: Batch, program and department comparison; Placements over time; Packages by country (each in its own currency and pay period); Package details; Duration analytics; Job types; Top skills hired.
- Student status: a table with Name, Batch, Program, Status, Outcome (Placed, Offer pending, Interviewing, Applying, Not applied, plus "No change in 30 days" when stuck), Applications, Interviews, Offers, Placed company with role, Package. An Outcome selector filters it (kept in `?outcome=`). Page size 25, 50 or 100. A row opens the student's profile.
- Funnel and offers: tiles Students in scope, Applied, Reached offer, Hired; a step list (Applied, Shortlisted, Interview, Offer, Hired) with "<n>% of previous step"; the funnel per batch or program; and an Offers table (student, company and role, status, package, updated) with Accepted, Declined and Pending counts.
- Student readiness: tiles Profiles 80%+ complete, Interview-ready, Average profile completion; then assessment tiles (Total students, Assessed, Total certifications, Average score), a skills chart and an assessments table; and a "Readiness by student" table (Name with batch, Program, Stage, Profile bar, Assessed, Certifications with top level, Japanese, English, Courses "<completed> of <started> done"). A row opens the profile.
- Skill gap: tiles Jobs counted, Skills in demand, Students in scope, Average verified share; a chart of the top 12 skills (jobs asking vs verified students) and a table of the top 20 with jobs asking, jobs requiring, verified students, listed on profile and verified share.
- Employers: tiles Companies engaged, Jobs shared with you, Students invited, Students nominated; an Employer engagement table, a "Companies hired from" table and a "Jobs shared with your institution" table (status, applicants, hired).

### Export

- One `Export` button acts on the open tab and is disabled until the tab has data and while exporting.
- Placement summary, Funnel and offers, Skill gap and Employers export a PDF of the tab as shown, titled with your Institution name and the chosen filters.
- Student status exports an Excel (XLSX) file with up to 10,000 students (sheet "Students"). Student readiness exports an XLSX of up to 10,000 students (sheet "Readiness"). There is no notice when the cap is hit.
- A failed export shows the error or "Report could not be exported. Try again."
- Exports contain real names and emails; handle them as personal data.

### How the numbers are counted

- Placed counts students; the Companies table, Placements over time and Job types count Hired applications, so a student hired twice appears twice there and once in Total placed.
- Placement rate = placed students / students in scope x 100. Placement moves to a later month if the application is updated again.
- "Time to placement" is application created to last updated (a proxy).
- Average CTC, percentiles and package bands mix currencies and pay periods and display as INR; Packages by country, student packages and offer packages show each amount in its own currency and period.
- The period (Year and Month) narrows events such as placements; the student pool is still the students matching your batch, department and program filters. Assessed and Average score follow the period; Total certifications, skills and levels do not. Student status ignores Month.
- Month boundaries use the server's time zone.

## What the Institution can see of a student

- On lists and drawers: name, email, avatar, verified tick, headline, city, readiness (HI Score), profile completion, interview-ready flag, batch year, program, department, stage, skills with certification badge, bio. Phone is never shown.
- Applications: every active application with job title, employer, stage and applied date, and the stage timeline (stage names are the standard group labels, never a hirer's internal round names). Interviews are held but not shown on the student page.
- The shared profile `/profile/<userId>` shows an enrolled student with email, résumé link, salary expectation, rate card and profile completion; for a non-enrolled person it shows public fields only. You cannot see a student's contracts.
- There is no consent switch, hide option or time limit: joining is the consent. After a hire, the student stays on your roster and you keep seeing the employer name and role.
- Students cannot hide their applications or employer from an Institution they joined.

## Notifications

- When a student enrolls, every active Institution user in the organization gets an in-app notification and push: title "New student enrolled", body "<name> accepted your invite and enrolled." (also shown for QR joins). Invite acceptance notifies on a new or reactivated enrollment; a QR join notifies only on a new enrollment.
- Tagging a student, deleting a group, revoking an invite, deactivating a link and a single resend do not notify the student.
- The student receives the invite email when you send, resend or re-invite.
- "Resend pending invites" is logged in the activity log (counts only, no emails).

## Rules and limits

- Invites and resends: 7 days validity. A resend replaces the link.
- Resend pending: one run per 5 minutes per organization.
- Bulk CSV: max 500 data rows; `.csv` only; columns email, candidate_name, program, department, batch, optional degree, branch, cgpa (CGPA 0-10, 2 decimals). Single invite message up to 2000 characters.
- Assignment is mandatory on invites: program and batch, and a department when the program has departments.
- One batch per year per Institution. Program names and department names must be unique.
- Program form: duration 0-10 years and 0-11 months and not zero; degree level Bachelor, Master, PhD or Diploma.
- QR link: needs a title and (when given) a future expiry; max uses is a whole number 1 or more or unlimited; no expiry means unlimited. Deactivation is permanent. A link cannot be edited or extended.
- A student can join an Institution once; there is no removal.
- Page sizes: students 25, invites 25, batch students 25, QR joined list 10, students report 25/50/100.
- Filters accept up to 50 values each.
- Exports: XLSX up to 10,000 students; PDFs capture what is on screen.
- Dashboard and reports are cached in the browser for 5 minutes.
- Phone numbers are never shown to an Institution.
- This module has no AI features and no credits.

## Common problems

| Symptom | Why | What to do |
|---|---|---|
| Dashboard shows "Set up your campus" though I have programs | The setup view shows whenever there are no students and no pending invites | Invite students; the dashboard appears once there is a student or a pending invite |
| "A batch for this year already exists" | One batch per year | Use or edit the existing batch |
| Duplicate program or department name error | Names must be unique within your Institution | Use a different name or edit the existing one |
| "Choose a program for this invite." / "Choose a department. This program has departments." / "Choose a batch for this invite." | Invites need an assignment | Pick them in the Assignment section; create programs, departments and batches first if none exist |
| Invite refused: email belongs to a non-Candidate account | Only Candidate accounts can be students | Use another email |
| Invite refused: student already enrolled / already has an active invite | The person is already on your roster or has a pending invite | Find them under Students or Sent invites; use Resend for the pending one |
| Resend says "already a student" | The email joined another way (for example QR) | Nothing to resend; find them under Students |
| Invite shows Pending after more than 7 days | Expired invites are never marked Expired | Click Resend to issue a fresh link, or Revoke |
| Resend pending invites button disabled with a countdown | Limit of one run per 5 minutes | Wait for the countdown |
| "Resend pending" queued fewer than the Pending count | Past-expiry invites are skipped | Use Resend on individual rows |
| Bulk CSV row fails with "Program is required" / "Batch is required" / `Department is required for program "<name>"` | The row's assignment is blank or the department is missing | Fill the program, batch (and department) names exactly as they appear in Programs |
| Row fails on `program`, `department`, `batch`, `degree`, `branch` or `cgpa` | Name not found, or value not valid | Match your Programs page names; CGPA 0-10 with at most 2 decimals; degree/branch by catalog name or abbreviation |
| "Only CSV files are supported" / file refused | Not a `.csv`, missing header, empty or more than 500 rows | Use the template and split big files |
| Send invites button disabled in Bulk | Zero ready rows, or still checking | Fix the failed rows and re-select the file |
| Student scanned the QR but cannot join | Link expired, used up, deactivated, or the account is not a Candidate | Check the QR links tab status; generate a new link |
| I cannot reopen a deactivated QR link | Deactivation is permanent | Generate a new link |
| A joined student is missing from a link's joined list | They joined before per-link tracking started | Find them under Students |
| Cannot remove a student | There is no remove or leave control | Not possible; contact HI Hub support |
| Student's tags changed by themselves | Tags live on one profile shared by all Institutions the student joined | Re-tag; another Institution may have overwritten it |
| Students count differs from the Placed or Offered tile | Tiles count students with an active hired or offered application; the batch table also counts inactive students | Open the tile's Students filter to see the exact list |
| Placement looks low though offers were made | Offered is not Placed; only a Hired application counts | Wait until the Hirer moves the application to Hired |
| Dashboard did not update after a hire | Browser cache of 5 minutes | Wait, or refocus the tab after 5 minutes |
| Report shows zeros | No students match the filters, or no events in the chosen period | Widen filters or period |
| Average CTC looks wrong | It mixes currencies and shows as INR | Use "Packages by country" for per-currency figures |
| Export button disabled | The tab has no data yet, or an export is running | Wait for data; try again |
| Students XLSX has fewer rows than expected | Export is capped at 10,000 students | Narrow filters (batch, program) and export in parts |
| "Failed to load invites" then "no invites" | The list failed to load | Reload the page |
| Programs page fails to load with many batches | More than 100 batches | Contact HI Hub support |
| 404 "Organization not found" (admin) | An Admin without an organization context opened an institution page | Switch to an Institution organization |
