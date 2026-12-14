# HI Hub overview

A one-page map of HI Hub: what each portal is for, where things live, and how the main flows connect. Use it to orient someone. For exact steps, open the matching guide in `guides/` (see the topic map in SKILL.md). For multi-step goals, use `journeys.md`. Routes are paths in the HI Hub web app. Point people to the menu names first and give the path as backup.

## Contents
- Roles and portals
- Shared by everyone
- Candidate
- Hirer
- Vendor
- Institution
- Admin
- How the pieces connect (the hiring lifecycle)
- Terms people ask about

## Roles and portals

| Role | Who | Web portal | Mobile app |
|---|---|---|---|
| Candidate | An engineer or student looking for work | `/candidate/*` | Yes, the app is for candidates only |
| Hirer | A company hiring in Japan or the USA | `/hirer/*` | No |
| Vendor | A recruitment agency that represents candidates | `/vendor/*` | No |
| Institution | A college or university with students on HI Hub | `/institutions/*` | No |
| Admin | HI Hub staff | `/admin/*` | No |

One account can have more than one organization identity, called a **face** (for example hirer and vendor). The account switches faces in the app shell. If a hirer-only option is missing, check which face is active.

Sign-in methods: email and password, Google, Apple, LinkedIn and Microsoft on the web. The app supports email and password, Google, Apple on iOS, and Microsoft. Sign-up asks for a 6-digit code sent by email. Forgotten password: `/forgot-password`.

## Shared by everyone

- **Community** (`/community`): one feed for every role, with five channels. You can post text, projects, jobs, questions, achievements and polls, then comment, react, save, repost, vote, report and block. Saved posts are at `/community/saved`. Posts go live immediately, and moderation reviews them afterwards.
- **Events** (`/events`): browse and register, see your ticket under My events (`/events/mine`), and leave feedback afterwards. Hirers, vendors and institutions can also **host** events from `/events/hosting`. Hosting covers creating, publishing, registrations, check-in, updates, and challenge entries that the AI scores and ranks on a leaderboard.
- **Notifications:** a bell plus a full page per portal. Choose what you receive in **Settings → Notifications**.
- **Courses:** learning content. Candidates take courses. Other roles manage who in their organization can open restricted courses.
- **Settings:** each portal has its own Settings page (account, notifications and more).

## Candidate

**Getting started**
1. Sign up on the web (`/signup`) or in the app.
2. Complete onboarding at `/signup/onboarding`. It has nine steps: Resume, Skills, Coding, Education & Experience, Personality Test, Background, Social, Review, Agreement. Instead of uploading a resume, a candidate can use **voice-guided setup**: a spoken conversation that builds the profile and a resume PDF.
3. The **Personality Test** is five spoken questions with an AI interviewer and takes about five minutes. It produces a work-style profile. It can be retaken later from the profile.

**Day to day**

| Want to | Go to |
|---|---|
| See what needs action, KPIs and your HI Score | Home `/candidate/home` |
| Edit the profile (skills, experience, projects, salary expectation, availability, Open to Work) | My profile `/candidate/profile` |
| Find jobs, filter, save, accept recommendations from hirers and vendors | Jobs `/candidate/jobs` |
| Track applications, filter by stage, withdraw before an offer | Applications `/candidate/applications` |
| Certify a skill | Assessments `/candidate/assessment` |
| See and answer interview invites | Interviews `/candidate/interviews` |
| Read, compare, sign or decline offers | Offers `/candidate/offers` |
| Log weekly hours on a contract job | Timesheets `/candidate/timesheets` |
| See earnings and statements | Earnings `/candidate/earnings` |
| Learn and earn certificates | Courses `/candidate/courses` |
| Manage vendor representation | Settings → Representation |

**Skill assessments.** There are three kinds:
- **Technical** (adaptive "Galton" board): each right answer leads to a harder question and each wrong one to an easier question. It runs on the web only, with the camera on and the entire screen shared.
- **MCQ:** a set of questions drawn from a pool. Web and app.
- **Voice test.**

Proctoring signals lower the Trust Score. Passing writes a verified skill certification to the profile. A candidate who disagrees with a proctoring penalty can appeal at `/candidate/assessment/appeal`.

**Interviews come in three kinds:**
- **Human interview:** video or in person. Accept it or ask to reschedule.
- **AI Interview stage:** a spoken interview with an AI interviewer, taken alone within the window the hirer set, at `/candidate/ai-interview/:jobId`.
- **AI job interview:** scheduled like a normal interview. Agree to the notice, then answer planned questions by recorded voice or by typing.

**Represented candidates.** When a vendor represents a candidate, the vendor approves applications before the hirer sees them, signs offers, and approves timesheets first. Offers, earnings and invoices are then handled by the vendor.

## Hirer

**Getting started**
1. Sign up, complete hirer onboarding (`/signup/hirer-onboarding`) and accept the Terms and Conditions (`/agreement`).
2. Fill in the company profile (`/hirer/company`) and your own profile (`/hirer/profile`).
3. Pick a plan in **Settings → Plan & billing**. The plan decides which modules open (Jobs and others) and the organization's AI-credit allowance (the credit screens are hidden in the web app today, and the AI actions that charge credits are set to 0, so they are free). Payment runs through Stripe, and coupons can be applied.

**Posting a job.** There are three ways, and all of them produce a draft that you publish:
- **Job form** (`/hirer/jobs`, then create): three steps, **Job details → Hiring pipeline → Review & publish**. It autosaves as a draft. You can paste a job description to extract the fields, and duplicate an existing job.
- **In-app AI job assistant** (`/hirer/jobs/new/assistant`): a chat that builds the job.
- **Your own AI tool through HI Hub MCP:** see `mcp-connect.md`. The assistant's start screen links to it ("Prefer your own AI tool?").

A job moves through `DRAFT → PUBLISHED → CLOSED → ARCHIVED`. Only a person publishes, from the job form.

**Hiring pipeline.** The rounds between Applied and Offer can be Shortlist, Assessment (up to 5 tests), AI Interview (one, a voice interview) and human Interview (Technical, HR or Cultural, up to 5). A screening gate after Applied can filter on test score, HI Score and years of experience, with optional auto-shortlist and auto-reject. You can start from a built-in or team **pipeline template**.

**Running a job**

| Want to | Go to |
|---|---|
| See hiring KPIs | Dashboard `/hirer/dashboard`, Trends `/hirer/trends` |
| List, edit, duplicate jobs | Jobs `/hirer/jobs` |
| Move applicants through rounds (list or board view), reject, add notes, compare | Job detail → Pipeline tab `/hirer/jobs/:id` |
| See matched candidates, leaderboard, AI interview results | Job detail tabs: Matches, Leaderboard, AI Interview |
| Read a candidate's test or AI interview answers | From the pipeline → attempt responses |
| Search the talent pool, tag candidates, filter by chat | Candidates `/hirer/candidates` |
| Schedule interviews (Video call or In person) and submit scorecards | Interviews `/hirer/interviews` |
| Send an offer (a Statement of Work with dates and rate) | From the pipeline, at the offer step |
| See people you hired and track them | My Hires `/hirer/my-hires`, Tracking `/hirer/tracking` |
| Approve or send back weekly timesheets | Timesheets `/hirer/timesheets` |
| See monthly invoices | Invoices `/hirer/invoices` |
| Give your people access to restricted courses | Course access `/hirer/course-access` |
| Connect an AI tool, create personal tokens, manage AI access | Settings → Connected apps |

Panelists can score an interview in the app or through a feedback link. The hirer submits the final scorecard, which completes the interview.

## Vendor

A vendor represents candidates and places them with hirers.

| Want to | Go to |
|---|---|
| See your numbers | Dashboard `/vendor/dashboard`, Reports `/vendor/reports` |
| Find published jobs and nudge represented candidates toward them | Jobs `/vendor/jobs` |
| Approve a represented candidate's application before the hirer sees it | Applications `/vendor/applications` |
| Sign offers as the master signatory | Offers `/vendor/offers` |
| See candidates currently placed (your employees while engaged) | My Employees `/vendor/my-employees` |
| Approve timesheets first, before the hirer does | Review timesheets `/vendor/review-timesheets` |
| See invoices for your share | Invoices `/vendor/invoices` |
| Organize your bench by campus and skill groups | Campus `/vendor/campus`, Departments `/vendor/departments` |

## Institution

An institution tracks its students. A student is a candidate enrolled with the institution.

1. Set up **Programs, Departments and Batches**.
2. Bring students in by email invite, bulk CSV upload, or a QR join link (`/join/:token`).
3. Tag each student to a program, department and batch.
4. Track placement and assessment outcomes on the **Dashboard** (`/institutions/dashboard`) and in **Reports** (`/institutions/reports`).

Other pages: Students `/institutions/candidates`, Invites `/institutions/invites`, Courses `/institutions/courses`.

## Admin

HI Hub staff only. The admin console covers dashboards, candidates and organizations (moderation and suspension), catalogs, invites, agreements, the assessment question bank and builder, the courses builder, billing plans, coupons, AI credits and AI costs, finance and invoices (marking settlements), the community moderation queue, announcements, the activity log and feature flags, including switching HI Hub MCP off for everyone. Admins cannot connect an AI tool through HI Hub MCP.

## How the pieces connect (the hiring lifecycle)

1. A **hirer publishes a job**.
2. **Candidates find it** through search, recommendations and share links. **Vendors** nudge the candidates they represent.
3. **The candidate applies.** If a vendor represents them, the vendor approves first.
4. **The hirer moves the application** through the pipeline: screening gate, tests, AI interview, human interviews.
5. **The hirer sends an offer** (a Statement of Work). The candidate signs it, or the vendor's signatory signs for a represented candidate. The application moves to PreBoarding. Moving it to Hired makes the person a hire.
6. **For contract jobs, the candidate logs weekly timesheets.** The vendor approves first if there is one, then the hirer.
7. **On the 7th of each month**, HI Hub bills the hirer for approved timesheets and raises matching invoices for each payee (the vendor, or the candidate directly). Money moves off the platform. An admin marks invoices as settled.

## Terms people ask about

- **HI Score:** a candidate's overall talent score, shown on their Home page and used in screening.
- **Fit score:** how well a candidate matches a job, used to rank jobs for candidates and candidates for jobs.
- **Galton test:** an adaptive test that gets harder after a right answer and easier after a wrong one.
- **Trust Score:** proctoring confidence on a test attempt.
- **Face:** one organization identity of an account. Switch faces in the shell.
- **Corridor:** India → Japan or India → USA placement.
- **AI credits:** a hirer organization's allowance for credit-charged AI features (the candidate-filter chat and the job assistant). Hidden in the web app today and set to 0 credits, so free for now. HI Hub MCP never uses them.
