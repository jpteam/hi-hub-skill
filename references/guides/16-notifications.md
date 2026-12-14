# Notifications and Announcements

HI Hub tells people about things that happen to them in three ways: an in-app notification (the Notifications page on the web, the Notifications screen in the app), a push alert (browser or phone), and an email. Each person can choose Email and Push per category in Settings → Notifications; in-app notifications and a few categories cannot be turned off. HI Hub staff can also send push announcements to groups of users and schedule maintenance notices.

## Contents

- How notifications work (for everyone)
- Candidate (web and app)
- Hirer
- Vendor
- Institution
- Admin
- What you get notified about, by role
- Rules and limits
- Common problems

## How notifications work

- **In-app list:** every event creates a row in your Notifications list, newest first. It always works and cannot be switched off.
- **Push:** a browser or phone alert. Web push needs the browser to allow notifications; the app needs the phone to allow them.
- **Email:** sent for events that include an email. Each email about one record has one button that opens that record in your portal.
- **Categories** group events for the Settings switches: Applications, Interviews, Money, Contracts, Payments, Community, Assessments, Learning, System and security, Daily digest and Weekly summary. Only some appear as switches (see each role below).
- **Face:** an account can hold several identities (Candidate, Hirer, Vendor, Institution). Your Settings switches are saved per face. A Hirer, Vendor or Institution's switches govern events raised on that face. A Candidate's Email and Push switches apply to every event the Candidate receives, including ones a Hirer raised (current behavior documented as intended; some other-face events may still ignore them). Example: a Vendor working on the Hirer face who turns Interviews email off there gets no Hirer-face interview email.
- **Reminders replace older reminders:** a newer reminder about the same item (interview 24 h and 1 h, AI interview, assessment, timesheet due, onboarding, Personality Test, profile incomplete, course idle) replaces the older one in the list and in the phone tray, so you do not see duplicates. Different items stay separate.
- **Names:** a notice names the company (not the individual recruiter) when a Hirer acted. If a name cannot be read, the notice falls back to generic wording but is still sent. A Candidate's real name is shown to Hirers in application notices.
- **Daily digest and weekly summary:** Hirers, Vendors, Institutions and Candidates get a daily email at 9 AM local time listing the previous 24 hours of updates by section, and a weekly summary every Monday at 9 AM covering the previous seven days. A day or week with nothing to report sends nothing. Local time is the Candidate's saved time zone; for organizations it is the country (India, Japan, USA as US Eastern; India time if unknown). The email footer has a "Notification settings" link that opens Settings → Notifications. There is no one-click unsubscribe; use the switches.
- **Delivery is not instant-perfect:** the web checks for new notifications about every 20 seconds, the sidebar badge about every 30 seconds.

## Candidate

### Read and manage notifications (web)

1. Open **Notifications** from the Candidate sidebar (`/candidate/notifications`). The sidebar button shows how many notifications are not marked read ("99+" above 99).
2. The list shows 12 per page with a footer count ("1 notification", "N notifications"). Each row shows an icon, title, date and a one-line message. Unread rows have a tinted background and a dot.
3. **Filters:** the status picker offers **All status**, **Unread**, **Read**. The type picker (multi-select, "All types" when empty) offers Applications, Interviews, Contracts, Money, Payments, Community, Events and Assessments. While a filter is set, **Clear filters** appears next to **Mark all read**.
4. **Open one:** click or press Enter/Space on a row. If unread it is marked read and its link opens at once. Rows without a target only mark read. Targets open pages such as: job, application (`/candidate/applications`), interview (`/candidate/interviews`), offer or contract (`/candidate/offers`), timesheet (`/candidate/timesheets/<id>`), payout (`/candidate/earnings`), assessment result (`/candidate/assessment`), community post, event, course (`/candidate/courses/<id>`), certificate (opens the certificate), and new Terms and Conditions (the signing page, `/agreement`).
5. **Mark all read:** press **Mark all read** (the pill shows the unread total; disabled at 0). Toast: "All notifications marked as read". On failure: "Could not mark notifications as read".
6. **Clear all:** press **Clear all** to delete every notification of yours. It empties the list at once and stays gone after reload. On failure the rows return: "Could not clear notifications". There is no per-row delete button for Candidates.
7. Opening the page does not mark anything read. The badge and dots change only when you mark rows read.
8. **Toast popups:** while signed in, a new notification pops up within about 20 seconds (up to four at a time, each with a close button, closing after 6 seconds). A toast is not shown if Mute all is on, if the category's push is off, or for community moderation warnings. The row still appears in the list.
9. **Browser alerts off:** if the browser has not allowed notifications, a yellow "Notifications are off" note appears on this page and on Settings → Notifications. Before any choice it says "Allow HI Hub to send alerts in this browser." with **Turn on**. If blocked it says "Allow notifications for this site in your browser settings." (no button; change it in the browser's site settings). If signing up fails: "Notifications could not be turned on in this browser."
10. Clicking a web push focuses an open tab and opens the item without a reload, or opens a new tab. Signed out, you sign in first.

States: a spinner "Loading notifications"; an error banner on failure; "No notifications" or, under Unread, "No unread notifications".

### Read and manage notifications (app)

1. Tap the **bell on Home** (or tap a push) to open **Notifications**. The Community top bar has no bell.
2. The top bar has a back arrow, the title, a **Mark all read** pill (shown only when something is unread and the Read filter is not selected, with the unread count, "99+" above 99) and a text-to-speech button.
3. Use the **All / Unread / Read** switch. A filter button beside it opens a list of categories (Applications, Interviews, Contracts, Money, Payments, Community, Events, Assessments). You can pick several; the picks show as chips you tap to remove, with a **Clear** pill when two or more are picked. With categories picked, the app shows the newest 100 matching rows.
4. Rows are grouped under "Today, <date>", "Yesterday, <date>" or a date. Each shows a round category icon, the title, a dot while unread, and the message.
5. Tap a row to open its screen (job, application, offer, timesheet, event, community post, course, certificate; interviews and assessment results open their lists; payouts open Earnings; nominations open Recommendations; onboarding reminders open Profile). The row is marked read in the background. A row with no target only marks read. If the item no longer exists the app shows "This offer isn't available", "Application not found.", "This timesheet isn't available", "This course isn't available" or "This certificate isn't available" with a button to the matching list.
6. **Pull down to refresh.** The next 20 rows load as you scroll near the end. A failed first load shows a message and **Try again**; empty shows "You're all caught up." (no filter), "No unread notifications" or "No notifications".
7. The app shows no toast: a push that arrives while the app is open shows as a banner. There is no offline cache.
8. The app is available in English, Hindi, Kannada, Tamil, Telugu and Bengali.
9. There is no delete and no Mute all in the app.

### Push setup (app)

1. After sign-in, allow notifications when the phone asks. If you decline, no push is registered.
2. If the phone blocks HI Hub notifications, the Notifications list and settings show "Notifications are off" with "Allow HI Hub to send alerts on this phone." and an **Open settings** button. Returning to the app re-checks.
3. On Android, pushes use the "HI Hub" notification channel. Tapping a push opens the item (or the Notifications list when it has no target) and marks it read. At sign-out the phone stops receiving your pushes.

### Settings → Notifications

Web: `/candidate/settings?tab=notifications`. App: Settings → Notifications (`/settings/notifications`).

1. Open the tab. You see a table with a description for each category and two switch columns: **Email** and **Web push** (the app calls them App (push) and Email). There is no In-app column; in-app is always on.
2. Rows for Candidates: Applications, Interviews, Money, Contracts, Assessments, Learning, Daily digest, Weekly summary, and a fixed **System and security** row.
3. **Money and Contracts:** the Email switch is on and cannot be turned off (tooltip "Always on"; "Emails for these always send so you never miss a payment or contract step."). Their Push switch works.
4. **System and security:** both switches are on and fixed ("Account and security alerts always reach you.").
5. Defaults: Applications, Interviews, Money, Contracts, Assessments and Learning email and push on; Daily digest email and push on; Weekly summary email on, push off.
6. Flip a switch; only the changed switch is saved and the table is disabled until the save finishes. Web: failure toasts "Failed to update preference"; success shows no toast. App: failure flips the switch back with a message. The app also has a master switch per channel (saves every row that differs, skipping locked emails).
7. What each switch governs: **Interviews** covers interview scheduling, rescheduling, reminders, AI interview reminders, a Hirer cancelling an interview, a declined reschedule request and a move to the Interview stage. Other stage moves follow **Applications**. Assessment invites, reminders, expiring notices and results follow **Assessments**. Course notices follow **Learning** (with Learning email or push off, the in-app row is still written). Events emails always send; Events push and the bell follow Applications. Profile, onboarding, HI Score and skill notices are always-on System and security with no switch.
8. There is no Mute all switch for Candidates on the web or app (it can be set only through the API).

## Hirer

1. Open **Notifications** in the Hirer sidebar (`/hirer/notifications`). It works like the Candidate page (filters, Mark all read, Clear all, toasts, 12 per page) with differences:
   - Each row has a **Delete notification** icon (visible on hover or focus on desktop, always on phones). Toasts: "Notification deleted" / "Could not delete the notification". Clicking it does not open the row.
   - The type picker swaps Assessments for **Reports**.
   - Links: job (`/hirer/jobs/<id>`), application (`/hirer/jobs`), interview (`/hirer/interviews?id=<id>`), contract and offer (`/hirer/jobs`); AI-assessment-ready rows open the interview; community, profile and event links work as for Candidates. Rows raised by Candidate actions such as application, interview accepted and offer accepted carry no target and only mark read.
   - You see only notifications scoped to your organization.
2. Settings: `/hirer/settings?tab=notifications` shows the Email and Web push table (Applications, Interviews, Money, Contracts, Daily digest, Weekly summary). Money and Contracts email is locked on. A success toast confirms a save and a toast reports failure. The table shows no loading or error state, so it may look empty while loading.
3. Your switches govern events raised on the Hirer face only.
4. Billing notices to the organization owner: "Refund issued" (in-app and push; the email comes from billing), AI credits running low, Credits added, Hiring fee terms changed, and Plan price update scheduled (emails have a **Manage billing** button to `/hirer/settings/billing`).

## Vendor

1. Open **Notifications** (`/vendor/notifications`). Same as the Hirer page, with per-row delete and the same filters and mark actions.
2. Links open the exact record: an application opens that applicant on Applications (`/vendor/applications?applicationId=<id>`), an offer or contract opens Offers (`/vendor/offers?contract=<id>`), a job opens `/vendor/jobs/<id>`, a nudge opens Applications → Nudges, a represented candidate opens `/vendor/candidates/<id>`. Notifications written before 2026-12-10, or with no record, open the tab for their category (Applications and Interviews to Applications; Contracts to Offers).
3. Settings: `/vendor/settings?tab=notifications` shows the Email and Push matrix without the Community and System rows. It shows no loading or error state.

## Institution

1. Open **Notifications** (`/institutions/notifications`). Same list as the Hirer page, with delete. Links work only for community, profile and event items; enrollment notices open nothing.
2. Settings: `/institutions/settings?tab=notifications` has a **Mute all** switch above the Email and Push table. Turning it on stops email and push for Applications and Interviews on the Institution face; the table is disabled while it is on; a toast confirms muted or unmuted. Mute all never stops in-app rows or locked categories. Student enrollment notices belong to Applications.

## Admin

### Admin Notifications: `/admin/notifications`

1. Shows only your own notifications, 12 per page. The type filter offers System, Contracts, Skills, Flags, Payouts and Organizations (filtering on Organizations returns nothing today). Status filter All, Unread, Read.
2. Every row shows the bell icon. A row opens `/community`, `/admin/candidates` or `/admin/organizations`, or nothing. Mark read, Mark all read, per-row delete and Clear all work as for other roles. Opening the page clears the sidebar badge; marking read refreshes it.

### Announcements: `/admin/announcements`

Sidebar: System → Announcements. Three tabs: **Broadcast**, **Maintenance window**, **Sent notices** (`?tab=maintenance`, `?tab=history`). The old addresses `/admin/broadcast` and `/admin/maintenance-window` redirect here.

**Send a broadcast**

1. Open the **Broadcast** tab. Pick an audience: Anonymous visitors, All logged-in users (default), Candidates, Vendors, Institutions, Hirers, Admins. Each shows a reach number, which counts subscribed devices, not people (a person with two browsers counts twice). If reach fails, numbers show "-".
2. Fill Title (up to 120 characters), Message (up to 500) and Audit note (up to 500). Live counters turn red at the limit.
3. **Send broadcast** stays disabled until audience, title, message and audit note are all non-empty.
4. Press it. The button reads "Sending". Success: "Broadcast sent to <audience>"; title, message and audit note clear. Failure: "Failed to send broadcast" and your text stays.
5. A broadcast is a push to subscribed devices only. It does not appear in anyone's Notifications list (including Admins). There is no confirmation step, no recall and no protection against double-sending, so do not press twice. If the push provider rejects it, the page still says success and the entry shows a Failed tag in Recent broadcasts.
6. **Recent broadcasts** (right side, newest 10) shows title, a Failed tag if any, audience, "<n> recipients" and relative time. It does not show the audit note or sender. States: "Recent broadcasts could not be loaded" with **Retry**; "No broadcasts sent yet".

**Schedule a maintenance window**

1. Open the **Maintenance window** tab.
2. Set Start and End (not before today). If End is not after Start: "End must be after the start time."
3. With a valid range, suggested wording appears for Title (200 characters), Body (4000) and Scroll bar message (500). If it fails: "Suggested wording could not be loaded" with Retry; you can type your own. At the limit: "Character limit reached - trim to stay within <n>."
4. If you edit the wording then change the window, "Your wording still names the previous times" appears with **Use the new wording** and **Keep my wording**; choose one before scheduling.
5. A preview of the email loads shortly after the title and body are valid (empty, loading, error with Retry, or the rendered email).
6. Press **Schedule deployment**. Success: "Deployment window scheduled. Notice emailed to all active users." Failure: "Could not schedule the deployment window". Every active user is emailed once and a scroll bar message shows on every page until the window ends. The maintenance email creates no Notifications row.
7. **Sent notices** lists maintenance windows (not broadcasts) and lets you cancel one.

## What you get notified about

Titles are shortened; each can arrive in-app and, where noted by the platform, by push and email.

**Candidate:** application received, moved to a new stage ("<Employer> moved your application to Interview" for the Interview stage), rejected, withdrawn or declined on your behalf by your vendor; job invitations; interview scheduled, rescheduled, reschedule declined, cancelled, and reminders (24 hours and 1 hour); AI interview reminders and window closing (24 h and 2 h); offer ready to sign (Offer ready to sign); contract extended or converted to full-time; timesheet approved or changes requested; monthly timesheet reminder; payout dispatched or overdue; vendor released you; assessment invited, reminder, expiring and result; onboarding and profile notices; Personality Test pending, left open, due, result stops counting soon, expired; skill request decisions; new Terms and Conditions; HI Score changes; Open to Work confirm; course access granted, final assessment open, certificate earned, idle reminder, course purchased or closed; events (seat, waitlist, host updates, start reminders, evaluation, results); daily digest and weekly summary.

**Hirer:** new application received; candidate accepts an interview, asks to reschedule, accepts or declines your offer (also a vendor declining on a candidate's behalf); job nomination accepted or declined; skill request approved or rejected; contract approaching its end date (30, 7 and 1 days); timesheets awaiting your approval; organization verified; candidate finishes or misses their AI interview; candidate withdraws; events; billing notices (refund issued, credits low or added, hiring fee terms changed, plan price update scheduled); daily digest and weekly summary.

**Vendor:** a represented candidate applies and needs approval; a placed candidate accepts or declines; a nudged candidate applies; a hirer sends an offer for your candidate; a candidate requests release; timesheets awaiting approval; payouts dispatched or overdue; candidate withdraws; organization verified; events; contract commission changed; daily digest and weekly summary (with your bench figures).

**Institution:** a student enrolls; organization verified; events; weekly summary with invites, sign-ups, assessments and placements; daily digest.

**Admin:** your own System, Contracts, Skills, Flags, Payouts and Organizations notices.

## Rules and limits

- In-app notifications cannot be switched off. Money and Contracts email cannot be switched off (their push can). System and security is always on.
- Switches saved by you are stored per face; changing a switch back to its default removes the stored override.
- Mute all (where available) turns off Email and Push for Applications and Interviews only. It never removes in-app rows, locked emails or always-on categories. Only the Institution web Settings has a Mute all switch.
- List page size is 12 on the web; the app loads 20 at a time. A type filter on the web loads the newest 100 rows and filters them, so an older match may not appear.
- The sidebar badge counts rows not marked read, polls about every 30 seconds, and shows "99+" above 99.
- Toasts: up to four at once, 6 seconds each; a burst larger than 200 new rows toasts only the newest 200.
- Only Hirer, Vendor, Institution and Admin pages have a per-row delete; the Candidate web page and the app do not. **Clear all** exists on every web page.
- Daily digest 9 AM local; weekly summary Monday 9 AM local; nothing is sent for an empty day or week. Both digests are on for email by default; the Candidate daily digest also pushes by default.
- Broadcast limits: title 120, message 500, audit note 500 characters. Maintenance: title 200, body 4000, scroll bar message 500.
- Course emails and push are re-checked just before sending and skipped if Learning is off, Mute all is on, or access ended. A failed quiz attempt sends nothing.
- A reminder is dropped if you already acted on the item before it is sent.
- Web push permission is asked once as a visitor if the browser was never prompted; signed in, the token registers only when permission is already granted. Logging out of the web keeps the device as an anonymous visitor.

## Common problems

| Symptom | Why | What to do |
|---|---|---|
| Notifications badge does not clear when I open the page | Opening the page marks nothing read | Press **Mark all read** or open each row |
| I clicked a notification and nothing opened | The row has no target (for example older rows, Hirer rows about Candidate actions, Institution enrollments) | Open the related page from the menu; the row is still marked read |
| "Could not mark notifications as read" | The request failed | Try again; the rows stay unread |
| A failed single mark-read shows nothing and the row stays unread | Silent failure on one row | Press **Mark all read** or retry |
| I want to delete one notification but see no delete button | Candidates (web and app) have no per-row delete | Use **Clear all** (web), which deletes every notification |
| "Could not clear notifications" | The request failed; rows come back | Try again |
| "Notifications are off" note (web) | The browser has not allowed notifications | Press **Turn on**, or allow notifications for the site in browser settings |
| "Notifications are off" with **Open settings** (app) | The phone blocks HI Hub notifications | Open phone settings and allow notifications, then return to the app |
| I get no push on my phone | Permission denied, no push registered, push switch off, or you are signed out | Allow notifications, check Settings → Notifications switches, sign in again |
| I turned off Applications email but still get an email | Money and Contracts emails are always on; events emails always send; some emails raised on another face ignore your switches | These are expected; use the digest switches for summary mail |
| I cannot turn off email for Money or Contracts | These emails are locked on so payment and contract steps are never missed | Turn off Push for them if you do not want alerts |
| Candidate Assessments filter shows nothing | The filter matches by category and may have no rows | Use the Applications filter or All types |
| I see no new rows with a type filter on | The web filters only the newest 100 rows | Clear the filter or use the status filter |
| Toast popups stopped | Mute all, push off for that category, or a moderation warning (never toasted) | Check Settings → Notifications; the row still shows in the list |
| Digest email arrives at an odd hour | Sent at 9 AM in your time zone (organization country for non-candidates) | Check your time zone or country |
| Weekly summary did not arrive | Nothing happened that week, or both switches are off, or Mute all is on | Check Settings → Notifications |
| Settings table looks empty (Hirer, Vendor) | The preferences table shows nothing while loading and no error if loading fails | Reload the page |
| Hirer/Vendor Settings changes do not stop a Candidate-facing or other-face notice | Switches govern events raised on your own face | Expected |
| Admin: broadcast does not show up in Notifications | Broadcasts are push-only to subscribed devices | Expected; check reach and Recent broadcasts |
| Admin: "Failed to send broadcast" | The request failed; fields are kept | Check connection and retry once |
| Admin: broadcast says sent but history shows Failed | The push provider rejected it though the page toasted success | Check Recent broadcasts; resend only after confirming |
| Admin: Schedule deployment is disabled | Time range invalid, wording stale (choose Use the new wording or Keep my wording), or a request is running | Fix the range or pick a wording option |
| Admin: "Suggested wording could not be loaded" | Suggestion request failed | Press **Retry** or write the wording yourself |
