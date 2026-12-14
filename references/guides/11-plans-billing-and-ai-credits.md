# Plans, Billing and AI Credits

Hirer companies pay HI Hub through one subscription per organization. The plan on that subscription decides which Hirer modules open and how many AI credits the organization gets each year. Everyone in the organization who has a Hirer login shares the same plan and the same credit balance. HI Hub staff (Admin) manage plans, prices, coupons, credit costs and see subscribers and AI costs. Candidates, Vendors and Institutions have no plan or billing screens (Candidates only pay for a paid course, which is covered in the Learning guide (`12-learning-and-courses.md`)). The mobile app has no billing screens at all.

## Contents

- How plans and access work (all roles should know this)
- Hirer: see your plan, choose or change a plan, pay by card, coupons, cancel, resume, update the card, invoices, AI credits
- Candidate, Vendor, Institution: what applies to you
- Admin: plans, pricing, rollout, coupons, AI credits, subscribers, AI costs, hiring fees
- Rules and limits
- Common problems

## How plans and access work

- One organization has one subscription. Any Hirer user in the organization can view it, pay, change plan, cancel, resume and apply a coupon. Plan purchase, plan change and credit purchase also need the organization to be approved by HI Hub; cancel and resume do not (an organization can always leave a paid plan).
- Every approved organization is on a **Free** plan until it pays for another. Free is offered in every country. Free opens Community and Events, and Settings, billing, Hirer Profile, Company and Notifications always stay open.
- A page whose module the plan does not include shows a lock card reading "<page> is part of the plan" with an **Upgrade plan** button instead of the page content. Nothing else is blocked: there is no automatic redirect to Change plan for lack of a paid plan.
- Each paid plan lists the modules it opens, its included AI credits, and its Hiring fees (the placement fee for full-time and intern hires, per candidate source). Plans carry no limit on jobs, seats or pipelines, and a plan change is never blocked because of usage.
- Plan 1 is a single yearly plan with one yearly price. There is no free trial: the card is charged at checkout.
- Which paid plans a company sees on Change plan depends on which plans HI Hub allotted to that organization. A plan that was not allotted cannot be chosen or paid for. The plan the company is already on always stays listed.
- A paid plan's price for a country is that country's own price if one exists, otherwise the "All countries" price. Amounts show in the right currency (for example JPY shows with no decimals).
- Paid features work while the subscription is Active, and for a short grace period (default 3 days) after a failed renewal (Past due). After that, paid modules lock and the organization falls back to Free-plan access.
- A downgrade keeps every module until the change takes effect. Then the modules missing from the new plan lock. No data is deleted.
- The candidate profile view for a Hirer is "full" only while the subscription is Active and linked to a payment; with Free, Plan selected, Past due, Unpaid, Paused or Canceled the candidate profile stays locked (masked).

### Subscription statuses (the badge on Plan & billing)

| Badge | Meaning | Paid features |
|---|---|---|
| Plan selected | A paid plan was picked but not paid yet | No (Free access) |
| Checkout not finished | Payment was started but not completed | No |
| Active | Paid and running | Yes |
| Past due | The last renewal payment failed | Yes, only for the grace days |
| Unpaid | Payment failed and was not recovered | No |
| Paused | Subscription paused in Stripe | No |
| Canceled | Subscription ended | No |
| Canceling | Active, but a cancel date is set | Yes until that date |

## Hirer

### See your plan and billing: Plan & billing

1. In the Hirer sidebar open **Plan & billing** (Settings → billing), `/hirer/settings/billing`.
2. The top card shows "Current plan", the plan name, the status badge, and "Billed per year" for a paid plan. The date tile reads "Next renewal" ("Auto-renews"), "Plan cancels on" ("No further charges after this date"), "Plan canceled" ("No further charges"), "Plan ending on" or "Plan ending due to currency change on" ("This plan won't renew").
3. A paid plan lists "Included in your plan" and a Hiring fees table (full-time and intern, standalone and vendor candidates, shown as "20% of annual salary" or "2 months of salary"; contract jobs show "For contract jobs, you pay the candidate for the contract hours every month."). Only fees for your organization show here; no commission or vendor share appears.
4. A paid plan also shows a Coupon card and, further down, the Invoices list.
5. Buttons on the top card depend on the situation: **Upgrade plan** (opens Change plan), **Cancel plan**, **Resume plan**, **Manage in Stripe**, **Continue to payment**, **Resume checkout**, **Subscribe again**, **Update payment method**, **Complete payment**.

If the page cannot load you see "We couldn't load your subscription." with **Retry**. If your organization has no subscription row yet, the page sends you to Change plan.

#### Banners you may see

| Banner | Button | What it means |
|---|---|---|
| Payment failed | Update payment method (Stripe portal) | Renewal failed (Past due). Fix the card. If a Stripe invoice is open the button becomes **Complete payment** and opens that invoice |
| Access paused until you pay | Subscribe again | Unpaid. Pay to restore access |
| Checkout not finished | Resume checkout | You started paying but did not finish (if no term is stored, it opens Change plan) |
| Subscription paused | Manage in Stripe | Paused in Stripe |
| Plan change pending payment | Complete payment | A plan change needs bank authentication; shows a confirm-by time |
| Renewal payment pending | | A renewal link exists without a status banner |
| Switching to <plan> on <date> / No charges today | | A change at period end is scheduled |
| Pending payment (plan name, "<price> / year") | Continue to payment, Change plan | A paid plan was chosen but not paid; your current plan stays in force until payment completes |

If the price cannot load you see "We couldn't load your plan price." with Retry.

### Choose or change a plan: Change plan

1. Open **Plan & billing** and press **Upgrade plan**, or go to `/hirer/settings/billing/change-plan`. The heading reads "Choose a plan" if you have no subscription, otherwise "Change plan".
2. You see one card per plan available to your organization, in the platform's order. Each paid card shows "<price> / year", the feature list and the Hiring fees table. A first-time buyer also sees "Charged today. Cancel within 7 days for a full refund." (This line does not show if you already pay, already took the refund, or are a returning subscriber.)
3. The current plan's button is disabled and reads "Current plan". Other paid cards read "Switch to <plan> - <price> / year" ("Start" when coming from Free). If your status is Plan selected, the selected plan's card reads "Continue to payment".
4. The Free card has no button while you are on a paid plan. You cannot "pick Free" to cancel; cancel from Plan & billing instead.
5. Press the button on a card. A dialog "Switch to <plan>?" opens.
   - **No paid subscription yet:** press **Continue to payment**. This chooses the plan and opens Checkout.
   - **Already on a paid plan:** the dialog loads a charge preview. **Confirm change** stays disabled until the preview loads.
6. Read the preview:
   - Immediate change (a higher plan, a longer term on the same plan, or an equal plan at an equal or higher yearly price): "Switches to <plan> right away.", the prorated amount due today, and "Renews at <amount> on <date>." The card on file is charged the difference at once.
   - Otherwise the change happens at period end: "Switches to <plan> on <date>." and "No charge today."
   - Where Stripe can preview it, the dialog also itemises lines, subtotal, discount, tax and total.
7. Press **Confirm change**. You see "Plan changed to <plan>." or "Plan switches to <plan> at renewal." and land on Plan & billing.
8. If your bank needs authentication, you see "Confirm the payment with your bank. Your plan changes once it goes through." You are taken to the Stripe invoice page (or Plan & billing). The plan does not change until the payment goes through.

If no plans exist for your country you see "No plans are available for your country yet." Failed loads show "We couldn't load plans." Preview errors show a message with **Retry**; if your plan's currency changed you see "Your plan's currency has changed." with the end date and no Retry.

A coupon that the new plan or term does not cover is dropped on a plan change. A coupon that is still covered stays queued.

### Pay for a plan: Checkout

1. From Change plan press **Continue to payment** (or **Continue to payment** / **Resume checkout** on Plan & billing). You land on `/hirer/settings/billing/checkout`. If the plan or term is missing you are sent back to Change plan.
2. Check the summary: plan name, description, price, and a **Charged today** row.
3. If asked, add a billing address (a postal code is required) and, if you have one, a tax ID. An invalid tax ID blocks the form until fixed. If you already saved a tax ID you cannot enter a different one.
4. Optionally enter a coupon code (see Coupons below).
5. Enter card details in the Stripe form. The page states "Card details handled by Stripe. We never see or store them."
6. Press **Pay & subscribe** (it becomes **Check payment** once the card step has settled). On success you see "Payment confirmed." and land on Plan & billing.
7. If your first invoice is 0 (for example a 100% coupon), the row says "No charge today. We save your card for your next renewal.", the button reads **Save card**, and the toast reads "Card saved. Your plan is active."

What can go wrong at checkout:

- "Add a billing address to continue checkout." Add a postal code to the organization address first.
- "You already have an active subscription. Manage it from Billing settings." You are already on a paid plan.
- "We couldn't reach Stripe to confirm your card. Check your connection, then try again." The Pay button comes back.
- "We couldn't load payment methods." / "No payment method is available in your country yet." / "We couldn't load your plan." / "This plan isn't available."
- "We couldn't start checkout." Generic failure; try again. A rare message "We couldn't start checkout in this plan's currency. Contact support." means a currency clash on your Stripe customer; support must fix it.
- Opening checkout twice (two tabs, double click) gives you one checkout; the page waits and retries briefly.
- If payment fails you can pay again. If the checkout expired (about 23 hours for the in-app form, 1 hour for a hosted page) you are sent back to Change plan.

### Coupons

- On Checkout, type the code in the coupon box. The code is checked against your plan, term and country before it is used. The summary shows "Discount (<code>)". **Remove** clears it and restarts checkout.
- On Plan & billing (live paid plan only), the Coupon card applies a code to your existing subscription. It is queued for your next renewal and shown as "Coupon <code>: <discount>, <duration>, starts on <date>". A new code replaces any queued one. Coupons do not stack.
- Coupon messages you may see: code not found, coupon inactive, expired, usage cap reached, "This code isn't available for your organization.", not valid in your country, not valid for this plan or term, currency mismatch, already used (per-organization limit, default 1).
- You cannot apply a coupon to a live subscription when: there is no live subscription, a plan change is scheduled, the coupon is first-payment-only (use it at checkout), or the coupon is not ready yet.
- A coupon use is counted only once a card is saved or a payment is taken. If you leave checkout before entering a card you can use the same code again.

### Cancel your plan

1. On **Plan & billing** press **Cancel plan** (shown on a live paid plan, Active or Past due, with no cancellation already scheduled). A drawer "Cancel <plan>?" opens and loads your terms. If it fails you see "We couldn't check your cancellation terms." with Retry.
2. Two outcomes are possible:
   - **Within the 7-day money-back window:** "You are within your 7-day money-back period. We refund <amount> to your card and move you to Free now." Confirm with **Cancel and refund** (the other button is **Keep plan**). The refund covers the paid invoices of your first paid plan; the plan ends at once and you move to Free; plan credits are reset to zero. You see "Plan canceled. We refunded <amount> to your card." You also get an in-app and push notice ("Refund issued") and an email.
   - **Outside the window:** "Your plan stays active until <date>. After that date you move to Free. No refund is issued." Confirm with **Cancel plan**. You see "Plan cancels on <date>." The badge reads "Canceling".
   - If the first invoice was 0 (full discount), inside 7 days the drawer says "Nothing was charged, so there is nothing to refund. We end your plan and move you to Free now." and the toast reads "Plan canceled."
3. The drawer cannot be closed while the cancel request runs. If it fails you see "We couldn't cancel your plan." with the reason. A refused refund reads "We could not process the refund, so your plan is unchanged. Update your payment method and try again, or contact support."

Money-back eligibility: Active plan, within 7 days of your first-ever payment, only once per Hirer for life, and never for an organization that had an earlier ended subscription (a returning subscriber). A refund does not restore AI credits you already spent.

The Stripe Customer Portal does not cancel plans. Cancellation is only on Plan & billing.

### Resume a canceled plan

1. When you scheduled a period-end cancel yourself, Plan & billing shows **Resume plan** (it replaces Cancel plan, unless the money-back refund still applies, in which case both show).
2. Press **Resume plan**. You see "Plan resumed. It renews as scheduled."
3. If HI Hub or the system scheduled the end (a disabled plan, a currency change, a new or removed country price, or an admin cancel), neither Cancel plan nor Resume plan shows. The tile reads "Plan ending on" with "This plan won't renew", plus a callout:
   - "A price for your country is now available. Choose a plan again when this one ends."
   - "The price for your country was removed. Choose a plan again when this one ends."
   - "The All countries price was removed. Choose a plan again when this one ends."
   - "The billing currency of this plan changed. Choose a plan again when this one ends."
   You keep full access until the end date, then move to Free, and choose a plan again at the new price. The organization owner is emailed once about this.

### Update your card or open the Stripe portal

1. On Plan & billing press **Manage in Stripe** (or **Update payment method** on a Past due banner). Stripe's Customer Portal opens for payment methods and invoices.
2. If you have never paid, it says "Manage in Stripe opens after your first payment." If Stripe returns no link: "Stripe did not return a portal link."
3. Returning from a card or bank redirect shows a banner that checks the payment: "Payment confirmed." / "Credits added to your account.", **Check again** while processing, or **Dismiss**.

### Invoices

- The Invoices card on Plan & billing lists invoice number, date, amount (paid, otherwise due), status and a PDF link. Loading shows skeleton rows; failures show "We couldn't load invoices." with Retry; none yet shows "No invoices yet."
- Pages hold 10, 25 or 50 rows (your choice; changing size returns to page 1).
- An abandoned zero-amount checkout never appears as a paid invoice.
- These are plan invoices from Stripe. Contract invoices and statements are in the Invoices module.

### AI credits (currently hidden in the web app)

AI credits are what the organization spends when it uses a credit-charged AI feature. The web app currently ships with the credit tile and **Buy credits** button hidden, so Hirers do not see a balance or credit-pack purchase on Plan & billing today. The credit system itself, the rules below and the Admin credit pages still exist.

- Credits belong to the organization (shared by all its Hirer users). The balance is plan credits plus unexpired credit-pack credits.
- Plan credits come from the plan: granted when the subscription first becomes Active, reset and re-granted at each renewal, and topped up (only by the difference) when you move to a higher plan. Unused plan credits do not carry over. A downgrade or switching back adds nothing. Plan credits are written off when the subscription becomes Unpaid, Paused or ends.
- Credit packs (add-ons) have their own validity in months and expire after that. Pack credits are never touched by plan resets. A pack refund claws back credits in proportion.
- Spending order: plan credits first, then packs with the soonest expiry.
- Which actions cost credits: the AI candidate-filter chat (`candidate_filter_chat`) and the AI job posting assistant (`job_assistant_chat`, one charge per chat turn or attached job description). Each action's price is set by an Admin. Both ship at 0 credits, so today they are free; an action at 0 runs with no charge.
- When credits run out: the action does not run and you see an "insufficient credits" refusal with how many were needed and available. The filter chat has no buy button in its panel today.
- If the AI action fails, the credits for that attempt are refunded (into a still-open bucket).
- When the balance drops below the low threshold (default 50) you get a low-credit notice ("AI credits running low"). Adding credits sends "Credits added". Both emails carry a **Manage billing** button.
- Buying a pack (when shown): **Buy credits** lists packs. With a saved card you confirm with subtotal, tax and total; without one you go to Credits checkout (`/hirer/settings/billing/checkout/credits`) and pay with **Pay now**. "No credit packs are on sale in your country yet." shows when none are for sale. Packs are sold only while at least one AI action costs more than 0 credits, and need a plan that grants paid features and a pack price in your plan's currency.

## Candidate, Vendor, Institution

- None of these roles has a plan, billing page or credit balance. Vendors and Institutions are not charged a subscription through this module.
- A Candidate's only payment is for a paid course (one-off INR invoice via Stripe). Paying, refunds and access are in the Learning guide (`12-learning-and-courses.md`). The Candidate gets a "You bought <course>" notice, and "HI Hub closed <course>" if a refund or lost dispute closes it.
- A Candidate sees a **Hirer's** plan only indirectly: a Hirer without an Active paid plan sees locked (masked) candidate profiles.
- The mobile app has no billing screens.

## Admin

All routes need an Admin account. A non-admin is redirected.

### Subscription plans: `/admin/billing/plans`

1. Open **Subscription plans**. Rows show plan and description, code, status, countries, active subscribers, and the actions **Edit** and **Subscribers**.
2. Search by name or code (searches in the browser). Empty states: "No plans yet." and "No plans match this search." Pages of 25, 50 or 100.
3. **Create plan** opens `/admin/billing/plans/new`. Fields:
   - Code: 2 to 32 characters, lowercase letters, digits, underscores, starting with a letter. The code can never be changed later.
   - Name: 1 to 64 characters. Description: up to 160. Badge: none, POPULAR, BEST_VALUE or LAUNCH_OFFER. Sort order: a whole number from 0 (decides card order and which change is an upgrade).
   - Modules: pick from the Hirer module list. Included AI credits: one whole number from 0 (up to 1,000,000).
   - Fields validate when you leave them. Success: "Admin created plan <name>." and you land on the Pricing tab.
4. **Edit** opens `/admin/billing/plans/:planId` with tabs Basic, Features, Pricing, Rollout. The Free plan shows only Basic and Features. There is no Trial tab.
   - **Basic:** name, description, badge, sort order; code is read-only; Save works only after a change. "Admin updated plan <name>." Renaming refreshes the Stripe product.
   - **Features:** modules, included AI credits and hiring fees. Changes to modules apply at once to every current subscriber. New credit amounts apply at each subscriber's next grant or top-up. "Admin updated features for <name>."
   - **Pricing:** see next section.
   - **Rollout:** Archive and Disable, see below.

### Pricing tab

1. The "All countries" row is always first. It has an Available switch, a currency selector, Price and Original price (the yearly price). It applies to every country that has no own entry. A country's own row wins over it.
2. **Add country** adds a row (switched off, empty prices). Enter a price and switch it on. The country's currency is fixed by the currency set for that country (set a country's currency before its prices).
3. Rules: price must be above zero ("Enter a price above zero."), and the Original price must be higher than the price ("Original price must be above the current price."). Only the yearly (term 1) price is accepted.
4. Nothing is written until you press **Save** on the row. Save is enabled only when the row differs from what is saved. Saving a switched-on row saves the price, then makes the country visible; switching off hides the country then turns the price off. Toasts: "Admin saved <country> price.", "<country> available.", "<country> hidden." Failures: "We couldn't save the price.", "We couldn't save availability.", "We couldn't turn off the price." and Save retries both writes.
5. Changing a currency clears the price boxes. A drawer "Save <country> pricing in <code>?" appears only if subscribers would end; confirming queues their cancellation. Toast: "Admin set <country> currency to <code>."
6. **Impact check:** on Save, the page counts affected subscribers. With 0 it saves at once. With N above 0 a drawer "Save <country> pricing?" reads "N subscribers will end at their period end and get an email to resubscribe." with Cancel and Save. If the check fails: "We couldn't check who this change affects. Nothing was saved." Remove country behaves the same ("Remove <country> pricing?"; failure "We couldn't check who this change affects. Nothing was removed.").
7. What ends subscribers (at their period end, with a one-time email, no automatic undo): adding a country price for a plan, switching a country price off, switching the All countries price off, and changing the All countries currency. A same-currency price change ends nobody: existing subscribers move to the new price at their own next renewal and the Hirer owner is told ("Plan price update scheduled").
8. Removing a country keeps existing subscribers renewing on their current currency unless one of the rules above applies.

### Rollout tab: Archive and Disable

- **Archive:** asks for a reason (1 to 500 characters). Archived plans are no longer offered; existing subscribers keep billing. "Admin archived plan <name>." Archive is final and disabled on an archived or disabled plan.
- **Disable:** asks for a reason and for you to type the plan code ("Type "<code>" to confirm."). Disabled plans cannot be bought, and every live subscriber is scheduled to cancel at the end of their period with an email. Disabled is final. On a disabled plan the button reads **Retry cancellations** (nobody is emailed twice). Success reports how many cancellations are still in progress; failure: "We couldn't disable the plan."
- The Free plan cannot be hidden or priced per country.

### Hiring fees on a plan

- A plan's Features include hiring fees: full-time and intern, each for standalone and vendor candidates, each row as a percent of salary (up to two decimals) or months of salary (multiples of 0.5, above 0). An incomplete block cannot be saved. No contract commission or vendor share is set on a plan.
- When you save a change to a plan's hiring fees, the owners of Hirer organizations on that plan are told by email and push. Contracts already signed keep their saved terms.
- To set a fee for one Hirer organization: Admin Organizations → open the organization's drawer → **Hiring fees** (**Fees & plans** after approval). A row left empty uses the plan fee. Saving changes sends the organization owner a notice (not while unapproved).
- When approving a pending Hirer or Vendor organization, a drawer opens first: the Hirer gets plan allotment (which paid plans they may choose), then Hiring fees; the Vendor gets the Contract commission field. If saving or approving fails, the organization stays pending and the drawer shows the error.
- Contract commission (not a plan setting): a vendor's rate is on its Admin Organizations row (**Vendor contract commission**), an institute's on the institution row (**Institution contract commission**), a candidate's on Admin Candidates. Empty means the default 20 percent. 0 to 100, up to two decimals. Changing an effective rate notifies the candidate or vendor owner; it applies to offers sent afterwards, not to running contracts or offers already sent. "Replace custom rates" on an institution sets every candidate of the institution to the default, with no undo.

### Coupons: `/admin/billing/coupons`

1. Rows show the first promotion code, discount, duration, plans, scope (Countries and Organizations), redemptions and status. A repeating coupon reads "For <n> payments". Empty: "No coupons yet". 25 per page.
2. Row actions: **Pause** (on Active), **Resume** (on Paused), **Archive** (any non-archived coupon). Archive has no confirmation and cannot be undone. Toast "Admin <paused|resumed|archived> coupon <name>."
3. New coupon: name and code are required (code is upper-cased). Percent coupons need a value from 1 to 100 and may name countries (none means all). Any coupon may name Hirer organizations (none means all); the Organizations picker lists every organization until you select countries, then only organizations in those countries. Changing countries drops picked organizations outside them, with a toast saying how many.
4. Fixed-amount coupons take one country (amount in that country's currency) or "Subscribers on the All countries price" (amount in the All countries price currency; countries may optionally limit it). If the plan has no All countries price you see "Set an All countries price for this plan before creating a fixed-amount coupon for all countries." If plans differ: "The selected plans have different All countries currencies. Pick plans that share one."
5. Duration: once (first payment only), repeating (needs a number of payments and exactly one plan; "This coupon is eligible for <n> continuous <plan> payments."), or forever. There is no billing-term choice.
6. Limits: per-organization limit (default 1), global max redemptions, and **Expires at**. Success: "Coupon created." A taken code shows an error. No screen adds a second code to a coupon.

### AI credits: `/admin/billing/credits`

The sidebar item for this page is hidden while the credit UI is off, but the URL still opens.

1. Two cards: **Credit packs** and **AI action costs**.
2. Packs: name, credits, validity in months, status, price count. **New pack** ("Admin created credit pack <name>."), edit (name, credits, validity), archive or restore, and per-country prices (above 0, in the country's currency). A pack edit does not change packs already bought or purchases in progress. If no action costs more than 0, a warning shows "Hirers can't see credit packs yet."
3. Action costs: action code, label, credits, Active switch, **Save** (enabled after a change). "Label is required." and "Credits must be a whole number, 0 or greater." Add an action with a code of lowercase letters, digits and underscores starting with a letter (2 to 64 characters). Do not switch off `candidate_filter_chat`: the filter chat then fails.

### Subscribers: `/admin/billing/subscriptions`

Read-only list (no nav item; reached from a plan's **Subscribers** link). Columns: organization (with owner email), plan, country, status, "Renews". Search by organization name or any member email; filter by plan, status, country; **Clear** resets. 25 per page, newest update first. Empty: "No subscribers yet." / "No subscribers match these filters." On narrow screens only search shows. Changing a plan or canceling for a subscriber is not available on screen.

### AI costs: `/admin/ai-costs`

1. Filters (kept in the address): from and to dates (default last 30 days; from cannot be after to), segment, actor type, feature, provider, model, organization, user, country, and the breakdown view. **Clear** removes filters.
2. Top tiles: total cost, AI calls, users, cost per user. A row of attention notes shows unpriced calls and estimated live-session usage when above 0.
3. Cost by day chart ("No AI calls in this range." when empty), cost by segment (click to filter), and a breakdown by organizations, features, providers, models, users, countries or actor types (click a row to filter).
4. Cost is attributed to the payer: a non-candidate user counts against their organization (segment hirer, vendor, institution or platform); a candidate with an active vendor engagement counts against that vendor; a standalone candidate enrolled in an institution counts against it; others are "standalone". Calls with no country show as "Unknown region".
5. Failure: "AI costs could not be loaded" with the server message. Model prices and repricing have no screen.
6. Some AI uses are not counted here (blog and UI translation, community image safety, moderation labelling).

### Course purchases: `/admin/billing/course-purchases`

Table of Date, Candidate, Course, Amount, Status (Paid, Failed, Refunded), Payment ref; status filter; 25 per page. Refunds are made in the Stripe dashboard ("A refund closes the course for the Candidate.").

## Rules and limits

- One subscription and one credit balance per organization, shared by all its Hirer users.
- No free trial. The card is charged (or saved if the first invoice is 0) at checkout.
- Plan 1 is yearly only; there is no term picker.
- Money-back refund: within 7 days of the first payment, once per Hirer for life, never for returning subscribers. Otherwise cancel runs to period end with no refund.
- A cancel at period end keeps full access until the end date, then moves the organization to Free.
- A plan change shows a preview first. Upgrades (and longer terms) are immediate and charged pro rata; others take effect at period end. A change is refused while a cancellation is scheduled (resume first), and after a currency or price-scope change you must choose a plan again when the current one ends.
- A downgrade or plan end locks modules but never deletes data.
- Past due keeps paid features for a grace period (default 3 days).
- Spending order for credits: plan first, then soonest-expiring pack. A refund of a payment does not restore spent credits. Plan credits expire at renewal; pack credits at their validity end.
- A coupon: one per subscription, no stacking, queued for next renewal when applied to a live plan; must be valid for the country, plan, term and (for fixed amounts) currency.
- Invoices list 10, 25 or 50 per page.
- Admin plan code is immutable; archive and disable are final.
- The mobile app has no billing, plan or credit screens.

## Common problems

| Symptom | Why | What to do |
|---|---|---|
| A page shows a lock "<page> is part of the plan" | The plan does not include that module (Free only opens Community and Events) | Press **Upgrade plan** and choose a plan that includes it |
| Plan & billing or Change plan sends me to "pending approval" or onboarding | The organization is not approved or onboarding is not finished | Finish onboarding; wait for HI Hub approval before choosing a plan |
| "You must be approved" style refusal on choosing a plan | Plan select, checkout, change and credit purchase need an approved organization | Wait for approval or contact HI Hub support |
| A paid plan I expect is not listed | HI Hub allots paid plans per organization; or the plan is not priced for your country | Ask HI Hub support to allot or price the plan |
| "No plans are available for your country yet." | No paid plan is priced or visible for the country | Contact support; Free is still available |
| "Add a billing address to continue checkout." | The organization address has no postal code | Add a full billing address with postal code, then retry |
| Invalid tax ID message | The tax ID does not match the organization's country format, or a different ID is already saved | Enter a valid ID; a saved tax ID cannot be replaced by another |
| "You already have an active subscription. Manage it from Billing settings." | The organization is already on a paid plan | Use **Change plan** from Plan & billing instead |
| Pay button returns with "We couldn't reach Stripe to confirm your card." | Network or Stripe problem | Check your connection and try again |
| "Payment failed" banner / status Past due | A renewal charge failed | Press **Update payment method** (or **Complete payment**); paid features stay for the grace days only |
| "Access paused until you pay" (Unpaid) | Payment was not recovered | Press **Subscribe again** |
| "Checkout not finished" | The card step was not completed | Press **Resume checkout** (or pick the plan again); abandoned checkouts expire and return to Plan selected |
| Plan change did not apply; "Confirm the payment with your bank" | The bank needs authentication | Complete the payment on the Stripe invoice page; the plan changes once it succeeds |
| Change plan preview says "Your plan's currency has changed." | The plan moved to another currency or price scope | You cannot switch; keep the plan until it ends, then choose a plan again |
| Cancel plan or Resume plan button missing | A cancel was scheduled by HI Hub or the system (disabled plan, currency or country price change, admin cancel), or the status is not Active or Past due | Read the callout; you keep access until the end date, then choose a plan again |
| No refund offered when I cancel | Outside 7 days of first payment, already used the refund once, or the organization had an earlier subscription | The plan ends at the period end with no refund |
| "We could not process the refund, so your plan is unchanged. Update your payment method and try again, or contact support." | Stripe refused the refund | Update the payment method and retry, or contact support |
| Coupon error "code not found / inactive / expired / usage cap reached" | The code is wrong, paused, past its expiry, or fully used | Check the code and dates; ask HI Hub for a valid code |
| "This code isn't available for your organization." | The coupon names specific organizations | Ask HI Hub whether a code exists for your organization |
| Coupon refused on an existing plan | First-payment-only coupon, a plan change is scheduled, or no live subscription | Use first-payment coupons at checkout; wait for the scheduled change |
| Coupon not valid for plan, term, country or currency | The coupon is limited to other plans, countries or a different currency | Use a coupon created for your plan and country |
| No Buy credits button or credit balance on Plan & billing | The credit UI is currently switched off in the web app | Nothing to do; AI features priced at 0 credits run free |
| An AI feature refuses with "insufficient credits" | Not enough credits for the action (needed vs available shown) | Wait for the next renewal grant, upgrade, or buy a pack if packs are shown |
| "No credit packs are on sale in your country yet." | No pack is priced for your country, or no AI action costs credits | Contact support |
| Invoice list empty ("No invoices yet.") | No paid invoice exists yet | Pay first; abandoned zero-total checkouts do not list |
| Candidate profiles appear masked | The organization is not on an Active paid plan | Pay or fix the card so the subscription is Active |
| Admin: "Enter a price above zero." / "Original price must be above the current price." | Price validation | Fix the values |
| Admin: price refused for currency mismatch | A country price must use that country's currency | Set the country's currency first |
| Admin: Pricing tab missing for a plan | The Free plan has no Pricing or Rollout tab | Edit paid plans only |
| Admin: "We couldn't check who this change affects. Nothing was saved." | The impact check failed | Retry Save |
