# Journeys

End-to-end paths through HI Hub, one per goal. Use one when the person's goal spans several steps ("I just signed up, how do I hire someone?"). Show the stages as a checklist, then guide one stage at a time. When you reach a stage, open its guide for the exact clicks.

Each stage lists: **where** (portal page), **guide** (file in `guides/`), **done when** (what the person sees once it worked), and **watch for** (where people get stuck).

## Contents
- Hirer: from sign-up to first hire
- Hirer: post a job fast with an AI tool
- Candidate: from sign-up to first offer
- Candidate: contract work and getting paid
- Vendor: represent candidates and place them
- Institution: bring students in and track placement
- Event host: run an event or challenge
- Cross-role: what happens after an offer is signed

---

## Hirer: from sign-up to first hire

1. **Create the account.** Where: `/signup`, choose the hirer path. Guide: `01-account-and-sign-in.md`. Done when: the 6-digit email code is accepted. Watch for: the code goes to email, so check spam.
2. **Hirer onboarding and agreement.** Where: `/signup/hirer-onboarding`, which has five steps: Verify organization, Company Info, Organization Contact & Social, Agreement, Approval. Guide: `02-onboarding-and-agreements.md`. Done when: "Company setup complete." shows and the person lands on **Approval pending**.
   - **Wait for approval.** HI Hub staff review the organization, typically within 3 business days, and email when it's done. Nothing else (plan, jobs) opens until then. A rejection shows the reason and has no resubmit button, so the person emails support@joinhihub.com.
3. **Company and profile.** Where: `/hirer/company`, `/hirer/profile`. Guide: `03-profiles-and-organizations.md`. Done when: the company page shows the logo and details candidates will see.
4. **Pick a plan.** Where: Settings → Plan & billing. Guide: `11-plans-billing-and-ai-credits.md`. Done when: the plan is active and Jobs is unlocked. Watch for: a module the plan does not include shows as locked.
5. **Write the job.** Three ways, all producing a draft:
   - job form (`/hirer/jobs`, then create: Job details → Hiring pipeline → Review & publish)
   - in-app AI assistant (`/hirer/jobs/new/assistant`)
   - the hirer's own AI tool through HI Hub MCP (see the next journey)

   Guide: `04-jobs-and-discovery.md`. Done when: the job is saved as a draft with its pipeline rounds.
6. **Set up tests and the AI interview** (optional). Where: the job's Hiring pipeline step. Guides: `06-assessments-and-proctoring.md`, `07-interviews.md`. Done when: each test round has questions and the AI interview has settings plus questions.
7. **Publish.** Where: **Publish job** on the job form's Review & publish step. Guide: `04-jobs-and-discovery.md`. Done when: the job shows as published and candidates can find it. Watch for: the publish checklist lists what's missing.
8. **Find and invite talent** (optional). Where: Candidates (`/hirer/candidates`), the job's Matches tab, invite to apply. Guide: `04-jobs-and-discovery.md`.
9. **Work the pipeline.** Where: job detail (`/hirer/jobs/:id`) → Pipeline. Guide: `05-applications-and-pipeline.md`. Done when: applicants move through the rounds. Watch for: vendor-represented applicants appear only after their vendor approves them.
10. **Interview.** Where: Interviews (`/hirer/interviews`). Guide: `07-interviews.md`. Done when: the scorecard is submitted.
11. **Send the offer.** Where: the pipeline, at the offer step. Guide: `08-offers-and-hires.md`. Done when: the offer is SENT. After it's signed, the application moves to PreBoarding. Move it to Hired.
12. **After the hire.** Where: My Hires, Tracking, and Timesheets (for contract jobs), then Invoices. Guides: `08-offers-and-hires.md`, `09-timesheets.md`, `10-invoices-and-earnings.md`.

## Hirer: post a job fast with an AI tool

1. **Check access.** An owner or admin turns on **Allow AI tool connections** (Settings → Connected apps → Organization). The plan must include Jobs. Guide: `../mcp-connect.md`.
2. **Connect the tool.** Copy the MCP URL from Settings → Connected apps, follow the steps for the person's tool, then sign in and click **Allow**. Guide: `../mcp-connect.md`.
3. **Ask for the job in plain words.** For example: "Create a job for a Junior Data Analyst in Chennai, 4 lakh a year, 1 year of experience, with an MCQ test and an AI interview." If HI Hub MCP tools are in this session, do it yourself under the operator rules in SKILL.md.
4. **Fill the gaps.** The tool runs the checklist and asks once for everything missing.
5. **Review and publish in HI Hub.** Open the draft in Jobs, check it, and publish from Review. The AI cannot publish.

## Candidate: from sign-up to first offer

1. **Create the account** on the web (`/signup`) or in the mobile app. Guide: `01-account-and-sign-in.md`.
2. **Onboarding.** Nine web steps (Resume, Skills, Coding, Education & Experience, Personality Test, Background, Social, Review, Agreement), or the app wizard, or voice-guided setup instead of a resume upload. Guide: `02-onboarding-and-agreements.md`. Done when: the profile is active and Home opens.
3. **Strengthen the profile.** Where: My profile. Guide: `03-profiles-and-organizations.md`. Done when: profile strength goes up and Open to Work is set. Watch for: hirers rank by HI Score and Fit score.
4. **Certify skills.** Where: Assessments (`/candidate/assessment`). Guide: `06-assessments-and-proctoring.md`. Done when: a verified skill shows on the profile. Watch for: technical tests are web-only and need the camera on and the entire screen shared.
5. **Find jobs.** Where: Jobs (`/candidate/jobs`) and recommendations on Home. Guide: `04-jobs-and-discovery.md`. Watch for: the eligibility verdict explains why a job is closed to you.
6. **Apply and track.** Where: Applications (`/candidate/applications`). Guide: `05-applications-and-pipeline.md`.
7. **Tests, AI interview and interviews from hirers.** Guides: `06-assessments-and-proctoring.md`, `07-interviews.md`. Watch for: the AI interview has a window of days, and the invite says when it closes.
8. **Offer.** Where: Offers (`/candidate/offers`). Compare, then sign or decline. Guide: `08-offers-and-hires.md`. Watch for: a represented candidate's offers are signed by their vendor.
9. **Keep learning** (any time). Courses and certificates: `12-learning-and-courses.md`. Community and events: `14-community.md`, `15-events.md`.

## Candidate: contract work and getting paid

1. **Log the week.** Where: Timesheets (`/candidate/timesheets`). Enter hours and notes per day, then submit. Guide: `09-timesheets.md`.
2. **Approval.** The vendor approves first if there is one, then the hirer. If changes are requested, edit and resubmit.
3. **Invoicing.** On the 7th of each month, HI Hub bills the hirer for approved weeks and raises the payee's invoice. Guide: `10-invoices-and-earnings.md`.
4. **Payment.** Money is paid outside HI Hub. An admin marks it settled. See Earnings (`/candidate/earnings`).

## Vendor: represent candidates and place them

1. **Account and vendor onboarding**, then **Approval pending** (typically 3 business days) before the portal opens. Guides: `01-account-and-sign-in.md`, `02-onboarding-and-agreements.md`.
2. **Organize the bench.** Campus, Departments and skill groups. Guide: `03-profiles-and-organizations.md`.
3. **Represent candidates.** Guides: `08-offers-and-hires.md` (representation), `03-profiles-and-organizations.md`.
4. **Find jobs and nudge** represented candidates toward them. Where: Jobs (`/vendor/jobs`). Guide: `04-jobs-and-discovery.md`.
5. **Approve applications** before the hirer sees them. Where: Applications. Guide: `05-applications-and-pipeline.md`.
6. **Sign offers** as the master signatory. Where: Offers. Guide: `08-offers-and-hires.md`.
7. **Run engagements.** My Employees, first approval of timesheets, then Invoices. Guides: `08-offers-and-hires.md`, `09-timesheets.md`, `10-invoices-and-earnings.md`.
8. **Track results.** Dashboard and Reports. Guide: `17-dashboards-and-admin.md`.

## Institution: bring students in and track placement

1. **Account and institution onboarding**, then **Approval pending** (typically 3 business days) before the portal opens. Guides: `01-account-and-sign-in.md`, `02-onboarding-and-agreements.md`.
2. **Set up Programs, Departments and Batches.** Guide: `13-institutions.md`.
3. **Invite students** by email, CSV or QR join link, then tag each to a program, department and batch. Guide: `13-institutions.md`.
4. **Give access to courses.** Guide: `12-learning-and-courses.md`.
5. **Track** on the Dashboard and in Reports. Guide: `13-institutions.md`.

## Event host: run an event or challenge

The host is a hirer, vendor or institution face. Guide: `15-events.md`.
1. Create the event at Hosting (`/events/hosting/new`), add a cover, and publish.
2. Share the invite link. Registrations come in.
3. Check people in on the day and post updates.
4. For a challenge: set up evaluation, collect submissions, review the AI-drafted scores, override any, and publish results to the leaderboard.
5. Read the feedback.

## Cross-role: what happens after an offer is signed

1. The application moves to **PreBoarding**. The hirer moves it to **Hired**.
2. A represented candidate is the vendor's employee while the engagement is active.
3. **Contract jobs:** weekly timesheets go from candidate to vendor (if any) to hirer. Approved weeks feed the monthly invoices on the 7th.
4. **Full-time or intern hires:** the placement fee terms were locked when the offer was first sent. Guide: `10-invoices-and-earnings.md`.
