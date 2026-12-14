# Offers and Hires

An offer is a Statement of Work (SoW) that a hirer sends for a candidate. The candidate signs it, or, when a vendor (recruitment agency) represents the candidate, the vendor's master signatory signs it. Signing moves the application to PreBoarding; the hirer then confirms Hired, and only then does the person appear under My Hires. This guide also covers how vendors manage represented candidates (My Employees, invites, release) and how candidates see and request release from a vendor.

Building and sending the offer itself, and every pipeline stage move, belong to the Applications guide (`05-applications-and-pipeline.md`). This guide starts after the hirer presses "Send to candidate".

## Contents

- Key ideas (statuses, who signs, rules)
- Candidate (web): Offers, Compare offers, sign, decline, Representation tab
- Candidate (app): Offers
- Hirer: My Hires, extend, convert to Full-Time, Tracking
- Vendor: My Employees, invites, release, Offers inbox, sign on behalf, Candidate panel
- Rules and limits
- Common problems

## Key ideas

### Contract (offer) statuses

| Status | What it means |
|---|---|
| DRAFT | The hirer is still preparing it. Not visible in the candidate's or vendor's Offers list. |
| SENT | Sent and waiting for a signature. Shown as "Awaiting signature". This is the only status that can be signed or declined. |
| SIGNED | Signed by the candidate (or the vendor's master signatory). The application is at PreBoarding. |
| DECLINED | The candidate (or vendor) declined it. Final. The hirer must create a new offer. |
| REVOKED | A signed offer withdrawn because the hirer rejected the application. Final. |
| EXPIRED | Exists as a label, but nothing in the platform sets it today. A SENT offer never times out and a SIGNED offer stays SIGNED after its end date. |

DECLINED, REVOKED and EXPIRED are final. If the hirer wants to offer again, a new draft is created.

A hirer can pull a SENT offer back to DRAFT by saving it as a draft. Nobody is notified and the offer disappears from the candidate's list.

### Who signs

- Standalone candidate (no vendor): the candidate signs.
- Represented candidate (an active engagement with a vendor): the vendor's master signatory signs. The master signatory is the oldest active Owner of the vendor organization; if there is no Owner, the oldest active Admin.
- The hirer's "send" is not a signature. There is no countersignature step.
- When the hirer sends, the platform re-checks representation. If the candidate became represented (or was released) after the draft was made, the signer switches accordingly.
- If a vendor organization has no Owner or Admin to act as master signatory, the hirer cannot send the offer (error `VENDOR_NO_MASTER_SIGNATORY`).

### Privacy while represented

While a vendor represents a candidate, the offer, its rate and its payment details are visible to the vendor only. The candidate has no Offers or Earnings pages. The candidate's application detail shows the start date and end date, and "Your vendor will accept this offer on your behalf."

### Frozen rate and locked fee terms

- Signing freezes the rate, rate period (hour or month) and currency on the contract. Later changes elsewhere do not alter it.
- The platform's fee terms (commission percentage for contracts, placement fee for full-time and internship) are locked on the contract when the hirer first presses "Send to candidate". A later change to the hirer's plan never changes terms already locked. A re-send keeps them unless the hire type or the candidate source (standalone vs vendor) changed.
- Hirers see the locked fee as "Commission rate" (contract hires) or "Placement fee" (full-time or internship hires). Vendors see "Commission rate" or "Your placement fee share" on offers (never the hirer fee).

### One active hire rule

A candidate cannot sign an offer that conflicts with something already signed or hired:

- Full-time offer: blocked if the candidate has another full-time offer signed or hired anywhere, or a contract offer signed or hired in the same hirer organization.
- Internship offer: blocked if the candidate has a full-time or internship offer signed or hired anywhere.
- Contract offer: blocked only if the candidate has a full-time offer signed or hired in the same hirer organization. Two contract offers are fine.
- A candidate whose status is "On notice" skips all these checks and may hold several signed offers.
- Revoked, declined and expired offers do not count.
- Signing one offer does not decline the candidate's other SENT offers.
- The job type used is the type the job had when each offer was sent.

Error shown when blocked: `CANDIDATE_ALREADY_HIRED`.

### What signing does

Signing (by the candidate or vendor) does these in one step: records the typed-name signature, marks the contract SIGNED (start date kept, or set to today if empty), moves the application to PreBoarding, freezes the rate, and raises the placement invoice where one applies (see below). It does not make the candidate "Placed" or "Hired" yet: that happens when the hirer moves the application to Hired. A signature alone never closes a job.

Placement invoice at signing: a paid full-time or internship offer raises one placement invoice for a standalone candidate and two for a vendor-represented candidate (hirer invoice plus a vendor share). A contract offer raises none at signing; its monthly invoices carry the commission percentage locked on the contract. Amounts are in the Invoices and Earnings guide (`10-invoices-and-earnings.md`). If the contract has no placement terms saved, it is signed without a placement invoice.

### Signed record and PDF

When the offer is signed, the platform freezes the agreement text as signed (with the signer's typed name) and builds a PDF in the background. Only the hirer (My Hires, Contracts tab) and HI Hub admins can open it. Candidates and vendors have no download.

### SoW template

When the hirer sends, the platform picks the SoW wording for the job type (full-time, contract, internship, unpaid internship) and whether the signer is the vendor, and pins the current published version. If no template exists, the send fails (`AGREEMENT_TEMPLATE_NOT_FOUND`). The text can show placeholders such as the hirer's name, candidate's name, job title, start and end dates, salary and period, currency and expected hours per day. Some UI text calls this a "Service Level Agreement" or "SLA" in places; it is the same SoW.

### Notifications

Notices depend on notification settings that are rolled out per environment, so they may not all be live:

- Offer sent to a vendor: vendor organization users get "Offer awaiting your approval". A standalone candidate gets the normal application stage notice from the move to Offered; there is no separate offer notice.
- Candidate signs or declines: the hirer organization's users (and the sourcing vendor, if any) are notified ("Offer Accepted" / "Offer Declined").
- Vendor signs on behalf: no one is notified (not the hirer, vendor or candidate).
- Vendor declines: the hirer's users and the candidate are notified ("Offer Declined"). The vendor organization itself is not.
- Revoked signed offer (application rejected): the candidate gets "Offer Revoked" and the sourcing vendor gets a revoke notice. Both appear in-app and as push, not email.
- Extension or conversion emails open `/candidate/offers/:id/accept`, or `/candidate/applications` for a vendor-represented candidate.

## Candidate

### Open your offers (web)

1. Sidebar, click **Offers** (`/candidate/offers`). The sidebar item is hidden if a vendor represents you (see below).
2. The page shows a list on the left and the sign pane on the right (stacked on small screens). The first offer is selected automatically; click another to change.
3. Each row shows the company, job title, a company link, the contract type (Contract, Full-time, Internship), the start date (or "Start TBC"), and pay such as `₹60,000 – ₹60,000 /monthly` (one figure when min equals max, "To be finalised" when none).
4. Status pill on each row: Signed, Declined, Revoked, Rejected (a SENT offer whose application was rejected) or Awaiting signature. DRAFT never shows. Offers replaced by a Full-Time conversion show an "Ended" tag next to Signed.
5. Rows are paged 25 per page by default; the list refreshes each time you open the page, not live.
6. With none, you see "No offers yet".

### Compare offers (web)

1. On the Offers page, click **Compare offers**. The button appears only when the current page holds two or more offers.
2. A drawer opens with one column per offer and rows Base comp, Start date, End date, Role, Company, Status.
3. It highlights "Highest pay" (monthly-equivalent in your preferred currency) and "Earliest start" only when exactly one offer wins. If pay or start date does not separate the offers, the headline says so. Hourly pay is converted at 2080 hours a year; annual pay is divided by 12.
4. Base comp shows an extra "approx amount /monthly" line when the offer's currency or period differs from your preferred currency and monthly.
5. If fewer than two offers: "You need at least two live offers to run a comparison."
6. Note: it compares every offer on the page, including declined, revoked or expired ones, and its Status row reads "Signed" or "Awaiting signature" only. Check the real status in the list.

### Read and sign an offer (web)

1. Select the offer (or open `/candidate/offers/:id/accept`, which shows the same pane full width with a **Back to offers** button; the id is the contract id).
2. Read the header (company and job links), the **Engagement terms** panel (start date or "To be finalised", end date or "Open-ended", compensation, contract type, and for contract offers the expected hours per day, plus a converted approximate figure if the currency differs from yours) and the agreement text. Use the expand button to read it full screen. Work location appears as a tile when the job has several locations.
3. In **Type your name to sign**, type your full legal name. It must match the name on your account (spaces and capitals are ignored; minimum 2 characters). A mismatch shows "Typed name must match your profile name exactly."
4. Tick the agreement checkbox.
5. Click **Sign & accept**. The button stays disabled until the name matches and the box is ticked.
6. On success you see "Offer accepted — you are now hired" and go to `/candidate/applications`. Your application is at PreBoarding; you are not yet marked Hired until the hirer confirms. Your signed card then reads "Signed and stored" with your typed name and the date.

### Decline an offer (web)

1. In the sign pane click **Decline offer**.
2. Enter a reason (required; maximum 1000 characters; blank is refused with "Please share a short reason so the hirer has context").
3. Click **Confirm decline**. You return to `/candidate/offers`.
4. What happens: the offer becomes DECLINED, any scheduled interviews for the application are cancelled without notice, and the application moves to a "Declined" stage. The reason is checked but is not stored or shown to the hirer; the hirer gets a fixed-text notice. The hirer can send a new offer.

### What the sign pane shows instead of the form

- Signed: "Signed and stored" card.
- Declined: "You declined this offer". Revoked: "The hirer revoked this offer".
- Application rejected: "This application has been rejected".
- You already hold a full-time offer: "Only one active full-time engagement is allowed at a time" lock card. (The screen only checks hired full-time roles. If it lets you try and the server refuses, you get an error toast.)

### Replaced by a Full-Time conversion

If your hirer converted your Contract or Internship to Full-Time, you get a new offer to sign here. Once you sign it, the earlier offer shows "Ended" next to Signed, and your application detail shows a "Converted to Full-Time" tag. If you decline it, nothing else changes; your current engagement continues and the hirer can try again.

### Representation tab (Settings)

Shown only while a vendor represents you. Reach it from Settings, tab **Representation and release** (`/candidate/settings?tab=representation`).

1. See the vendor name and "Vendor since <date>" with the status.
2. To ask to leave, click **Request release**, optionally give a reason (up to 1000 characters, with a live counter), then **Send request**. You see "Release requested — awaiting your vendor."
3. While a request is pending, a card shows "Release requested" and a **Withdraw** button ("Release request withdrawn.").
4. A request does not end representation by itself; only the vendor or an HI Hub admin ends it. The vendor gets a notification. A request needs an active engagement ("You can only request release while ACTIVE.") and only one can be pending ("A pending release request already exists.").
5. Once released, the tab disappears and Offers, Earnings and invoice pages open for you.

### Represented candidates (what is hidden)

- The Offers and Earnings sidebar items are hidden. If you open `/candidate/offers`, `/candidate/offers/:id/accept`, `/candidate/earnings` or `/candidate/invoices/:id` you are sent to `/candidate` with "Your vendor manages this on your behalf".
- Timesheets, applications and interviews stay available.
- An offer sent to you before representation began cannot be signed by you (`VR_OFFER_ACCEPT_NOT_ALLOWED`) and the vendor does not see it either; it is fixed when the hirer sends again (the signer switches to the vendor).

### After release by a vendor

- Your signed contracts stay signed and the hire stays on the hirer's My Hires.
- An offer the vendor was holding (SENT) is not in your list and cannot be signed by anyone until the hirer sends it again, which then goes to you as a standalone offer.
- Pending applications that were waiting for the vendor's approval are withdrawn.
- You get "You are now a standalone candidate". Any vendor, including the one who released you, can invite you again; you choose whether to accept.

## Candidate (app)

The app is candidate-only and has fewer offer features than the web.

1. Go to **Offers**. It is a segment next to Jobs and Applications.
2. Cards show logo or initials, job title, company, pay and dates, and a status pill: pending (SENT), accepted (SIGNED), declined, expired, withdrawn (REVOKED). Pay is abbreviated (for example 85k) with the currency code in front.
3. The list reloads on its own every 30 seconds while visible, when the app returns to the foreground and when a push arrives; you can also pull down to refresh. It shows only the first 25 offers.
4. Tap an offer to open it. Read the terms and agreement (collapsed with **Read more** / **Read less**).
5. In the sign panel type your name (must match), tick the box and tap **Sign**. On success: "Offer accepted — you are now hired", then you go to Applications.
6. To decline, tap **Decline**, enter a reason in the bottom sheet (Confirm stays disabled while blank) and confirm.
7. A bottom banner replaces the sign panel for signed, declined, revoked, expired, rejected-application, full-time-conflict and non-signable (for example draft) offers.
8. Differences from web: no Compare offers, no Representation settings or release request, no full-screen agreement view, no paging beyond 25 offers, and the list card does not show "rejected" for a SENT offer on a rejected application (the detail does). A push notification opens the notifications list, not the offer. If a signing request is retried after a bad connection, you may see "already signed" even though it worked; refresh the list to confirm.
9. A represented candidate may still see the Offers tab in the app. It will be empty, and signing is refused with `VR_OFFER_ACCEPT_NOT_ALLOWED`.

## Hirer

### Where hires appear

A hire is a signed contract whose application the hirer has moved to Hired. A candidate who signed but is still at PreBoarding is not a hire yet. A hire leaves the list if its contract is revoked or the application leaves Hired. An ended contract date does not remove it.

My Hires needs the Hires module on your plan; otherwise you see an upgrade state (`MODULE_LOCKED`).

### Open My Hires

1. Sidebar, section HIRES, click **My Hires** (`/hirer/my-hires`).
2. Tabs: **All**, **Full-time**, **Contract**, **Internship**. Changing tab resets the page and clears the Job filter.
3. Filters: a multi-select **Job** (your first 100 jobs, narrowed to the tab's type) and a search box ("Search by name or role": candidate name or job title). **Clear filters** resets job and search and toasts "Filters reset".
4. Columns: Candidate (avatar, name, verified tick, a vendor badge naming the vendor when an active vendor represents them, email), Role, Type, Start, End (only for Contract; others show a dash), Hiring manager (the user who created the contract).
5. Pages of 25, 50 or 100 rows.
6. Click a row to open **Hire details**.

### Hire details drawer

- Header: avatar, name, job title, email, phone, **View Profile**, and the actions **Extend** and **Convert to Full-Time** when allowed (see below).
- **Engagement** tab: job title, type, start date, joining date (same as start), rate with period ("/month" or "/hour"), end date (contract only), hiring manager, the locked fee ("Commission rate" on a contract hire, "Placement fee" on a full-time or internship hire), the extension history (previous and new end date, who, when), and for a converted hire the Contract or Internship engagement it replaced.
- **Contracts** tab: every contract this candidate has with your organization, any status (drafts included), with role, type, start, rate, status and an open button. Click a signed contract to open its PDF in a new tab. If the PDF is not ready you see "Contract PDF is being generated or is unavailable." (the same message for pending and failed). Other contracts open the application on the job's pipeline tab. The status pill is green for Signed and neutral for everything else. A contract replaced by a conversion is labelled "Ended".
- **Timesheets** tab (Contract hires only): week, hours, amount and status (Draft, Submitted, Vendor approved, Approved, Rejected). Amount is hours times rate for hourly contracts and a dash for monthly. Click a row to open it in `/hirer/timesheets`.
- No sign, revoke or end-contract action exists here.

### Extend a contract

1. Open the hire. Click **Extend** (shown only for a Contract hire with an end date).
2. In the dialog "Extend contract" see the current end date and pick a **New end date** later than it. There is no upper limit; it may be in the past if the current end date already passed.
3. Click **Extend contract**. You see "Contract extended to <date>.", the hire refreshes and the candidate is notified.
4. Only a signed Contract hire with an end date can be extended (`HIRE_NOT_EXTENDABLE` otherwise; an internship has no end date). A date not later than the current one is refused (`EXTENSION_END_DATE_NOT_LATER`). Submitting the same date again does nothing. The signed document and the job's own dates do not change. Renewal reminders at 30, 7 and 1 days follow the new end date.

### Convert a Contract or Internship hire to Full-Time

1. Open the hire. Click **Convert to Full-Time**. The hire drawer closes and the offer drawer opens in Full-Time mode: monthly salary, no end date, no expected hours, start date today or later, and the location shown read-only.
2. Fill in the offer and send it. If a conversion offer is already drafted or sent the button reads **View Full-Time offer**.
3. The application stays at Hired, and the hire stays listed with its Contract or Internship type until the candidate signs. The job does not need to be open.
4. The candidate (or the vendor for a represented candidate) signs on the Offers page. When signed, the earlier contract ends (its end date becomes the day before the Full-Time start if it ran to or past that date), the hire becomes Full-Time everywhere, and a new fee event applies using the plan's current terms locked at that send.
5. Rules: only a signed, non-converted Contract or Internship on an application at Hired can be converted (`HIRE_NOT_CONVERTIBLE`). Start date before today is refused (`CONVERSION_START_IN_PAST`). A rate must be monthly (`CONVERSION_RATE_PERIOD_INVALID`). If the earlier contract is no longer signed when the candidate signs, signing fails (`CONVERSION_SOURCE_NOT_ACTIVE`).
6. If the candidate declines, only the conversion offer is declined and you can start another. Rejecting the application revokes the conversion offer along with the signed one.
7. Timesheets on the ended Contract stay listed and can still be submitted, approved and invoiced; while the Full-Time start is in the future the old contract remains open for new week entries.

### Location on the offer

When a job has two or more locations, the offer drawer shows a location field. Preferred places come first; a place outside the candidate's preference is tagged "Outside the candidate's preference."; a place with no openings is listed last as "No openings left" and cannot be picked. If you press send with no location chosen for a candidate who stated a preference, you see "Choose a location for this offer." The location can be changed on every save or re-send until the candidate signs.

### Rate entry limits

On send you must give amount, period (hour or month) and currency. The amount is a whole number from 0 to 2,000,000,000. A paid job needs at least 1 ("rateAmount must be at least 1"); an unpaid job accepts 0. Each send also writes the offer's start and end dates onto the job.

### After you reject a signed application

The signed contract becomes REVOKED, the candidate and sourcing vendor are told, and the candidate goes back to Active (status Hired may remain on the profile). To re-offer, move the application out of Rejected and a new draft is created.

### Tracking

`/hirer/tracking` is not in the sidebar and currently always shows "Failed to load tracking data". Do not rely on it.

## Vendor

### My Employees

1. Sidebar section TALENT, click **My Employees** (`/vendor/my-employees`). The old paths `/vendor/candidates` and `/vendor/invites` redirect here (the query string is dropped).
2. The table lists non-accepted invites first (the first 100 invites) and then your represented candidates. A person is your employee, and "On bench", only after they accept your invite and an active engagement exists; pending, expired or cancelled invites never count as employees.
3. Toolbar: search ("Search name, email, title..."), **Department**, **Hiring state** (Actively looking - Hired, Actively looking - Immediate joinee, Actively looking - On notice, Not looking), **Invite status** (Pending, Accepted, Expired, Revoked), **Clear**, and **Send invite**. `?inviteStatus=PENDING` preselects Pending. `?invite=paste` or `?invite=upload` opens the Send invite drawer.
4. Columns: Candidate, Department, Pipeline (Placed, PreBoarding, Interview ready, On bench, Inactive, Onboarding), Company placed, Invite status, Hiring state, Rate and earnings, Actions. Invite rows show dashes in the candidate-only columns. Pipeline order: any Hired application means Placed; any PreBoarding application means PreBoarding; a confirmed interview means Interview ready; otherwise On bench.
5. Rate and earnings show the rate card and an estimated "earned" amount. For hourly rates it is the rate times approved hours; for monthly it is the rate times whole months since the first signed contract starts. Known display issue: JPY rates show 100 times too small in this column.
6. Actions menu: a candidate row offers **Manage** and **Release**; an invite row offers **Resend** and, only while Pending, **Cancel**. Clicking a row opens Manage or the invite preview.
7. Errors show "Employees unavailable" with **Retry**. Empty state: "Invite candidates to build your bench." Invites beyond the first 100 are not reachable here.

### Send invites

1. Click **Send invite**. The drawer has tabs **Single Email** and **Upload CSV**, an optional Department and an optional personal message (up to 2000 characters).
2. Single Email: enter the email (required; "Enter a valid email address" for a bad or numeric-only address; disposable addresses are refused) and click **Send invite**. You see "Invite sent to <email> - awaiting candidate consent to link."
3. Upload CSV: drop a `.csv` (only CSV is accepted; "Only CSV files are supported"). Use **Download template** for the format with columns `email` and `candidate_name`. Maximum 500 data rows. Zero rows shows "This file has no rows..." and more than 500 shows "This file has N rows. The limit is 500 rows per upload." and Send stays disabled.
4. When a file is attached it is checked at once and a **File check** card shows Total, Ready, Skipped (already invited) and Failed, with a row/field/email/reason table for failures. Send invites enables only when at least one row is Ready.
5. Click **Send invites**. You see "Sent N invite(s)" with skipped and failed counts. With none sent: "No invites were sent - check the CSV for errors".
6. Refusals: the person already has an active engagement with a vendor (`CANDIDATE_ALREADY_ENGAGED`), the email belongs to a non-candidate account (`INVITE_EMAIL_NOT_CANDIDATE`), or any organization already has a pending invite to that email (`INVITE_ALREADY_PENDING`). A released candidate can be invited again, including by the vendor that released them. An existing candidate account can be invited; they sign in and choose Join, which creates the engagement.
7. Invite facts: the link expires 7 days after sending. The Department you pick is not stored on the invite today, and any department filter hides invite rows.
8. The Send invite button on a candidate profile hides for represented candidates, shows "Invite pending" when one is pending, and otherwise opens the drawer prefilled.

### Manage an invite

1. Click an invite row to open the preview: name, email, status pill (Pending, Accepted, Expired, Revoked), expiry ("in N days" or "expired"), and **Invite history** (Invite sent, Invite resent, Invite cancelled, Invite expired, with date and sender).
2. **Resend** works for Pending, Expired and Revoked invites: it issues a new link and a new 7-day expiry, and the old link stops working. Accepted invites cannot be resent (`VENDOR_INVITE_ALREADY_ACCEPTED`). Resend is limited to once per 60 seconds per invite; the button reads "Resend available in N seconds". You see "Invite resent to <email>".
3. **Cancel invite** works only on a Pending invite and toasts "Invite to <email> cancelled". Accepted, expired and revoked invites cannot be cancelled.

### Manage a candidate

1. Click a candidate row or **Manage**. The drawer "Manage <name>" (or the page `/vendor/candidates/:userId`) has tabs **Overview**, **Placements**, **Skills**, **Applications**.
2. Overview: change **Department** (applies at once; "<name> assigned to <department>"), set **Primary state** (Actively looking, Not looking) and **Current status** (Hired, Immediate joinee, On notice), and the **Rate card**. These market-state fields do not change offers or contracts.
3. Set rate card: click **Set rate card**, enter the amount in your organization's currency (USD if unknown); the period is fixed to Hourly. A bad amount shows "Enter a valid amount"; more than 1,000,000,000 shows "Enter an amount up to 1,000,000,000". On save: "Rate card set for <name>". The panel text says history is kept, but saving overwrites the rate card with no history.
4. Placements: placed company, date of joining and amount earned (a rough estimate; hourly estimates currently read zero). Timesheets listed here show only submitted weeks.
5. Applications: the candidate's job applications with stage and vendor approval (Pending, Approved, Rejected, Withdrawn, Not required). Offers do not appear here; use Offers.
6. Name links open the read-only profile at `/vendor/candidates/:userId/profile`, which has a Vendor representation section (stage, rate card, department, market state, and a paged list of applications with "Awaiting approval" pills). There is no Release button on that page.
7. A candidate you do not represent can still open by URL, but every change fails with `VENDOR_CANDIDATE_NOT_IN_ORG`.

### Release a candidate

1. Use **Release** from the Actions menu or the drawer header.
2. The confirmation "Release <name>?" explains: the candidate becomes standalone, pending application requests are withdrawn, in-progress applications and existing hires continue, and any vendor may invite them again later (their choice). Click **Release candidate** (or **Cancel**).
3. Success shows "<name> released" with the number of withdrawn pending applications.
4. Release is permanent and has no check for active contracts, SENT offers or live timesheets, and it does not warn about them. After release: signed contracts stay signed; a SENT offer you held cannot be signed (`VENDOR_CANDIDATE_RELEASED`) until the hirer sends again; a timesheet already vendor-approved may get stuck with no standalone next step (see the Timesheets guide (`09-timesheets.md`)).
5. A candidate's release request does not appear on any vendor screen; you only get a notification. Your own release ends the representation (a pending request may stay pending). HI Hub admins can also force a release.

### Offers inbox

1. Sidebar section TALENT, click **Offers** (`/vendor/offers`).
2. Toolbar: search ("Search candidate, job, or hirer..."), **Offer status** (Awaiting signature, Signed, Declined, Expired, Revoked), **Job type**, and **Clear**. The list state is kept in the URL; search waits 300 ms. The Job type filter and sorting apply to the loaded page only.
3. Columns: Candidate, Job, Type (Contract, Internship, Full-time), Hirer, Date of joining, Email, Rate, Actions. Rate is shown divided by 100 for every currency, so JPY looks too small.
4. A SENT row shows **Review & sign**; other rows show a badge (Signed, Declined, Revoked, Expired). Any row opens the drawer. Drafts never appear.
5. Empty states: "No offers yet", "No offers to sign", "No signed offers", "No declined offers", "No expired offers", "No revoked offers", or "No offers match these filters". Errors show "Offers unavailable" with Retry.

### Sign on behalf of a candidate

1. Click **Review & sign** (or `/vendor/offers/:contractId/accept`). Header: job, "Statement of Work", the hirer and "On behalf of <Candidate>".
2. Read the Engagement terms (including the locked "Commission rate" for a contract, or "Your placement fee share" for a placement) and the agreement text.
3. Type your own name as the signer, tick the checkbox, and click **Sign SoW**. Only the master signatory (oldest active Owner, else Admin) can sign. Everyone sees the button, but others get `VENDOR_NOT_MASTER_SIGNATORY`. The typed name must match the signing user's account name (`VENDOR_SIGNATORY_NAME_MISMATCH`).
4. On success: "SoW signed on behalf of <Candidate>", and you land on the Signed filter.
5. If the candidate was released, signing fails with `VENDOR_CANDIDATE_RELEASED`. If the candidate already holds a full-time hire, the page shows "<Candidate> already holds a full-time offer" with only **Decline offer**.
6. To decline, click **Decline offer**, enter a reason (required), confirm. You see "Offer declined on behalf of <Candidate>". The reason is not stored; the hirer and the candidate get a fixed-text notice. The master signatory is required and you may decline even after releasing the candidate.
7. An offer owned by another organization gives `VENDOR_CONTRACT_NOT_OWNED`. The page does not show rejected applications: a SENT offer on a rejected application shows the form and the server refuses (`APPLICATION_ALREADY_REJECTED`).
8. Vendor signing sends no notification to anyone.

## Rules and limits

- Only SENT offers can be signed or declined. Signing an already-signed offer returns `CONTRACT_ALREADY_SIGNED`; any other status returns `CONTRACT_NOT_SENT`.
- Typed name: 2 to 255 characters, must match the signer's account name ignoring case and extra spaces.
- Decline reason: required, not blank, up to 1000 characters; not stored.
- Signing is refused if the application was rejected (`APPLICATION_ALREADY_REJECTED`).
- No offer expiry exists; EXPIRED is never set automatically.
- Candidate Offers list: 25 per page by default (up to 200 by the system), newest updated first; drafts hidden. App shows the first 25.
- Vendor Offers list: pages of 25, 50 or 100; states Awaiting signature, Signed, Declined, Expired, Revoked.
- My Hires: pages of 25, 50 or 100; Job filter lists up to 100 jobs.
- Release request: reason up to 1000 characters, only one pending at a time, only while the engagement is active.
- Vendor invites: 7-day expiry, 60-second resend gap, CSV up to 500 rows, message up to 2000 characters, email up to 255 characters, disposable emails refused.
- Rate card: amount up to 1,000,000,000 in the main currency unit.
- Contract extension: later date only; Contract hires with an end date only.
- Conversion: Contract or Internship, signed, at Hired; monthly rate only; start today or later.
- Rejecting an application revokes only the signed contract; a SENT contract on that application stays SENT but cannot be signed.
- The hirer's locked fee terms do not change when the plan changes.
- The decline reason, rate and offer are not visible to a represented candidate; vendor sees them.
- Only the hirer and admins can open the signed PDF. There is no candidate or vendor PDF download.
- Hirer's My Hires needs the Hires module on the plan.

## Common problems

| Symptom | Why | What to do |
|---|---|---|
| Candidate sees "Your vendor manages this on your behalf" and is sent to the dashboard | A vendor represents the candidate; offers and earnings are the vendor's | The vendor signs and manages them. To handle offers yourself, request release in Settings, Representation and release |
| Candidate cannot sign: `VR_OFFER_ACCEPT_NOT_ALLOWED` | Representation began after the offer was sent | Ask the hirer to send the offer again so the vendor signs |
| "Typed name must match your profile name exactly." / `OFFER_TYPED_NAME_MISMATCH` | Typed name differs from the account name | Type the full name exactly as on the account profile |
| Vendor: `VENDOR_SIGNATORY_NAME_MISMATCH` | Typed name differs from the signing user's account name | Type your own account name as shown |
| Vendor: `VENDOR_NOT_MASTER_SIGNATORY` | Only the oldest active Owner (else Admin) can sign | Ask that person to sign, or fix the Owner/Admin roles |
| Hirer cannot send: `VENDOR_NO_MASTER_SIGNATORY` | The vendor organization has no active Owner or Admin | Ask the vendor to restore an Owner or Admin |
| `CANDIDATE_ALREADY_HIRED` | The one-active-hire rule: another conflicting offer is signed or hired | Resolve the other engagement first, or ask whether the candidate is On notice |
| Offer shows a full-time lock card or banner | Candidate holds a hired full-time role | Decline the offer or wait until the current engagement ends |
| `CONTRACT_NOT_SENT` | The offer is not in Awaiting signature (declined, revoked, retracted, or still draft) | Refresh the page; ask the hirer for a new offer |
| `APPLICATION_ALREADY_REJECTED` or "This application has been rejected" | The hirer rejected the application | Contact the hirer; they must move it out of Rejected and send a new offer |
| Candidate offer disappeared | The hirer pulled it back to draft, or the candidate became represented, or a vendor released the candidate | Wait for the hirer's re-send |
| Vendor: `VENDOR_CANDIDATE_RELEASED` | Candidate is no longer on your bench | The offer cannot be signed; you may decline it. The hirer must send again to the candidate |
| Vendor: `VENDOR_CONTRACT_NOT_OWNED` | The offer belongs to another organization | Open it from your own Offers list |
| Candidate signed but is not in My Hires | Hire status starts only when the hirer moves the application to Hired | Hirer: move the application to Hired in the pipeline |
| Hirer: "Contract PDF is being generated or is unavailable." | Signed PDF still being built, or build failed | Retry shortly; if it persists, ask an HI Hub admin to regenerate it |
| Hirer: `MODULE_LOCKED` or an upgrade screen on My Hires | The plan lacks the Hires module | Upgrade the plan |
| `HIRE_NOT_EXTENDABLE` | Hire is not a signed Contract with an end date (internships and full-time cannot be extended) | Use Convert to Full-Time instead if appropriate |
| `EXTENSION_END_DATE_NOT_LATER` | New date is not after the current end date | Pick a later date |
| `HIRE_NOT_CONVERTIBLE` | Not a signed Contract or Internship at Hired, or already converted | Check the Contracts tab |
| `CONVERSION_START_IN_PAST` / `CONVERSION_RATE_PERIOD_INVALID` | Start date before today, or rate not monthly | Choose today or later and a monthly rate |
| `CONVERSION_SOURCE_NOT_ACTIVE` | The earlier contract is no longer signed (revoked, rejected or ended) | The conversion cannot proceed |
| `AGREEMENT_TEMPLATE_NOT_FOUND` on send | No SoW template exists for this job type | Contact HI Hub support |
| "Choose a location for this offer." | The job has several locations and none is assigned | Pick a location in the offer drawer |
| `JOB_LOCATION_FULL` | The chosen location has no openings | Choose another or raise its openings on the job |
| Resend button shows "Resend available in N seconds" | Resend is limited to once per 60 seconds | Wait for the countdown |
| `CANDIDATE_ALREADY_ENGAGED` on invite | The person is already represented by a vendor | They must be released first |
| `INVITE_ALREADY_PENDING` | Some organization has a pending invite for the email | Wait for it to be accepted, cancelled or expire; note an expired-looking invite may still block until cancelled |
| `INVITE_EMAIL_NOT_CANDIDATE` | The email belongs to a non-candidate account | Use the person's candidate email |
| CSV: "This file has no rows..." or over 500 rows | Empty file or too many rows | Fix the file; split into files of 500 or fewer |
| Request release: "You can only request release while ACTIVE." | Representation is not active | Nothing to request |
| `VENDOR_CANDIDATE_NOT_IN_ORG` | Candidate is not on your bench | Open a candidate you represent |
| Tracking page error | The Tracking page does not work today | Use the Pipeline and My Hires pages |
| App shows "already signed" after a weak-connection tap | A retried sign request reached the server twice | Pull to refresh the list; the first tap likely succeeded |
