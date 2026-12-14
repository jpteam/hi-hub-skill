# Invoices and Earnings

HI Hub bills the hirer once a month for approved contract timesheets. In the same run it raises one matching "counterpart" invoice for whoever gets paid for the work: the vendor organization when a vendor represents the candidate, otherwise the candidate directly. All money moves outside the platform: the hirer pays HI Hub, an HI Hub admin records that payment, HI Hub pays the vendor or candidate, and the admin records that too. The platform never moves money itself.

Hirers see invoices, vendors see receivables, candidates see earnings and statements, and HI Hub admins see everything plus the finance dashboard. Placement fees for full-time and internship hires are raised when the offer is signed (see the Offers and Hires guide (`08-offers-and-hires.md`)).

## Contents

- How billing works (monthly run, amounts, tax, due dates, statuses)
- Candidate (web and app): Earnings, statements, payout account
- Hirer: Invoices
- Vendor: Invoices, payout account
- Admin: Invoices, generate, settle, Finance dashboard
- Rules and limits
- Common problems

## How billing works

### The monthly run

- Invoices are generated automatically on the 7th of every month (India time) for the previous calendar month. An HI Hub admin can also run it by hand for any month.
- Only timesheets that the hirer has approved (HIRER_APPROVED) and that are not on an invoice yet are billed. Draft, submitted, vendor-approved and rejected timesheets are never billed.
- A timesheet counts in the month in which its week ends (Monday plus 6 days).
- Timesheets with zero hours produce nothing and stay unbilled. A timesheet whose contract has no rate, no currency or a rate of zero is skipped and stays unbilled. Monthly-salary (full-time and internship) rates are never billed from timesheets.
- Running a month again is safe: a timesheet already on an invoice is never billed twice.
- A timesheet approved after the run for its month is picked up only if an admin runs generation by hand with "Also sweep uninvoiced timesheets from prior months". Nothing alerts the admin.
- If a hirer has approved work in more than one currency in a month, one invoice per currency is produced. Invoices never convert currencies; each invoice has the currency frozen on the contract at signing.
- A hirer with nothing eligible gets no invoice that month.

### The invoices that come out of a run

For each hirer, currency and month:

1. One hirer invoice (direction: hirer-facing). Its number on screen is `HIHUB-` plus the invoice id padded to six digits, for example `HIHUB-000123`.
2. One counterpart invoice per payee: a vendor invoice for candidates represented by a vendor (the vendor organization is the payee), or a candidate statement for standalone candidates (the candidate is the payee). A candidate represented by a vendor at generation time gets no statement of their own; the vendor's invoice carries their lines.

New invoices are born "Approved". There is no admin approval step.

If an invoice already exists for the same hirer, month and currency, late-approved timesheets go on a new supplement invoice (shown as its own row, numbered like the original with `-S1`, `-S2` and so on).

### Amounts, commission, GST and TDS in plain words

- Each line is hours worked times the contract's hourly rate, rounded to the smallest currency unit. Supported currencies: INR, USD, JPY (yen has no decimals).
- Commission: the platform keeps a percentage of the ex-tax amount on every contract invoice. The percentage is the one saved on the contract when the offer was first sent (the standard plan seed is 20 percent, and it can differ per contract). The hirer pays the full invoice amount; the payee receives the rest. If an invoice mixes contracts with different percentages, the screens say "Mixed rates". A contract with no saved fee terms is not invoiced.
- GST: 18 percent of the ex-tax total, added on top of the hirer invoice only.
- TDS: 10 percent of the payee's share, withheld from payee invoices only (vendor and candidate). It is not 10 percent of the gross.
- Worked example (commission 20 percent): hirer invoice ex-tax 100,000; GST 18,000; hirer pays 118,000. Platform commission 20,000. Payee share 80,000; TDS 8,000; net 72,000 (amounts in minor units, for example paise).
- Placement fee on signing (paid full-time or internship offers): either a number of months of the monthly rate (in steps of 0.5 months) or a percentage of first-year salary (monthly rate times 12, or the job's annual figure), as locked on the contract. A standalone placement is kept by the platform. For a vendor-represented placement the hirer pays the full fee and the vendor's invoice is half of it; the platform keeps the rest. Plan 1 standard values: full-time 20 percent of annual fixed salary standalone, 2 months when vendor-represented; internship 1 month standalone, 2 months vendor-represented. Invoices already raised never change when a plan changes.
- Every fee amount shown to a user carries the rate that was applied on that invoice.

### Due dates

- Hirer invoice: due on the 14th of the month in which it is generated (00:00 India time).
- Counterpart (vendor or candidate) invoice: due on the 21st.
- If the run happens on or after the 14th (a late or manual run, or a supplement), both due dates move to the next month.
- "Expected in account" for a payee is the dispatch date, else the due date, plus 2 business days for INR or 5 for USD and JPY (weekends skipped; bank holidays are not considered).

### Statuses

| Status | Meaning | Who sets it |
|---|---|---|
| APPROVED | Issued and awaiting payment. Hirer label "Pending payment"; vendor label "Awaiting hirer"; candidate label "Pending payment" | The monthly run |
| HIRER_SETTLED | The hirer paid HI Hub; hirer label "Settled" | An admin ("Mark settled") |
| PLATFORM_SETTLED | HI Hub paid the vendor or candidate; vendor label "Paid to you"; hirer label "Paid out to candidates" | An admin ("Settle") |

Draft, Pending approval and Void exist for old records only; new invoices never use them. Settled invoices are final: no reverse, no partial settlement, no amount or reference recorded.

Settlement is manual and off-platform: no notification is sent to the hirer, vendor or candidate when an admin settles (a payout notice and a payout-overdue reminder series exist for counterpart invoices; the overdue reminders run on days 1, 3, 7 and then weekly after the due date).

### Notifications

Only HI Hub admins are told when invoices are raised (invoice raised, supplement raised, counterpart raised, lines appended). Hirers, vendors and candidates get no "invoice raised" message from the platform.

### Currency display

Amounts are shown with the currency's own symbol and decimals. Totals across currencies are added under one label in some places (candidate KPIs, vendor KPI cards); there is no conversion.

## Candidate

Candidates see earnings and statements only for standalone (non-represented) work. While a vendor represents you, the Earnings page and statements are hidden and the vendor handles payment.

### Open Earnings (web)

1. Sidebar, click **Earnings** (`/candidate/earnings`).
2. If a vendor represents you, you are sent to `/candidate` with "Your vendor manages this on your behalf".
3. Three tiles, each captioned "Before TDS withheld": **Paid** (statements the platform has settled), **Pending** (approved or hirer-settled but not yet paid out) and **Current month**. Current month usually reads zero, because regular invoices carry the previous month as their billing month.
4. **Statements** lists your statements newest first (up to 20, no pager). Each row shows the number (`HIHUB-…`), a status pill (APPROVED, HIRER SETTLED, PLATFORM SETTLED), issue date, the net amount and the due date.
5. Each row has a breakdown: Total billed for your work, Less: Human Intelligence Hub commission (with the applied rate, or "Mixed rates"), Less: TDS withheld (with its rate), Net paid to you, and dates Invoice raised, HI Hub received, Sent to you, Expected by (or Estimated by before dispatch).
6. Click **View statement** to open the statement in a drawer.
7. **Payment history** lists older payout records (created date, amount, status Reconciled, Failed or Pending). New work does not create these, so it is usually empty.
8. **Cycle progress** shows the latest statement through Pending, Approved and Paid; the Pending stage is never dated because new invoices skip it.
9. With no statements and no payments, you see a first-use page ("No earnings yet") with an illustrative estimator (job currency, hourly rate, hours per week giving billed total for four weeks, commission at your locked percentage, 10 percent TDS and net) and the buttons **Browse contract jobs** and **Browse courses**.
10. The page has no download, export, search or sort, and does not update live.

### Open a statement (web)

1. From Earnings click **View statement**, or go to `/candidate/invoices/:id`. The page has a **Back to earnings** link.
2. The header shows the platform as the issuer, the status pill (Pending payment, Settled, Paid out to candidates), "Statement for", the number and "Receivable share".
3. **Payment schedule**: Invoice raised, Due date, HI Hub received, Dispatched to you, Expected in account.
4. Line table: name, timesheet reference (`TS-<contractId>-<yy>W<ww>`), week, hours, rate per hour and total. Click a row to open that timesheet. Line rows show the gross (before commission).
5. Summary: Total billed, Commission (with rate), TDS withheld (with rate) and Net paid.
6. The statement is read-only: you cannot dispute, download or share it. Another candidate's statement, or one where you have no line, shows "statement not found".

### Earnings (app)

1. In the app, go to Profile, then **Earnings** (`/profile/earnings`). The app shows this entry even for a represented candidate.
2. A switch toggles the hero between **This month** (usually zero) and **All time**, with a month-over-month arrow when two months exist.
3. Stats: Total jobs, This month and This week (invoices expected to credit in that month or week).
4. **Breakdown** lists your four latest invoices (project, number, date, `+ amount`). Tap one to open `/profile/earnings/<id>`.
5. **Next payout** shows the earliest expected credit among unpaid invoices.
6. Pull down to refresh. Amounts shown are your line total before TDS. The app shows no payment history, no PDF and no timesheet link, and the list is limited to 20.
7. The app's statement detail shows status, a three-stage schedule (Pending, Approved, Paid), summary dates and a line breakdown. Its Total billed and commission figures may not add up to Net paid (known display difference from the web) and its reference chip is `TS-<timesheetId>`.

### Payout account

Web: Settings, tab **Finance**, card **Payout**. App: Settings, **Payout account** (`/settings/payout-account`).

1. Fill in: Account holder name, Bank name, Account number, IFSC / SWIFT-BIC, Country code (2 letters, uppercase, for example IN), and PAN card. On the web PAN is required; the app treats PAN as optional.
2. To update, re-enter the full account number (and the full PAN to change it). The saved account number and PAN are shown masked (last four characters). An empty PAN in the app clears the stored PAN.
3. Click **Save payout details** (web). You see "Payout details saved." In the app, tick "I certify these details are accurate. HI Hub will use them for payouts." and save.
4. You have one primary account. The details are self-declared; there is no KYC or document upload, and the app label "Verified" for a PAN does not mean it was verified.
5. While a vendor represents you, this card shows "Payouts managed off-platform" ("Your vendor handles payouts directly") and you cannot edit. Saving returns "Your vendor manages your payout — you cannot edit while represented." In the app you see "No payout account yet" and a generic failure message.
6. Limits: holder name up to 255 characters; account number 4 to 64; bank name up to 128; IFSC/SWIFT up to 32; PAN up to 10.
7. Settlement does not read this account: an admin can mark you paid even without one, so keep it accurate.

## Hirer

Invoices need the Invoices module on your plan; otherwise you see a locked or upgrade screen.

### Open Invoices

1. Sidebar, section FINANCE, click **Invoices** (`/hirer/invoices`).
2. Tabs: **All**, **Awaiting Payment** (status Pending payment) and **Settled** (hirer settled or fully settled). Switching tab returns to page 1.
3. Columns: Invoice # (`HIHUB-…`), Type (Full-time, Contract, Internship), Billing Month, Issued, Due, Status, Total. Total is the amount including GST ("incl. GST" caption). Supplements appear as their own rows. Rows are 25, 50 or 100 per page.
4. With no invoices at all you see "No invoices yet" ("Hire talent and your invoices will show up here.") with the buttons **Post a job** and **Explore talent**. With none on a tab: "No invoices awaiting payment" or "No settled invoices yet" with **View all invoices**.
5. There is no pay button, payment instructions, search, sort or export.

### Open one invoice

1. Click a row. A drawer opens (the link gets `?id=<invoiceId>`). The full page is `/hirer/invoices/:id`, with a **Back to invoices** link.
2. You see the status pill, "Settled <date>" once settled, **Download PDF**, an issue banner when needed, and the printable tax invoice: From (the platform), To (your organization), each line with candidate name, job title and timesheet reference, SAC code, hours, rate, taxable value, GST rate and amount, total, amount in words, and a "Supplements" field showing the parent invoice for a supplement.
3. Click a line to open that timesheet in `/hirer/timesheets`.
4. Issue banner "Need changes to this invoice?": appears when a line's timesheet was not yet approved when invoiced, or when rejected timesheets for the billing month were not resubmitted. It points to the HI Hub admin contact (`support@joinhihub.com`). Late approvals appear on a supplement.
5. To pay: pay the invoice total including GST (the figure shown) outside the platform. The invoice changes to Settled only after an HI Hub admin records your payment.
6. Not found or someone else's invoice: you see a "not found" message and return to the list.

### Download the PDF

Click **Download PDF**. The button reads "Generating..." while it works, then "Invoice downloaded". On failure: "Failed to generate invoice PDF". The PDF is made in your browser (A4, image-based, so text is not selectable); there is no stored server copy. The file name is the invoice number.

## Vendor

### Open Invoices

1. Sidebar, section FINANCE, click **Invoices** (`/vendor/invoices`).
2. KPI cards: Total receivable, Platform settled (count of settled rows) and Platform commission. These add up only the rows on the current page, in the first row's currency.
3. Filters: segments **All**, **Approved**, **Hirer settled**, **Platform settled**, and a month picker. **Clear filters** resets. The Hirer settled segment normally shows nothing because your receivables go straight from Approved to Platform settled.
4. Columns: Invoice (with a "Receivable" tag), Payer ("Human Intelligence (Platform)" for payout invoices), Issued, Due, Amount receivable, Commission (amount with the applied rate beneath, or "Mixed rates"), Status. Sorting works only on the loaded page; click a header again to clear. Default order is newest first.
5. Vendor status wording: Approved reads "Awaiting hirer", Hirer settled reads "Hirer paid · payout pending", Platform settled reads "Paid to you".
6. With no invoices: "No invoices yet" ("Invoices for your placed talent will show up here."). With none matching filters: **View all invoices**.
7. Click a row for a drawer with the status, "Settled on <date>", **Download PDF** and the printable. Note the vendor printable adds 18 percent GST in your browser and shows a grand total above your receivable, so use the "Amount receivable" figure and not the printed grand total. You do not see TDS or net payable.
8. The detail page (`/vendor/invoices/:id`) shows header, a message ("Paid — the platform has settled this receivable." or "Pending — the platform will settle this receivable by the due date."), a Details card with dates, and "Your candidates' lines" with the commission percentage and your receivable share. It has no PDF button; the list drawer is the place to download.
9. You cannot settle, dispute or export from this page.
10. A vendor user without an organization sees an error ("User has no organization").

### Payout account

1. Settings, tab **Payout account**.
2. Only an organization Owner or Admin can view or save it; others get a forbidden error.
3. Fields: Account holder name (up to 255), Bank name (up to 128), Bank account number (4 to 64; re-enter in full to update), IFSC / SWIFT (up to 32), Payout currency (INR, JPY or USD), GSTIN for invoicing (up to 15) and PAN (up to 10).
4. If your organization's GSTIN was read from a verification document, the saved GSTIN is that value and a different one is rejected.
5. Click **Save payout account**. You see "Payout account saved successfully." Details are self-declared; no verification step exists.

## Admin

### Invoices list

1. Sidebar, section FINANCE, open **Invoices** (`/admin/invoices`).
2. Toolbar: search ("Search by invoice number, party name or org ID" — a number matches the invoice id only, not an organization id), **Status** (Draft, Pending approval, Approved, Hirer settled, Platform settled, Void), **Direction** (Hirer-facing, Vendor payable, Candidate payable), a billing month picker, and **Generate invoices for month**. Filters are hidden on narrow screens.
3. Columns: Invoice, Party, Type (Payable for hirer invoices; Receivable for payout invoices), Direction, Billing month, Total, Status, Actions. Total is the grand total including GST or net of TDS where stored. Sort on Invoice, Direction, Billing month, Total or Status. 25, 50 or 100 per page.
4. Click a row for a drawer: status pill, settled date, **Download PDF** (the only place an admin gets a PDF), the printable (for a payout invoice the payee as From with masked PAN or GSTIN, platform as Bill-to), a "Fee applied" summary when the invoice stored a fee, and the timesheet issue banner for hirer invoices.

### Generate invoices for a month

1. Click **Generate invoices for month**.
2. Choose the billing month (defaults to the current month; the form wants `YYYY-MM`), optionally an organization (first 200 organizations; default all), and optionally tick "Also sweep uninvoiced timesheets from prior months".
3. Click the submit button. Success: "Generated N invoices, M supplements, appended lines to K invoices" or "No new invoices — N orgs processed, nothing eligible." If some hirers were skipped: "Skipped N org(s) (see audit log for reasons)". Failure: "Failed to generate invoices".
4. Run it only after the month's timesheets are approved. The screen does not show skip reasons or past runs. Any six-digit month is accepted, including future months.

### Mark a hirer invoice settled

1. On an Approved hirer invoice, click **Mark settled**. The slide-over "Mark hirer-settled" confirms the hirer settled off-platform and that this does not dispatch payouts. Add optional notes (up to 2000 characters).
2. Confirm. You see "<number> marked hirer-settled". The button shows "Saving…" while working.
3. Do this only after the hirer's payment has arrived. It cannot be undone and sends no notification.

### Settle a payout invoice (vendor or candidate)

1. On an Approved vendor or candidate invoice, click **Settle**. The slide-over "Settle counterpart invoice" says the platform has paid the vendor or candidate off-platform and the invoice moves to Platform settled. Add optional notes.
2. Confirm. You see "<number> settled". The payee gets a payout notice.
3. Check that the payee has actually been paid first. The screen does not check that the hirer paid, and it does not need a payout account on file. The amount shown is the ex-tax total, not the figure that moves through the bank (the hirer invoice includes GST, a payee invoice has TDS withheld).
4. Using Mark settled on a payout invoice, or Settle on a hirer invoice, fails with `INVOICE_INVALID_TRANSITION`; so does either action on an invoice that is not Approved.
5. A settlement stamps the time and your id, adds notes to the invoice, logs a status event and marks the invoice's timesheets as settled.

### Invoice detail page

`/admin/invoices/:id` shows the number, status, a Receivable badge on payout invoices, links to the parent (supplement) and the paired counterpart invoice, **Line items**, an **Audit log** (actors may show as "User #id"; system events as "User #null"), Details dates, a Generation note ("Auto-issued (born Approved) — no admin approval was required.") and a "Fee applied" card. An Approved invoice shows one button: **Settle** or **Mark Hirer-Settled**. Unlike the list, it acts immediately with no confirmation and no notes. There is no PDF button on this page.

### Finance dashboard

1. Sidebar, section FINANCE, **Finance Dashboard** (`/admin/finance`).
2. Period control: Today (last 24 hours), 7d, 30d (default), Quarter, Year. If more than one currency exists, a currency selector appears (first alphabetically by default); amounts are never converted.
3. Six tiles: Cash invoiced, Received (with % collected), Commission earned (with take-rate), Payouts owed, Outstanding, Overdue invoices.
4. Panels: cash-flow trend (invoiced vs received; by day for spans up to 60 days, else by month), "Cash flow by organization" (top 8), "Overdue receivables" (invoice, organization, due date, days late; up to 500), "Collection rate by currency" and "Ageing buckets" (0-15, 16-30, 31-60, over 60 days).
5. Errors: "Finance data could not be loaded" with **Retry**.
6. Reading it carefully: Cash invoiced and the trend count both hirer and payout invoices and exclude GST, so they overstate what a hirer owes. Payouts owed reads only legacy payout rows and is usually zero. Overdue includes unpaid payee invoices past the 21st, shown with "Unknown organization". Do not treat these totals as exact net receivables. There is no export and no custom date range control.

## Rules and limits

- Monthly run: 7th at 00:05 India time, for the previous month. Manual runs by admins only.
- Eligible: approved, un-invoiced, positive-rate hourly timesheets with hours above zero, whose week ends in the billing month.
- Currencies: INR, USD, JPY. No conversion anywhere in invoices, earnings or finance.
- GST 18 percent on hirer invoices only. TDS 10 percent of the payee share on vendor and candidate invoices only. Commission percentage is per contract (standard plan seed 20 percent).
- Due: hirer on the 14th; vendor and candidate on the 21st; both move to next month if generated on or after the 14th.
- Expected credit: due or dispatch date plus 2 business days (INR) or 5 (USD, JPY).
- Statuses that new invoices use: Approved, Hirer settled, Platform settled. Settled is final.
- Visibility: hirers see only their own organization's invoices (Approved and later); vendors only their own receivables; candidates only their own statements and only their own lines; admins see all.
- Candidates and vendors cannot see GST/TDS details the way the hirer sees GST; vendors do not see TDS or net.
- PDF: made in the browser; hirer (list drawer and detail page), vendor (list drawer) and admin (list drawer) can download; candidates cannot.
- Statement list for candidates: newest first, shows all matching statements even though page controls exist.
- Payout account: one per candidate, one per vendor organization; vendor account needs Owner or Admin; candidates cannot edit while represented.
- Settlement notes: optional, up to 2000 characters.
- Admin settle actions send no hirer or candidate notification other than the payee payout notice.

## Common problems

| Symptom | Why | What to do |
|---|---|---|
| Hirer sees no invoice for last month | Nothing was approved in that month, or the run has not happened (runs on the 7th), or the plan lacks the Invoices module | Check approved timesheets; wait until after the 7th; ask an admin to run generation for the month |
| A timesheet is not on any invoice | It was not Hirer-approved when the month was run, it has zero hours, or its contract has no rate or currency | Hirer: approve it. Admin: run generation for that month with "Also sweep uninvoiced timesheets from prior months" |
| Late-approved week appears on a second invoice with `-S1` | Supplement invoice for an already-issued month | Expected; pay or track it like any invoice |
| Hirer banner "Need changes to this invoice?" | Some timesheets were unapproved or rejected for that month | Approve or resubmit those timesheets; email `support@joinhihub.com` for changes |
| Hirer paid but invoice still says "Pending payment" | Settlement is manual | Admin must click Mark settled after the payment arrives |
| Candidate: "Your vendor manages this on your behalf" on Earnings | A vendor represents you | The vendor receives and manages payment. Request release in Settings if you want to be paid directly |
| Candidate: Current month shows zero | Regular invoices carry last month as their billing month | Look at Paid and Pending and the Statements list instead |
| Candidate: totals on Earnings do not equal the statement net | Tiles are before TDS; statements show the net after commission and TDS | Compare using the breakdown on the statement |
| Candidate: no Download button on a statement | Candidates have no PDF download | View the statement on screen |
| Candidate: cannot edit payout account | You are represented by a vendor | The vendor handles payment |
| Candidate: PAN required (web) | The web form requires PAN | Enter the PAN, or the full PAN when updating |
| Vendor: Hirer settled filter is empty | Vendor receivables skip that status | Use Approved and Platform settled |
| Vendor: printed PDF total is higher than my receivable | The vendor printable adds GST in the browser | Use "Amount receivable" in the list |
| Vendor: cannot open or save payout account | Only an organization Owner or Admin can | Ask an Owner or Admin |
| Vendor KPI totals look wrong | KPIs sum only the current page and mix currencies | Filter by month and check currency per row |
| Admin: `INVOICE_INVALID_TRANSITION` | Wrong button for the invoice type, or invoice is not Approved | Hirer invoice: Mark settled. Payout invoice: Settle. Only Approved invoices can be settled |
| Admin: "Failed to generate invoices" | A server error | Retry; a hirer can be skipped if another run was working on it at the same moment |
| Admin: "Skipped N org(s)" after a run | A hirer was busy or failed; reasons are not shown on screen | Run again for that organization |
| Admin: generation for a second currency fails for a hirer | A hirer with approved work in two currencies in one month can collide on the invoice number and be skipped | Escalate to engineering |
| Admin: audit log shows "User #null" | System-created events have no user | Expected for auto-issued invoices |
| Admin: finance totals look too high | Totals include both hirer and payout invoices and exclude GST | Use the invoice list for exact figures |
| Invoice amounts in notifications look 100 times too small for JPY | Admin notification text divides by 100 for every currency | Use the invoice itself |
| Download PDF: "Failed to generate invoice PDF" | Browser could not render the page | Retry, try another browser, or scroll through the invoice first |
