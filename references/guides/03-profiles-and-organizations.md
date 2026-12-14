# Profiles and Organizations

This guide covers what HI Hub shows about a person and about an organization: the Candidate profile (and everything that feeds the HI Score), the shareable public resume, the personal profiles of Hirers, Vendors and Institution staff, company and campus pages, organization verification documents, Vendor skill groups (departments) and the second-identity ("face") switch. Candidates can do most of this on web and in the mobile app; every other role uses the web only.

## Contents

- Candidate: profile page, editing sections, AI resume upload, skills and tests, coding profiles, social links, HI Score and profile strength, Open to Work and hiring state, rate card, availability, public resume and sharing, mobile app differences, viewing other people
- Hirer: company page, personal profile
- Vendor: personal profile, Campus page, skill groups (departments), bench
- Institution: personal profile, Campus page
- Organization verification documents (Hirer, Vendor, Institution)
- Admin
- Viewing other people and companies (any signed-in role)
- Second identity (face) toggle
- Rules and limits
- Common problems

## Candidate

### Where things live

- Own profile: `/candidate/profile`. Tabs: **Overview**, **Skills**, **Coding profiles**, **Community**. The URL keeps the tab in `?tab=`; `?tab=assessment` opens Skills. `/candidate/resume` goes to the same page.
- Rate card, Open to Work / hiring state and availability are NOT on the profile page. They live in **Settings** (`/candidate/settings`): **Finance** tab (rate card), **Availability** tab (calendar), and the hiring-state card (Looking Status and employment status). Phone number changes only through Settings, Mobile number (verified flow).
- Resume link and sharing: buttons at the top of the profile page (see "Public resume").
- The mobile app has a Profile screen with section screens (see "Mobile app").

### Edit the top of the profile (name, headline, photo, cover)

1. Open `/candidate/profile`.
2. Name: click **Edit name** next to your name, type (up to 255 characters), press Save or Enter. "Name updated" appears and the sidebar name refreshes. Escape cancels. Save only appears for a changed, non-blank name.
3. Headline (professional title): use the inline edit next to the name. A headline cannot be cleared on web; clearing it shows an error.
4. Avatar: use **Change avatar** or **Upload avatar** and pick an image.
5. Cover: use **Change cover**; a crop window opens. Save uploads it; Remove deletes it. Errors read "Could not update the cover photo. Try again." or "Could not remove the cover photo. Try again."
6. The header also shows location, years of experience, email, phone and your social/coding links, the verified tick (when HI Hub has approved you) and the vendor representing you, if any.

Beside the headline the app and web show "title · band", for example "Python Developer · B3". The band comes from your total experience: under 2 years B1, 2 to under 4 B2, 4 to under 7 B3, 7 to under 10 B4, 10 and over B5. With no work history only the title shows.

### Overview tab sections

Each section shows its content, an empty state with an add action, and a pencil icon (appears on hover or keyboard focus) that swaps the card for its editor. Save each section after changing it.

- **Description (About)**: a text box. Click edit, then Update. The About text cannot be cleared on web (empty saves nothing).
- **Experience**: role, company, start and end dates, description (up to 5000 characters). Adding an entry with an end date before the start date is refused. Your "years of experience" is worked out automatically from these dates; you cannot type it.
- **Education**: institution (letters, numbers and `. & , ' / ( ) -` only), degree and field from the list, start and end year (1950 to 2040). The end year cannot be before the start year ("End year can't be before the start year."). "Currently studying" skips the check.
- **Projects**: name, description, technologies (up to 20), repository link (shown as "View repository", opens in a new tab).
- **Languages**: pick a language and a level (Native, Fluent, Advanced, Intermediate, Beginner). Adding one you already have is refused.
- **Candidate details**: location, work preference (onsite, remote, hybrid or flexible), years of experience (read only), salary expectation (minimum, maximum and period; period is hourly, monthly or annual; currency choices INR, USD or JPY). Empty fields read "Not provided". A salary range cannot be cleared on web once saved, and minimum must not be above maximum. A blank name shows "Enter your full name."
- **Work style**: shows after you complete the personality test, otherwise a "Take the Personality Test" banner appears.
- **Institution affiliation**: shown only if your college linked you (programme, department, batch year). Read only.
- A brand-new profile with nothing in it shows "Your profile is a blank canvas" with a **Start building** button.

If the page says **Profile unavailable**, click **Retry**.

### Upload or replace your resume (AI)

An AI reads your resume and fills your profile. It is free: no credits are charged.

1. On the profile page click **Resume** (web), or tap the upload-resume icon on the Profile screen (app). You also do this in onboarding.
2. Pick a PDF, DOC or DOCX, up to 10 MB. Scanned or image-only PDFs are refused (no text can be read).
3. Wait about 10 to 15 seconds. The window shows "Uploading resume...", "Analyzing your resume...", "Extracting skills & experience..." and cannot be closed while it works. The app shows a blocking dialog with a 120 second wait.
4. On success: "Resume re-parsed. Profile updated." The window closes; edit anything the AI got wrong.

What a successful upload does:
- REPLACES education, work experience, projects, coding profiles and skills you added yourself. Anything you typed by hand that is not on the resume is removed. The web window warns about this; the app does not. Do not re-upload just to fix one field.
- Keeps skills proven by a test or added by the platform, keeps languages, salary, phone and rate card untouched.
- Updates headline and About (when the resume has them), city/state/country, work preference, and merges social links.
- Replaces your avatar with your GitHub photo (if a GitHub handle is found) or a generated initials picture, even if you uploaded your own.
- Years of experience is recalculated from the work dates; a generic job title can be turned into "<technology> Developer".
- Only the first 50 skills are used, and only skills that match HI Hub's skill list are kept. Degrees and colleges that do not match the list are left blank. Non-English resumes often match fewer skills, degrees and colleges.
- Two uploads of the same file can read slightly differently.

Checks that stop an upload (nothing changes):
- Name check: the name on the resume must roughly match your account name. Message: "This resume is in the name of {resume name}, but your account name is {account name}. Upload your own resume." Fix your account name (click Edit name) or upload your own resume.
- Not a resume, or it has no work experience and no education: "The uploaded file doesn't appear to be a resume." A resume with only skills is refused.
- Wrong type: "The file's contents don't match its type." or an unsupported type error. Over 10 MB: "File must be under 10 MB."
- Password-protected or damaged file: "Failed to extract text from resume: ..."
- AI problems: "AI resume parsing returned malformed data. Please try again." / "...returned an invalid structure." (try again), or "Skill and education matching is unavailable. Your profile was not changed." (try later).
- More than 5 uploads in a minute is refused (wait a minute).

The resume file itself is kept and shown to hirers and organizations that are allowed to see your resume. No profile page offers a way to delete the resume; only onboarding does.

### Skills tab and verified skills

1. Open the **Skills** tab. A **Certifications** card at the top lists your HI Hub course certificates with a **View certificate** button (the card is hidden if you have none; a load problem shows "Your certificates could not be loaded." with Try again).
2. The Skills panel shows your certification level mix, a table of verified skills and "Not tested" chips. Click a tested skill to see its results; click an untested one to start the test. With no skills it says "No skills added." with an edit action.
3. To add or remove skills, use the edit action to open the skills manager. Add from the catalog or type a name (up to 255 characters). You can hold at most 50 skills; the 51st is refused. A duplicate is refused.
4. A skill proven by a test shows a tick, level, score and "Verified by test", and its remove control is disabled (app tooltip: "Verified by a test - cannot be removed"). The level only comes from taking the test; self-added skills have no level. Taking the tests themselves is in the assessments guide (`06-assessments-and-proctoring.md`).
5. A skill is certified only when your best score reaches that skill's bar. A later attempt never lowers an existing score. You get at most 3 attempts per skill.

### Coding profiles tab

Supported platforms: GitHub, GitLab, CodeChef, Codeforces, LeetCode, HackerRank.

1. Open **Coding profiles**. With none linked you see "Connect profiles"; click it to open the manage drawer.
2. Type your handle or paste your profile link for a platform. Click **Verify** (every platform except HackerRank) to check it first: "Found on <platform>" or "No <platform> account named @<handle>." Verify never blocks saving.
3. Save. If the platform has no such account you get "No <platform> account found". HackerRank saves without checking or stats.
4. To change a linked handle, click the pencil on its card. Save stays disabled until Verify finds the account (HackerRank exempt).
5. **Sync profiles** refreshes stats from the platforms. It is disabled when nothing is linked. A platform synced within the last hour shows "Skipped - synced recently". A background job also refreshes stale profiles hourly. A profile that fails three syncs in a row is suspended (rate limits and timeouts from the platform are reported but not counted).
6. Each platform gets a 0 to 100 score; the average of your linked platforms is the coding part of your Talent Hub score.

### Social links

- Web: LinkedIn, GitHub (via coding profile), X, Facebook, Instagram show in the header. On web social links are saved from onboarding and the app Social links screen; the profile header just displays them.
- App: Profile, then **Social links** (`/profile/social-links`). Four rows: "LinkedIn profile URL", "Facebook profile URL", "Instagram handle", "X handle". Errors: "Enter a valid LinkedIn URL.", "Enter a valid URL.", "Enter an Instagram handle or an instagram.com link.", "Enter an X handle or an x.com link." A bare handle is stored as the full profile address. Remove asks for confirmation. Social links count toward your HI Score.

### HI Score (Talent Hub score) and profile strength

- Profile strength is out of 100: name 10, headline 10, city 10, at least one skill 15, at least one education 15, at least one work experience 10, at least one coding profile 10, resume uploaded 10, at least one skill certification 10. Languages do not count.
- Talent Hub score (HI Score) = 60% skill certifications + 25% coding profiles + 15% profile completion. Certification evidence fades slowly over time (18-month half-life, never below 80% of its value), and up to 3 certified skills earn breadth credit.
- The score on every screen is one stored value. It updates when you save your profile and in a nightly refresh (about 03:30), not every time you open a page, so a change can take until the next save or night to show.
- App: Profile, then tap the strength card (`/profile/strength`). A half-circle gauge shows the score out of 100 and a stage (Finish your profile, Prove your skills, Your profile is complete). "Your best next step" has a **Go** button for the highest-value open step. "How your score adds up" lists Onboarding, Skill tests, Courses and Bonus; tap a row to see tips and open steps. Pull down to refresh.
- On web the HI Score is shown on Home; the profile page does not show it.
- Hirers see your score as readiness; Vendors see a status pill "HI Score N%" next to your availability on your profile.

### Open to Work and hiring state

Where: Settings, hiring-state card (web); tap the availability chip on the Profile screen (app).

1. **Looking Status**: Actively looking (shown as the Open to Work ring and pill) or Not looking.
2. **Employment status**: Currently hired, Immediate joinee, or On notice.
3. Changes save automatically ("Hiring state saved.") and never block applying. If nothing is set, you read as Actively looking and Immediate joinee.
4. Not looking hides the Open to Work ring and pill but the employment pill still shows. It does NOT hide your profile from hirers.
5. While a vendor represents you this is blocked: "Your vendor manages your hiring state" / "Vendor manages your state - you cannot edit while represented." Ask the vendor.

### Rate card

Settings, **Finance** tab, "Rate card". Choose Amount, Currency (INR, USD, JPY) and Period (Hourly, Monthly, Annual), then **Save rate card** ("Rate card updated."). The note says this is the rate shown to hirers on your profile.
- Blank amount: "Enter your rate amount."; 0 or less: "Enter an amount above 0."; over 1,000,000,000: "Enter an amount up to 1,000,000,000."
- Hirers on an unlocked plan and organizations associated with you see it. The public resume does not show it.
- While represented: "Your vendor manages your rate card. Contact them for changes."
- There is no rate card in the app profile edit screen; phone and rate card are in app Settings.

### Availability calendar (web only)

Settings, **Availability** tab. Mark days Available, Holiday or On-leave; Sundays default to Holiday. Past dates are read-only ("Past dates are read-only"); the footer counts each type. Leave and holiday days feed your timesheets. Stays yours even while represented. No calendar in the app.

### Public resume and sharing

1. On `/candidate/profile` find the **Public / Private** toggle. New profiles start Private. Click the info button "Who can see your profile" for the rules.
2. Set Public: "Profile is now public. Signed-in visitors with the link see your full profile." Private: your link opens for nobody.
3. Click **Share your profile** (disabled with "Make your profile public to share it" while private). Options: Email, WhatsApp, LinkedIn, Facebook, **Copy link** ("Profile link copied"). The link is `/resume/<your code>`.
4. **Download PDF** builds a PDF in your browser from what is on screen (it is not the file you uploaded). "Resume downloaded" or "Failed to generate resume PDF".

What visitors see:
- Not signed in: your name and photo only, with a blurred layout and "Sign in to view the full profile / Only the name and photo are public." and a Sign in button. No other data is sent.
- Signed in: Candidates see public fields (no email, phone, salary, rate card or resume file). Hirers, Vendors and Institutions see more; a signed-in Hirer also sees phone.
- Hidden or wrong link: "Resume not found - This link is invalid or the candidate has disabled their public profile." The message does not say which.
- Your link never changes and cannot be regenerated. Turning Private breaks it at once; turning Public again restores the same link. Anyone who was given the link and signs in can see your skills and history while it is Public.
- Profile views produce no notification; there is no page listing who viewed you.

### Who sees what on your profile

- Other Candidates: name, photo, headline, location, About, skills, education, work experience, projects, languages, coding profiles, social links, hiring-state pills. No email, phone, salary, rate card or resume file.
- Hirer with an unlocked paid plan: everything including email, phone, resume file, salary expectation, work preference and rate card.
- Hirer on a locked plan: name, photo, headline, location, About and status only; "Email locked" and locked sections.
- Vendor or Institution associated with you (active representation or enrolment): everything except phone. Not associated: public fields only.
- Admin: everything.
- A profile whose stage is Onboarding shows "Profile is not ready" on the web.

### Mobile app differences

- Profile (`/profile`): cover, avatar, name, headline, "Add headline" prompt, strength card, About with Read more, Work style (shown in Hindi, Kannada, Tamil or Telugu if the app language matches), rows for Experience, Education, Skills, Languages, Coding profiles, Social links, Projects, Certificates, and an Earnings card. No pull-to-refresh.
- **Edit profile** (`/profile/edit`): photo, name and headline (both required), description, location, work preference, current CTC (INR, optional), expected CTC (INR), notice period (0 days Immediate joinee, 14 days, 30 days, 3 months, 6 months). Values over 1,00,00,00,000 show "Enter a whole rupee amount between 0 and 1,00,00,00,000." Save shows "Profile updated". No salary-range field.
- Sharing: **Share profile** in the app bar. If private a dialog "Your profile is private - Make it public to share?" offers Cancel or Make public. An eye icon on the Profile screen toggles Public or Private.
- Experience, Education, Skills, Languages, Coding profiles, Projects each have a list with Add, edit and delete (delete asks to confirm). Experience description is capped at 500 characters and the location field there is not saved.
- Resume links `/resume/...` open inside the app, signed in or not. No PDF download there.
- The app cannot open another person's profile except from Community (`/people/<id>`, `/companies/<slug>`), read only.
- No availability calendar and no salary-expectation field in the app.

## Hirer

### Company page (`/hirer/company`)

Open it from the sidebar company link. Any Hirer on any plan, free included, can open it. Any member of the organization can edit.

Tabs: **Overview**, **Open roles**, **Team**, **Community** (kept in `?tab=`).

1. Header: cover (or pattern), logo or initials, name, tagline, verified badge, website, contact links, social links.
2. Logo: click the upload control; PNG or JPEG up to 2 MB. Errors: "Only JPG or PNG files are supported." and "Logo upload failed. Check your connection and try again." SVG logos are refused.
3. Cover: **Change cover** opens the crop window; save or remove.
4. Overview numbers: Jobs posted, Total hires, Avg time-to-hire (shows a dash until a hire), Open roles.
5. About card: tagline (up to 160 characters), "About / description", culture. Blank fields send nothing.
6. Organization details card: company name (required: "Company name is required"), industry, company size (1-10, 11-50, 51-200, 201-500, 501-1000, 1000+), headquarters, street address, website, contact email (no disposable addresses) and phone. Changing the country or state clears the city. Clearing address, contact email or phone empties them and hides the row.
7. Social links (LinkedIn, X, GitHub) edit in a drawer; blank removes the link.
8. Open roles lists only published jobs (location, type, applicants, 25 per page); empty state offers to create a job. Team shows the Hirer team and hired candidates. Community shows organization posts.
9. Name lock: once HI Hub reads a legal name from your verification document, the company name field is read only ("This name comes from your verification document and cannot be changed." / "From your {document}. To change the name, go back and upload a different document."). A tax ID read from a document also cannot be changed. Contact HI Hub to change either. India tax IDs must be a valid 15-character GSTIN.
10. During onboarding, saving company details without an uploaded document gives "Upload an organization document before you save company details."
11. Verification documents are not shown here; see "Organization verification documents".

### Personal profile (`/hirer/profile`)

Tabs **Overview** and **Community**. Cards: Identity (name required, phone in international format), About (headline and bio), Location (city, state, country), Social (LinkedIn, X, Facebook, Instagram). Avatar and cover upload at the top (JPEG, PNG or WebP; avatar up to 5 MB, cover up to 8 MB). Saving never changes your email, role or organization. "Profile unavailable" appears if it cannot load.

## Vendor

### Personal profile (`/vendor/profile`)

Same cards as the Hirer profile plus an Experience card (years of experience, shown as "<n> years") and "No social links added." when empty. All text on this page is English only.

### Campus page (`/vendor/campus`)

Your agency page. Header shows cover, logo, name, location, website, contact links and counters: Employees, Partners, Placements, Team members. Tabs: **Overview**, **Employees**, **Partners**, **Community**.
- Overview edits About and details (name, industry, size, location, address, website, contact). Blank name: "Company name is required". Clearing a field and pressing Update saves it empty. Name is read only once a legal name was read from your document ("This name comes from your verification document and cannot be changed."; same for tax ID).
- Logo: JPG or PNG up to 2 MB ("Only JPG or PNG files are supported." / "File is too large. Maximum size is 2 MB."). Cover: crop window. No social-links editor on this page.
- Employees: your bench of represented candidates (25 per page); "No represented candidates" when empty; a candidate with no title shows no title line. Stage pills: Placed and Interview ready (success), Onboarding (warning).
- Partners: placed candidates grouped by hiring company, sorted by candidate count; "No partners". Only the first 100 placed candidates are counted.
- Community: your organization's posts; "No organization posts yet". Posts are created from the Community page, not here.
- Load failure: "The organisation profile could not be loaded." (no retry button; refresh the page).

### Skill groups (departments)

- List: `/vendor/departments`, called **Departments**. Table columns: Department, Candidates, Placed, average fit/HI Score, top engager, placement rate; search box, sortable columns, 25 per page. Search and sort only act on the page loaded.
- **Add new department** opens a side panel with one name field (up to 255 characters). Enter submits. A duplicate name shows "A department named ... already exists".
- Rename: open a row (the department drawer) and click the pencil. Saving the same name just closes. Success: `Department "<name>" updated`.
- Delete: trash icon, confirm "Delete <name>? This cannot be undone." No warning if candidates are assigned; they keep a pointer to the deleted group.
- Detail page `/vendor/departments/:id`, called **skill group**: KPIs Candidates, Placed, Average fit (%), Placement rate (%); a table of candidates with a View action. Empty: "No candidates assigned". Error: "This skill group could not be loaded."
- **Add candidate** (in the drawer) opens "Add candidates to {department}": search, tick represented candidates (those already in the group are hidden), click **Add N to department**. Success "Added N candidates to {department}"; partial "Added X of N. Couldn't add: {names}". Adding moves a candidate out of their current department.
- Each candidate belongs to one department at a time.

## Institution

### Personal profile (`/institutions/profile`)

Same cards as the Vendor profile (identity, About, location, experience, social links, avatar, cover, Community tab).

### Campus page (`/institutions/campus`)

Tabs: **Overview**, **Students**, **Team**, **Community**.
- Overview: About and details (name, short name, organization type, website, contact email and phone, established year, city, state, country, address) and social links. A name or AICTE id already registered by another organization shows a form error that the institution is already registered. The AICTE institution is chosen at onboarding, not here. Logo JPG or PNG up to 2 MB.
- Students: affiliated candidates with search, programme, department and batch filters, sort and 25, 50 or 100 per page. If department and batch options fail to load an error with a retry shows.
- Team: read-only list of active members. Invites are managed in Settings.
- Community: the institution's posts.
- Programmes, departments and batches are managed on their own pages (see the institution academics guide (`13-institutions.md`)).
- Institution names are not locked by documents.

## Organization verification documents

Applies to Hirer, Vendor and Institution organizations. Only the owner or an admin member can upload, remove or open a document; any active member can see status.

### Upload (onboarding step "Verify your organization")

1. Choose **Country of registration**: India, Japan or USA. This sets the options in the **Document** dropdown.
2. Pick the Document type, then drop the file ("Drop your {document} here, or click to browse"; on a phone "Tap to choose your {document}"). PDF, JPG or PNG, max 5 MB. One document is enough.
3. The step says "Reading your document. This takes about 10 seconds." and Continue stays blocked. The AI reads the legal name, trade name, PAN, tax ID, registration number, incorporation date and address. It is free (no credits).
4. Result card: detected type, status (Read, Partly read, Not read), fields found and any warnings (warnings never block you). The preview "Details from your documents" appears on the right.
5. Success toast: "{document} uploaded. We filled in your company details." (or "...Enter your company details on the next step." if nothing was read).
6. Company Info is prefilled from the document into fields you have not touched; a prefilled field shows "From your {document}".
7. **Remove** (only before company details are submitted) clears the document and the fields it filled; the dropdowns unlock ("One document is enough. Remove it to upload a different document or change the country.").
8. A line states: "We use your document only to verify your organization. We never share it, and we delete it once you are approved."

### Messages you may see

- "This is a different document" with **Upload it as {document}**: the file reads as another type than you picked. Click it to resend as the detected type.
- Personal IDs (Aadhaar, passport, licence), resumes, invoices and photos are refused and not stored.
- "Upload a PDF, JPG or PNG." wrong type.
- "We could not read any details from this document." (not stored; try a clearer file or photo).
- Password-protected PDF is refused; a very large page or slow PDF asks for a photo instead.
- Wrong country for the document type: error naming both.
- "Pick the document type": when AI reading is down you can resend the file with a type you choose; the file is stored unread and the form opens empty.
- "The <label> read from this document failed the format check, so it was left out."
- "PAN number not found in the uploaded document. Please upload a valid PAN card."
- "Your organization already has a verification document. Remove it to upload a different one."
- "Your organization reached the daily limit for document uploads. Try again tomorrow." (30 readings per organization per day; uploading the same file again does not use one).
- Uploading after company details were saved is locked.
- At most 5 uploads a minute per person.

### After upload

- Settings, **Verification** tab (any active member): Approval status (Pending review, Approved, Not approved with "Reason: {reason}") and Organization identity tiles with the source document and date. No document list, no upload and no View file here. If load fails: "Verification details did not load" with Try again.
- HI Hub staff compare what you entered with what the document says and approve or reject. When approved, document files are deleted; the details read from them are kept.
- Rejection keeps the files so you can see the reason and fix.

## Admin

- Admins see every field of any candidate profile and company page. Open any profile or company with the admin option (`?admin=1`) for admin actions (approve, reject with reason, suspend, face toggles); these are covered in the platform admin guide (`17-dashboards-and-admin.md`).
- In the Review documents drawer admins see verification status, a "Compare details" table (Field, Entered, From document: Matches, Differs, Not on document), the document cards with View file, and warnings. After approval it reads "Document files were deleted when this organization was approved. The details read from them are kept."; with nothing uploaded it shows "No documents".
- Admin can see candidate flags, banned status and latest assessment, which others cannot.

## Viewing other people and companies (any signed-in role)

Anonymous visitors to these pages are sent to sign in first.

- Candidate profile: `/profile/:id` (Candidates use `/candidate/profile/:id`). Read only; Hirers see **Request to apply**; Vendors see the invite button and the HI Score pill.
- Hirer, Vendor, Institution people: `/profile/:id?role=hirer` (or `vendor`, `institution`). Shows headline, About, an Organization card linking to the company page, and social links. Contact details are hidden on public profiles.
- Company page: `/company/:companyName` (Candidates: `/candidate/company/:companyName`). Header with cover, logo, name, tagline, verified badge, website and social links. Tabs **Overview** (active and closed jobs, total hires, total applicants, About, culture, location, details) and **Team** ("Hirer team (N)" for everyone; "Hired candidates (N)" for signed-in viewers, with "Active" or "Past employee" status; a candidate hired into two roles shows one row per role). A vendor-represented hire is tagged "Represented by {vendor}" and has no email shown. Unknown company: "company not found".
- Course certificates of a candidate are visible to the candidate, admins, associated Vendors and Institutions, and any Hirer with an organization (locked plans see none); anyone signed in can see them for a candidate who is on a company's Team list.

## Second identity (face) toggle

An account can have a Hirer and a Vendor identity on the same organization. Owners and admins of a Hirer or Vendor organization enable or disable the second identity in **Settings**. The first (primary) identity can never be disabled; enabling one already on, or disabling one already off, is refused. Switching between identities is covered in the account and access guide (`01-account-and-sign-in.md`).

## Rules and limits

- Candidate: skills max 50; languages unique; projects up to 20 technologies; description fields 5000 characters; name 255; city 100; headline 255.
- Candidate resume upload: PDF, DOC, DOCX, max 10 MB, 5 per minute, no scanned/image-only files, name must match the account.
- Candidate avatar and cover: JPEG, PNG or WebP; avatar up to 5 MB, cover up to 8 MB. Organization logo: JPG or PNG up to 2 MB.
- Rate card maximum 1,000,000,000 (major units); salary expectation and current/expected CTC whole numbers; notice period up to 180 days.
- Experience years and band are calculated from work history.
- Profile strength total 100; HI Score = 60% skill certifications, 25% coding, 15% profile completion.
- Max 3 attempts per skill test; best score is kept.
- Coding profile sync: not more than once an hour per platform; 3 failures in a row suspends it.
- Public resume link is permanent; Private breaks it, Public restores it. Default is Private.
- Hirer company: tagline 160 characters; contact email must be real, not disposable.
- Organization document: one per organization, PDF/JPG/PNG up to 5 MB, 30 readings per day, removable only before company details are submitted, deleted after approval.
- Legal name and tax ID read from a document cannot be edited by Hirers and Vendors; ask HI Hub.
- Vendor departments: unique name per organization; one department per candidate.
- While a vendor represents a candidate, hiring state and rate card are vendor-managed; availability stays with the candidate.
- Vendor Partners tab counts the first 100 placed candidates; vendor and department search act on the loaded page only.
- Anyone in the organization with the right portal can currently edit company and campus details, not only owners and admins.
- A visitor who is not signed in sees only name and photo on a public resume.

## Common problems

| Symptom | Why | What to do |
|---|---|---|
| "This resume is in the name of {resume name}, but your account name is {account name}. Upload your own resume." | The resume name does not match your account name | Use your own resume, or click Edit name and fix your account name, then retry |
| "The uploaded file doesn't appear to be a resume." | Scanned or image-only file, very short text, no work or education, or not a CV | Upload a text-based PDF, DOC or DOCX that lists work experience or education |
| Things I typed by hand disappeared after uploading a resume | A new upload replaces education, work, projects, coding profiles and self-added skills | Edit the profile after the upload; avoid re-uploading for one small fix |
| My profile photo changed after uploading a resume | The upload sets the photo from GitHub or a generated initials picture | Upload your photo again |
| "AI resume parsing returned malformed data. Please try again." | The AI reply was unusable | Try again; if it repeats, wait and retry later |
| "Skill and education matching is unavailable. Your profile was not changed." | Skill list service is down | Try again later; nothing was changed |
| Resume upload refused after several tries | Limit of 5 uploads per minute | Wait a minute |
| Share button is greyed out: "Make your profile public to share it" | The profile is Private | Switch the toggle to Public |
| Recruiter says my link says "Resume not found" | Profile is Private or the link is wrong | Turn the toggle to Public and resend the same link |
| A visitor only sees my name and photo | They are not signed in | They must sign in; signed-in viewers see more |
| Cannot remove a skill | It was verified by a test | Verified skills stay; only self-added skills can be removed |
| Skill has no level | Only tests set levels | Take the skill test |
| "No <platform> account found" when linking | The handle is wrong or the platform could not be reached | Check the handle, use Verify, retry |
| "Skipped - synced recently" | Synced within the last hour | Try after an hour |
| Cannot change Open to Work or rate card | A vendor represents you | Ask the vendor to change it, or ask to be released |
| HI Score did not move after a change | Score is a stored value refreshed on save and nightly | Save the profile again or check next day |
| Cannot clear headline, About or salary range on web | Web will not save an empty value there | Replace with new text instead |
| "End year can't be before the start year." | Education years are in the wrong order | Fix the years, or tick Currently studying |
| Cannot edit the company name or tax ID | They were read from your verification document and are locked | Contact HI Hub support to change them |
| "Upload an organization document before you save company details." | Onboarding needs a document before saving company details | Upload one on the Verify your organization step |
| "This is a different document" | The picked type differs from what the file looks like | Click "Upload it as {document}" or pick the right type |
| "Your organization already has a verification document." | Only one document is allowed | Remove it (before submitting company details) and upload the other |
| "Your organization reached the daily limit for document uploads. Try again tomorrow." | 30 readings used today | Try tomorrow |
| "Only JPG or PNG files are supported." / file too large | Logo must be JPG or PNG, up to 2 MB | Convert or shrink the image; SVG is not accepted |
| "A department named ... already exists" | Department names must be unique | Choose another name |
| Vendor department list search seems to miss items | Search and sort only act on the page loaded | Move to the right page or clear the search |
| "Email locked" on a candidate profile (Hirer) | The Hirer's plan does not reveal contact details | Upgrade or activate the plan |
| "Profile is not ready" | The candidate is still onboarding | Check back later |
| "Profile unavailable" | The profile could not load, or the id/role does not match | Click Retry; check the link |
| "company not found" | Unknown company address | Check the link or search again |
| The Verification tab shows "No details read from your documents yet." | Nothing could be read from the document | Contact HI Hub support |
