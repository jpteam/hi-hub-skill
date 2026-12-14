# Timesheets

A timesheet is one week of logged hours on one contract-type engagement. The Candidate logs hours per day and submits the week. The Hirer approves it or sends it back with a reason. When a Vendor represents the Candidate, the Vendor approves first and the Hirer approves second. Only a Hirer-approved week is billed; invoices themselves are covered in the invoices guide (`10-invoices-and-earnings.md`), and this module ends at "Approved".

Timesheets are for Candidates, Hirers and Vendors (website; Candidates also in the app). Institutions have no timesheets. Admins have no timesheet screen. There are no AI features in this module.

## Contents

- How the approval flow works
- Candidate (website)
- Candidate (mobile app)
- Hirer
- Vendor
- Statuses at a glance
- Notifications and reminders
- Rules and limits
- Common problems

## How the approval flow works

| Step | Candidate with no Vendor ("standalone") | Candidate represented by a Vendor |
|---|---|---|
| 1 | Candidate logs hours and submits | Candidate logs hours and submits |
| 2 | Hirer approves, or requests changes | Vendor approves, or requests changes |
| 3 | Done: "Approved" | Hirer approves (final), or requests changes |

- A represented week is not visible in the Hirer's "Pending review" tab until the Vendor has approved it.
- Whether a week is standalone or represented is read at each action, based on whether the Candidate has an active engagement with a Vendor on that contract.
- After a rejection ("Changes requested") the Candidate edits and resubmits. In the represented flow it goes back to the Vendor first.
- "Approved" by the Hirer is final. Nobody can undo or edit an approved week. Approving a represented week as Vendor also cannot be undone.

## Candidate (website)

### Page: `/candidate/timesheets`
Titled "Timesheets". It shows a list of weeks on the left and the selected week's panel on the right (a drawer on narrow screens). `/candidate/timesheets/<id>` opens the same page with that week selected. Represented Candidates keep this page (offers, earnings and invoices are hidden for them, timesheets are not).

The list shows the current week and the 4 weeks before it. Older weeks are not listed, so an old draft or rejected week cannot be reopened from the page. Columns: Week (date range, a "Current week" pill, job and Hirer name; the Hirer name links to the company page), Hours (two decimals), Status. A "<n> weeks" pill shows the count. Pagination defaults to 25 rows. On a phone each row shows the week, status and "<hours> hours logged".

Empty states:
- Hired on a contract but no timesheets: "No timesheets yet" with a hint to use Add timesheet.
- No timesheets and no current hire: an "Apply for a contract job" banner with an animated guide in place of the list.

### Create this week's timesheet
Who can: only when you are hired (application stage Hired, not just a signed contract) on a contract-type job, and the contract has an effective date.
1. Click "Add timesheet" (button reads "Adding..." while it works). It creates the current Monday-to-Sunday week (India time) for your first contract that can create one.
2. The new week opens in the panel as a Draft with seven days at 0 hours.
3. The note under the button reads: "Timesheets must be created during their week - past weeks cannot be added later." You cannot create a past or future week.

If the button is disabled, the tooltip says why:
- "Timesheets open once you're confirmed as hired" (not hired yet, or not a contract job).
- "Your contract hasn't started yet" (the current week ends before the contract starts; a week that contains the start date is allowed).
- "Your contract has ended" (the current week starts after the contract end; the week containing the end date is allowed).
- "This week's timesheet already exists".
Clicking again when the week already exists shows no error; the list refreshes with an informational message. If the button is enabled but you get a "contract not effective" error, the contract has no effective date yet; contact the hirer or support.

### Log hours
1. Select the week. The panel header shows the week range, the reference `TS-<contractId>-<yy>W<ww>`, the job, the Hirer link and the status pill (the panel labels Draft as "Editable draft").
2. In the "Daily log" there are seven day rows with date and weekday. For each day you can work on, enter Hours (0 to 24, steps of 0.25) and "Tasks or notes" (up to 2000 characters; placeholder "What did you work on? One task per line.").
3. Locked days show a pill instead of inputs and "No billable hours for this day.": "Not joined" (before the contract start), "Contract ended", "On leave", "Holiday". Sundays count as Holiday unless your availability marks that Sunday as available. Leave, holiday and available ranges come from your availability settings in Settings, Availability, and are read each time you open the week.
4. A day that has not happened yet shows "Not yet — this day hasn't occurred." and cannot be filled in (you log each day on or after it occurs).
5. If the contract has an expected daily hours value you see "Expected <n> hours/day for this contract." It is information only; totals are never blocked by it.
6. The footer shows the total (unlocked days only) as the "Billable total" and either the leave days ("<n> leave days") or "No leave days".
7. Click "Save draft". It is enabled only when something changed. It saves hours and notes for the unlocked, non-future days and shows "Draft saved". If any line is invalid nothing is saved and an error toast shows; your edits stay on screen. Saving does not change the status and notifies nobody.

You can edit in Draft, in "Changes requested", and in "Vendor approved" on the website. "Submitted for review" and "Approved" are read-only ("Submitted <date>." or "This timesheet is read-only.").

Note: changing hours after a Vendor has approved does not change the status or tell the reviewers, so tell them if you change anything.

### Submit a week
1. Tick the box "I confirm these hours are accurate for <week>."
2. Click Submit (Resubmit if the status is "Changes requested"). Submit is disabled until the box is ticked, the total is at least 0.5 hours, and Friday of that week (India time) has arrived. Before Friday the caption reads "Submission opens Friday <date>." From Friday there is no upper limit, so you can submit late.
3. A drawer opens: "Submit timesheet?" (or "Resubmit timesheet?") with the week and billable total, and the note "Submitting locks this timesheet until a reviewer requests changes." An unchanged rejected sheet adds "No hours or notes have changed since the rejection. Submit the same entries again?" Confirm.
4. It saves your lines, submits, and shows "Timesheet submitted for approval". The status becomes "Submitted for review". Standalone: the Hirer's users are notified. Represented: the Vendor's users are notified (the Hirer is not notified yet).
5. A second submit of the same week fails because it is already submitted. With fewer than 0.5 total hours you get an "insufficient hours" error.

### Fix a week the reviewer sent back
1. When a week is "Changes requested", a callout shows the reviewer's reason. Its heading is "Hirer requested changes" if the Hirer rejected it after the Vendor approved, otherwise "Changes requested".
2. You also get a notification "Timesheet changes requested" with the reason.
3. Edit hours or notes, then click Resubmit and confirm. There is no time limit for resubmitting (but an old week that has dropped out of the 5-week list cannot be reopened from the page).

### Statuses you see
Draft, Submitted for review, Vendor approved, Approved, Changes requested (and "Settled", an old status no longer used). See "Statuses at a glance".

## Candidate (mobile app)

### Timesheets list: `/timesheets`
Open it from the timesheet card on Home. Pull down to refresh.
- Loading shows placeholder rows. Failure shows the message (or "Could not load timesheets.") and "Try again".
- With nothing: "No timesheets yet." and "Timesheets appear here when you have an active contract."
- "Start this week's timesheet" shows the week range and one row per contract that can create the current week (Hirer initials, job, Hirer) with a Start button. Start creates the week and opens it. If it already exists: "This week's timesheet already exists — refreshing your list."
- "Your weeks" lists the current week and previous weeks as "<range> · <hours> h" with job, Hirer and a badge: Draft, Submitted, Vendor approved, Approved, Settled, Rejected. It shows the same 5-week window as the website and has no paging control.

### Timesheet screen: `/timesheets/:id`
1. The summary card shows the week range, status badge, job and Hirer, and the weekly total in hours.
2. Each day card shows the weekday, date and a status dot. A worked day shows "<h>h logged" with notes or "No notes", or "Add hours / Tap to log time for this day" when empty. Locked days (on leave, holiday, not joined, contract ended) show their label and "Not billable". Future days show "Not yet — this day hasn't occurred." These are dimmed and cannot be tapped.
3. Tap an editable day (Draft or "Rejected", not a future day) to open a bottom sheet with Hours and Notes, and tap Save. Hours are limited to 0 to 24. It shows "Saved." The app saves one day at a time. Empty notes clear the stored notes.
4. Tap "Submit for review" when Friday of the week has arrived; before that the caption reads "Submission opens Friday <date>." The app submits at once with no confirmation or "I confirm" box, and shows "Timesheet submitted for review." If you have under 0.5 hours the server error is shown and you stay on the screen.
5. After submitting the footer says "Submitted · waiting for hirer review", then "Approved by hirer" or "Settled" later.

Differences from the website: the app does not show the reviewer's rejection reason (open the website or check your notification), has no confirmation step, saves a day at a time, does not allow edits while "Vendor approved", and shows no Hirer link, `TS-` reference, expected-hours line or leave-day count. App status wording is "Submitted" and "Rejected" instead of "Submitted for review" and "Changes requested". The app caption says "Timesheets must be submitted before the week rolls over. Past weeks cannot be added later." In practice there is no upper limit on submitting.

Home card (Candidate home): it covers the current week, one entry per contract. A single contract needing action shows a large card ("New week" with Start timesheet; Draft with an hours ring and Log hours; "Changes requested" with Update hours). Hours above the expected target are shown in amber ("+{n} h extra"); submit is not blocked. A contract not needing action shows a strip (waiting for approval, approved, settled). Two or more contracts show "{n} contracts" / "{n} timesheets need you this week" with Open timesheets, or a summary like "{w} of {n} waiting for approval" or "All {n} approved". With no entry this week but older ones, a strip "Timesheets" with "View your past weeks" shows.

## Hirer

### Plan requirement
Timesheets is a plan module. If your plan does not include it you see "Timesheets is part of the plan" with an Upgrade plan action to `/hirer/settings/billing/change-plan`. If the plan check fails: "We couldn't check your plan" with Retry. The sidebar entry "Timesheets" is under FINANCE.

### Review queue: `/hirer/timesheets`
1. Tabs: Pending review, Approved, Rejected (kept in `?status=`; no value or an unknown value means Pending review).
2. Pending review lists standalone Candidates' weeks once submitted, and represented Candidates' weeks only after their Vendor has approved ("Vendor approved"). Approved lists Hirer-approved weeks and Rejected lists weeks with changes requested, for both groups.
3. Use the multi-select Job filter (your first 100 jobs). "Clear filters" resets it and shows "Filters reset".
4. Each row shows the Candidate's avatar and name, verified tick, a vendor-lock badge when represented, job title, status pill (Pending review, Vendor approved, Approved, Changes requested, Draft), total hours and week range. Rows are newest week first. Pagination: 25, 50 or 100 per page (default 25).
5. Click a row to review it in the right pane (`?id=`). With none selected the first row opens; with none available the pane reads "Select a timesheet to review". On narrow screens the list stacks above the pane.
6. A billable totals bar shows a subtotal per currency for the current tab and job filter, with a note that GST is applied on the monthly invoice. It is ex-tax, calculated as hours times the contract rate. It is hidden when there is nothing to total. Weeks with zero hours, and weeks whose contract rate is missing, zero or per month, are not counted.
7. If all three tabs are empty (ignoring filters) a "Create a contract job" banner and six-step guide replace the lists. Empty tab: "No timesheets in this bucket". Failure: "Failed to load timesheets." or the server message.
8. Links from an invoice line open the Approved or Rejected tab with that timesheet selected.

### Review one timesheet: `/hirer/timesheets/:id`
"Timesheet review" with a "Back to queue" link. The header shows the Candidate, verified tick, vendor-lock badge, job and status ("Vendor approved · needs your review" for a Vendor-approved week). Four tiles show Engagement, Week, Submitted by and Billable total. The daily log shows date, weekday, hours and note per day; non-worked days read "Holiday — no hours", "On leave — no hours" or "Not joined yet". A billable total card repeats worked hours (worked days only).

Approve:
1. Click "Approve hours" (shown only on Submitted and Vendor-approved weeks).
2. A drawer says "The candidate will be notified and this week will be locked. This action cannot be undone." Click "Approve hours" again, or Cancel.
3. Toast: "Timesheet approved — candidate notified." The week becomes Approved, leaves Pending review, and is eligible for the next invoice run. The Candidate is notified.

Request changes:
1. Click "Request changes". A reason field appears and "Approve hours" hides.
2. Type a reason (at least 4 characters after trimming, up to 1000). A hint shows while it is too short.
3. Click "Send change request". Toast: "Change request sent to candidate." The Candidate gets "Timesheet changes requested" with your reason, and the week goes to Rejected.
4. Cancel closes the field and clears it.

For Draft, Rejected and Approved weeks no action buttons appear. Approved shows "Approved" and "Candidate notified"; Rejected shows "Changes requested — awaiting resubmit from candidate". A failed action shows an error toast. The page does not show the status history. A week you do not have access to shows "Timesheet not found".

Hirer notifications: you receive "Timesheet submitted" when a standalone Candidate submits, and "Timesheet ready for your approval" when a Vendor approves a represented week. Every active Hirer user of the job's organization is notified (no filtering by job owner).

## Vendor

### Review queue: `/vendor/review-timesheets`
Sidebar entry "Review Timesheet" under FINANCE. You see only Candidates with an active engagement with your organization. If a Candidate's representation is released, their timesheet returns "not found".
1. Tabs: Pending review (submitted, waiting for you), With hirer (you approved, Hirer to decide), Approved (Hirer approved), Rejected. The tab is not in the address, so a reload returns to Pending review.
2. Search box ("Search name, job or hirer..."): matches Candidate name, job title or Hirer name, up to 100 characters. Week filter: All time, This week, Last week, Last 4 weeks, Custom range (two date inputs). Department filter: multi-select. Filters are kept in the address.
3. Each row shows avatar, name, verified tick, job title, status pill (Pending review, With hirer, Approved, Changes requested), total hours and week. Newest update first. Page sizes 25, 50, 100.
4. Click a row to open the review pane. On a phone, tapping a row opens `/vendor/timesheets/:id` (a full page) and the pane is hidden.
5. All four tabs empty (ignoring filters): "Review candidate applications" banner with a seven-step guide. No match for your filters: the empty state, not the guide. Failure: "Failed to load timesheets."

### Review one timesheet: `/vendor/timesheets/:id`
"Timesheet review" with "Back to queue". The header shows the Candidate, job and status pill (Pending review, Sent to hirer, Approved, Changes requested). Tiles: Engagement, Hirer, Week, Billable total. The Hirer tile may currently appear blank; the approve prompt then says "the hirer". The "Daily hours" table shows day, hours (— on non-worked days) and notes; non-worked days show Holiday, On leave or Not joined. "Status history" lists the latest 5 events newest first with from-to, the reason in quotes and the time.

Approve (first step):
1. Click Approve (shown only on "Pending review" weeks).
2. A drawer names the Candidate, week and Hirer: "This timesheet will move to "Sent to hirer" status. This action cannot be undone." Confirm.
3. Toast: "Timesheet approved — sent to hirer for final approval." The Candidate is notified ("Timesheet approved") and the Hirer's users are notified ("Timesheet ready for your approval"). Approve only hours you will stand behind.

Reject:
1. Click Reject. A modal asks for a reason (at least 4 characters after trimming; a hint shows while shorter).
2. Click "Send rejection". Toast: "Change request sent to candidate." The Candidate is notified with the reason and the week goes to Rejected. Closing the modal clears the reason.

Once approved the page shows "Sent to hirer — awaiting their final approval", then "Approved by hirer" and "Candidate notified". A rejected week shows "Changes requested — awaiting resubmit from candidate". You also see "Timesheet submitted" notifications when represented Candidates submit. The vendor screens for timesheets are English only.

## Statuses at a glance

| Status (Candidate sees) | Meaning | Candidate can edit | Who acts next |
|---|---|---|---|
| Draft | Week created, not submitted | Yes | Candidate |
| Submitted for review | Waiting for review | No (web and app) | Hirer (standalone) or Vendor (represented) |
| Vendor approved | Vendor approved; waiting for Hirer | Yes on web, no in app | Hirer |
| Approved | Hirer approved; final; billable | No | None (goes to invoicing) |
| Changes requested | A reviewer sent it back with a reason | Yes | Candidate resubmits |
| Settled | Old status no longer used | No | None |

Day labels inside a week: Worked, On leave, Holiday, Not joined, Contract ended. Only worked days carry billable hours in detail views.

## Notifications and reminders

| Event | Who is told | Title |
|---|---|---|
| Candidate submits (standalone) | Hirer users of the job's organization | Timesheet submitted |
| Candidate submits (represented) | Vendor users of the representing organization | Timesheet submitted |
| Vendor approves | Candidate; Hirer users | Timesheet approved; Timesheet ready for your approval |
| Hirer approves (final, or standalone) | Candidate | Timesheet approved |
| Reviewer requests changes | Candidate (reason in the body) | Timesheet changes requested |
| 1st of each month, 09:00 India time | Every Candidate with a signed contract-type contract during the previous month | File your timesheets |

Notification delivery uses your notification preferences. The monthly reminder is one in-app item per Candidate per month and does not check whether your weeks are already approved. Timesheet notifications in the app are reachable from the Home timesheet card; the app's notification "Timesheets" filter may not list them.

## Rules and limits

- Only hired (stage Hired) Candidates on a signed contract-type job get timesheets; a signed contract alone is not enough.
- The week is always the current Monday to Sunday (India time). Past and future weeks cannot be added.
- Hours: 0 to 24 per day, two decimals; notes up to 2000 characters.
- Cannot enter hours for a future day, a day before the contract start or after its end, or a leave, holiday or non-available Sunday.
- Submit: from Friday of that week onward (no later limit), at least 0.5 total hours. Website also needs the confirmation box ticked.
- Reject reason: at least 4 characters after trimming, at most 1000.
- Approved is final. Nobody can edit or revert it.
- Candidate list and app list show only the current week and the 4 weeks before it.
- Hirer and Vendor pages: 25, 50 or 100 rows per page; Hirer job filter lists the first 100 jobs; Vendor search is capped at 100 characters.
- Invoices only include Hirer-approved weeks. Draft, submitted, vendor-approved and rejected weeks are never billed. Invoices for the previous month are generated on the 7th. Hours billed are the stored line hours.
- A week reported as leave or holiday after you logged hours shows 0 in the detail view but the stored hours may still be counted for invoicing; delete or correct the hours before submitting.
- Hirer billable totals are ex-tax and per currency.
- Deleting a Candidate account blanks timesheet notes and reason texts but keeps the weeks.
- Departments for the Vendor filter and leave/holiday days come from other settings (department setup, Candidate availability).

## Common problems

| Symptom | Why | What to do |
|---|---|---|
| "Add timesheet" disabled: "Timesheets open once you're confirmed as hired" | Not hired yet, or the job is not a contract job | Wait for the hire to be confirmed; check with the Hirer |
| Disabled: "Your contract hasn't started yet" / "Your contract has ended" | The current week is outside the contract dates | Nothing to create this week |
| Disabled: "This week's timesheet already exists" | Already created | Select this week in the list |
| I missed a past week and cannot add it | Weeks can only be created during the week | Contact the Hirer and support; the page has no back-fill |
| Error "contract not effective" on Add or Start | The contract has no effective date yet | Contact the Hirer or support |
| Submit disabled, caption "Submission opens Friday <date>." | Submit opens on Friday of the week | Wait until Friday (you can still save drafts) |
| Submit disabled | Box not ticked, or total under 0.5 hours | Tick "I confirm..." and log at least 0.5 hours |
| Cannot enter hours for a day | The day is locked (leave, holiday, Sunday, outside contract) or in the future | Check Settings, Availability; log on or after the day |
| Fields are read-only | Status is Submitted for review or Approved | Wait for the reviewer; only "Changes requested" or Draft (and Vendor approved on web) can be edited |
| "Changes requested" and I cannot see why (app) | The app does not show the reason | Open the website or read the notification |
| My week is not in the list | Only the current week and 4 weeks before it are listed | Older weeks are not shown |
| (Hirer) A represented Candidate's week is missing from Pending review | The Vendor has not approved it yet | Wait for the Vendor, or look at the Vendor's queue |
| (Hirer) "Timesheets is part of the plan" | Your plan lacks Timesheets | Click Upgrade plan |
| (Hirer/Vendor) "Timesheet not found" | The timesheet is not on your jobs or represented Candidates, or the representation was released | Return to the queue |
| "Send change request" or "Send rejection" disabled | Reason is shorter than 4 characters | Add a clearer reason |
| Approved week by mistake | No way to undo | Contact support |
| (Vendor) Hirer name blank on the review page | A known display issue | The Hirer is the one on the job; the approve prompt says "the hirer" |
| Reminder arrives though all weeks are approved | The monthly reminder goes to every Candidate with a contract that month | Ignore it |
