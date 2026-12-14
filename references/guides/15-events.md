# Events

Events are gatherings (hiring drives, webinars, workshops, hackathons, meetups, quizzes and more) that a hirer, vendor or institution organization hosts on HI Hub. Anyone signed in except Admin can discover events, register for one seat, get a ticket and leave feedback. Hosts create and publish events, manage guests, check people in, send updates, and can run a challenge where guests upload files that are scored and ranked on a leaderboard.

## Contents

- Who can do what
- Attendees: find an event
- Attendees: register, ticket, cancel
- Attendees: feedback, host pages, My events
- Attendees: challenge entries (Submit, Leaderboard, My result)
- Candidate mobile app
- Hosts: Hosting home and creating an event
- Hosts: Manage event (Overview, Guests, Updates, Evaluation, Feedback)
- Hosts: Registrations across events
- Notifications
- AI scoring of challenge entries
- Rules and limits
- Common problems

## Who can do what

- Candidates, hirers, vendors and institution members can all attend events as themselves. One person takes one seat.
- Hirer, vendor and institution accounts can also host. The "Hosting" tools appear when the active face is one of those three. A host cannot register for its own organization's events; it sees "Hosting" and Manage event instead.
- Admin can look at events but cannot register, follow, cancel, or manage them ("Admin accounts can view events but cannot register.").
- Hosting is web only. The mobile app is candidate only and covers discovering, registering, ticket, challenge entries and feedback.
- There is no approval step or plan needed to create events, except AI scoring of challenge entries (see "AI scoring").
- Old addresses `/candidate/events`, `/hirer/events`, `/vendor/events`, `/institutions/events` all go to `/events`. A host face that opens `/events` is sent to `/events/hosting`.

## Attendees: find an event

### Discover on the web (`/events`, `/events/discover`)

1. Open **Events** in the sidebar. Signed-out visitors are sent to sign-in first and come back afterwards.
2. Tabs at the top: **Discover** and **My events** (a host face sees **Create event**, **Registrations** and **Discover** instead).
3. Use the search box (placeholder "Search title, host or topic"). It waits a moment after you stop typing.
4. Use the filters: **Filter by format** (In person, Online, Hybrid, several can be picked), **Filter by host type** (several can be picked), **Filter by date** (Any date, Today, This week, This month), or the **Browse by category** tiles: Careers and hiring, Learning, Community, Games and sports.
5. With no filter and no search, cards are grouped: first "For your institution's students" (if any), then by category. With any filter or search, cards show as one grid.
6. Click **Clear filters** if you see "No events fit these filters". If nothing is published at all you see "No events yet".
7. Click a card to open the event page. Cards can show your own state: Registered, Event cancelled, Attended, Missed, You cancelled.

Good to know:
- Filters live in the address, so a shared link keeps them.
- "Today" ends at midnight in your browser's time zone.
- Candidates, hirers etc. load more with **Show more events**. A host face gets numbered pages (25, 50 or 100 a page) with a range like "1-20 of 48".
- Events hosted by your own organization are not listed. Live events (already started, not ended) are listed.
- Events marked "Our students only" appear only to candidates enrolled at that institution (enrollment status registered, studying, graduated or alumni).
- Unlisted (link only) events never appear in Discover; you need the invite link.

### Invite links (`/events/i/<code>`)

1. Open the invite link you were sent. If signed out, sign in first; new members finish onboarding and then land on the event.
2. You are taken to the event page. If the code is wrong you see "Invite link not found" with a **Discover events** button; other problems show "This invite did not open" with **Retry**.
3. The invite code is permanent: it never expires, has no use limit and keeps working after the event ends or is cancelled. It does not bypass eligibility. A "students only" event still checks enrollment.

### The event page (`/events/:eventId`)

- Tabs: **Details**, **Submit**, **Leaderboard**, **My result**. `?tab=` picks one. Submit, Leaderboard and My result show an empty state until the host sets up challenge scoring.
- Details shows the hero (cover, title, format, "Invite only" or "<host> students only" tags), About, Agenda, Speakers, "Roles hiring through this event", and "Updates from the host" that apply to your registration.
- Times show in IST for everyone; if the event's own time zone is different a second line "Host time" shows it. The venue address shows only to a going guest or the host; others see the city.
- The online join link is shown to a going guest from 15 minutes before the start (before that: "The join link opens 15 minutes before the start").
- **Copy event link** / **Copy invite link** appear in the side panel.
- A non-numeric id or an unpublished, hidden or students-only event shows "Event not found". If it fails to load you see "This event did not load" with **Retry**.

## Attendees: register, ticket, cancel

### Register

1. Open the event page. The card reads **Register** with "Your seat is confirmed as soon as you register." and, if set, "Registration closes <date>".
2. Click **Register**. If the host added questions, a drawer "Complete your registration" opens first (the host sees your name, email and answers). Required questions must be answered; link answers must start with https://; single-choice answers must be one of the options; a required checkbox must be yes; answers are max 1000 characters.
3. On success: "You're registered. Your ticket is ready."
4. If something blocks you, the card shows the reason and **Find other events**.

Seat rules:
- A free seat gives you an instant ticket. Web-created events have instant tickets, no waitlist and no questions.
- If the event is full and the host enabled a waitlist, you join the waitlist and are promoted in order when seats free up or capacity is raised. Otherwise "This event is full - Every seat is taken."
- Registration closes when the event starts. There is no late registration for a live event.
- You cannot register again if the host removed or declined you ("You cannot register - The host removed you from this event.").
- Registration is limited to 10 attempts a minute.

Blocked reasons you may see: "Your organisation is hosting this event", "Not published yet", "Event cancelled" (with the host's reason), "Students only", "Registration closed" (event started, or deadline passed), "This event has ended", "This event is full", "You cannot register", "Admins cannot register".

### After registering

Card states: **You're in** with **Join the session** (online link, once available), **View ticket** (in-person and hybrid), **Add to calendar**, and **Cancel registration** (only while the event is upcoming).

### Ticket

1. Click **View ticket**, or open `/events/:eventId/ticket` (it redirects to the event page with the ticket drawer open).
2. The drawer "Your ticket" shows the event, date and time (IST), place, a 10-character ticket code, your name, role and organization, and "Show this code at the door. The host types it in to check you in."
3. There is no QR code on web or app. The host checks you in by typing the code or choosing you in the guest list.
4. Online events have no ticket: "No ticket for this event". A cancelled registration or cancelled event also shows no ticket. A ticket stays available after the event ends.
5. If you cancel and register again, you keep the same ticket code but go to the back of the queue.

### Cancel registration

1. On the event page click **Cancel registration** (only while upcoming; once the event is live or ended it is locked).
2. In the drawer "Cancel your registration?" confirm. **Keep my spot** closes it. Your seat goes to the next person (a waitlisted guest is promoted and told) and your ticket stops working. You can register again while registration is still open.

## Attendees: feedback, host pages, My events

### Feedback

1. After the event, if you attended, the card says "Thanks for coming" with **Leave feedback**. For in-person events attended means checked in; for online and hybrid events every going guest counts.
2. Pick 1 to 5 stars (required: "Choose a rating from 1 to 5 stars.") and optionally write a comment (up to 1000 characters). Click **Send feedback**. Only the host sees it.
3. Feedback opens one hour after the event ends (you get a request) and closes 14 days after the end. It can be sent once. After sending, the card says "Feedback sent". If closed you see "Feedback is closed: it opens to guests who attended, once, for 14 days after the event."

### Host pages and Follow (`/events/hosts/:orgId`)

1. Click the host's name on an event ("Hosted by") to open the host page: name, host type, Upcoming events and Past events (up to 20 each).
2. Click **Follow** (it changes to **Following**) to follow the host. Toasts say "You follow <name>" or "You unfollowed <name>". You cannot follow your own organization. Members of that organization see "Your organisation" and **Create event** instead.
3. "Host not found" means the organization has no public events on HI Hub.
4. The mobile app shows host pages but has no Follow button.

### My events (`/events/mine`)

- Tabs: **Upcoming**, **Past**, **Cancelled**. Pending and waitlisted registrations show under Upcoming. Cancelled shows registrations you cancelled and events the host cancelled.
- Each tab has its own empty message and a **Discover events** button. If it fails: "Your events did not load" with **Retry**.
- A host face has no My events tab (the page still opens by address).

## Attendees: challenge entries (Submit, Leaderboard, My result)

Some events run a challenge: guests upload images, PDFs or videos, they are scored against the host's criteria, and the host publishes a ranked leaderboard. If the host chose "Enter ranks yourself" there are no uploads at all.

### Submit an entry (Submit tab)

1. Open the event page, **Submit** tab. You see the window ("Submission window opens ...", "Closes ... " with a countdown, or "Closed"), instructions, accepted files with limits, "Up to N files per entry", and the criteria with their weight shares.
2. You must be a confirmed (going) guest. At in-person events you must also be checked in first ("Check in at the venue to submit your entry." and "Show your ticket to the host at the venue").
3. Drop files or click **Choose files**. Each file uploads immediately with a progress bar and shows **Uploaded**.
4. Optionally add a **Note for the host (optional)**, up to 1000 characters.
5. Click **Submit entry**. A toast says "Entry submitted". You see a receipt: "Submitted <time> - Version N", your files and note.

File rules:
- Images: JPEG, PNG or WebP, up to 10 MB. PDFs: up to 20 MB. Videos: MP4, WebM or MOV, up to 200 MB and 5 minutes.
- The host picks which kinds are accepted and how many files (1 to 5) make an entry. The drop zone shows "File limit reached" when full; remove a file to add another. Extra files are skipped with "N files not added. This event takes up to M files."
- Messages you may see for a file: "This file type is not supported.", "The host does not accept this file type for this event.", "This file is larger than the limit for its type.", "Videos can be at most 5 minutes long.", "This file could not be read. Check it opens on your device and try again."
- The type is checked from the file content, not its name.

Timing: upload only while the window is open. After closing, a submit or replace is still accepted for 2 more minutes only if every chosen file was uploaded before the close. Do not wait for the grace window.

Other blocks you may see: "Submissions are not open yet." (with a countdown), "Submissions are closed.", "Only confirmed guests can submit an entry.", "This event was cancelled, so submissions are closed.", "The host ranks guests directly, so there is nothing to submit."

### Replace or withdraw

- **Replace entry** (while open) opens the form with your current files; **Keep current entry** cancels. A replacement is a new version and clears earlier scores.
- **Withdraw entry** asks "Withdraw your entry?" ("Your entry is no longer scored or ranked. You can submit again until submissions close."). **Keep entry** cancels.
- A disqualified entry shows the host's reason (or "The host did not give a reason.") and cannot be replaced or resubmitted.
- If you leave the event (or the host removes you) your entry stays but you are never ranked.

### Leaderboard and My result

- **Leaderboard**: "Results are not published yet" until the host publishes. After that it shows rank, guest, organisation and score, your row marked **You**, and "Your rank N of M". "No entries are ranked" if nobody is.
- **My result** shows a four-step rail: Submitted, Evaluating, Scored, Published. After publish it shows your rank "N of M", total score, scores per criterion out of 10 with reasons, a summary and your files. Scores and ranks are never visible before the host publishes.
- States: "You have not submitted an entry" with **Go to Submit**; "You withdrew your entry"; a disqualified entry shows the reason.
- Your entry may say "Your entry is being scored" even when it is waiting for the host to review it. Nothing tells you a person must act; the host decides when to publish.
- With manual ranks, My result shows pending until publish, then "You are not ranked" or a rank card ("Your rank", "N of M", "Top 3" for ranks 1 to 3, **See the leaderboard**) plus a Score tile.
- Published results do not change until the host publishes again.
- Scoring is done by AI against the host's criteria, and the host can override. The Submit tab says only "Entries are scored against the criteria."

## Candidate mobile app

The app is candidate only. It covers:
- **Events** screen with **Discover** and **My events** segments (My events has Upcoming, Past, Cancelled). Search, a **Filters** button (with active count) that opens a sheet, category sections showing 3 events each with **See all**, pull-to-refresh.
- Host page (no Follow), invite screen ("Opening invite", "invite not found" with **Find other events**), event detail with **Share**, one-tap register, cancel registration sheet, feedback sheet, ticket screen (code, no QR, **Add to calendar** opens the phone calendar), and the challenge screens (submit, result, leaderboard).
- Challenge card appears on any event with scoring enabled. Before results, the card shows "after results" and a lock on My result and Leaderboard.
- Times show in the phone's own time zone.
- Differences from the web: the Format filter takes one value; there is no Follow; **Share** shares the plain event address without the invite code, so a link-only (unlisted) event shared from the app will not open for the recipient; the app has no questions form, so an event with required questions cannot be joined from the app (join on the web); manual-rank results are not fully supported in the app.
- Event and invite links opened from outside the app go to the web on older Android versions; on Android 12 and later and on iPhone they can open the app when signed in. Signed-out users are sent to the sign-in screen and are not returned to the event afterwards.
- No offline copy: tickets need a connection to load.

## Hosts: Hosting home and creating an event

You need an active face of hirer, vendor or institution. Open **Events** in the sidebar (you land on `/events/hosting`).

### Hosting home (`/events/hosting`)

- Hero **Create event**, **View host page**, and **Quick create** templates plus **All templates**.
- **Your events** tabs: **All**, **Upcoming**, **Drafts**, **Past**, **Cancelled**. Numbered pages of 25, 50 or 100, with a total range.
- Cards show seats filled, going and checked-in counts. Draft cards offer **Continue editing**, **Publish** and **Delete draft** (asks to confirm; the draft is removed for the whole team). Published cards offer **Manage**, **Copy event link**. Running events show **Check in** and **Cancel event** (cancel is greyed with "A guest has checked in" once anyone is checked in).
- If publish is blocked you see "Finish N fields before publishing. Open the editor to fix them."

### Create an event

1. Click **Create event** (`/events/hosting/new`). The picker "What are you hosting?" offers templates (Hiring drive, Campus drive, Webinar, Workshop, Meetup, Hackathon, Info session, Game night, Sports, Quiz, Other) or **Start from blank** (in-person, 100 seats).
2. Fill the form. Sections: Basics (**Event name**, **One-line summary**, **Event type**, **Description**), When (**Starts**, **Ends**, **Time zone**, **Registration closes (optional)**), Where (**Event format** In person, Online or Hybrid; **Venue name**, **City**, **Address (shown to confirmed guests)**, **Event link (shown to confirmed guests)**), Registration (**Seats** with an **Unlimited seats** toggle), Agenda, Speakers and topics, and **What winners get (optional)** for game night, sports and quiz.
3. **Cover**: choose one of 8 themes (Emerald, Sakura, Night, Sunset, Ocean, Graphite, Citrus, Plum) or **Upload image** (JPG, PNG or WebP, under 5 MB; "Use an image under 5 MB." or "Use a JPG, PNG or WebP image."). **Use theme instead** removes an upload.
4. A readiness checklist beside the form shows what is left and jumps to the first missing field.
5. Click **Save draft** (needs only a name: "Add an event name to save the draft."). Drafts are private to your team. You return to Drafts.
6. Click **Publish event** when ready. "Fix N fields before you publish." appears if rules fail. You are taken to Manage event: "Event published. People can find and register for it now."

Publish rules:
- Summary required; start in the future; end after start (no maximum length).
- In-person and hybrid need **Venue name** and **City**; the venue name must not just repeat the city ("Venue name must name the place in the city, not the city itself.").
- Online and hybrid need an event link starting with https://.
- Registration deadline must be before the start.
- Seats: whole number 1 to 100,000, or unlimited. Cannot go below the number already going.
- Agenda times must fall inside the event's daily window in the event time zone (events of 24 hours or longer accept any time). Speakers are optional.
- The time zone defaults to your browser's if it is one of Asia/Kolkata, Asia/Tokyo, America/Los_Angeles, America/Chicago, America/New_York, Europe/London or UTC; otherwise Asia/Kolkata. Date pickers grey out past days.
- The web form creates events with instant tickets (no approval), no waitlist, no registration questions, and public visibility. Link-only and students-only visibility and linked jobs are not offered in the form.
- Leaving a changed form asks "Discard changes?" (**Keep editing** or **Discard changes**).

### Edit an event

1. Open **Manage event** then **More event actions** then **Edit event** (or **Continue editing** on a draft). A published event saves with **Save changes** and returns to Manage event.
2. When guests are going you see "N guests going. Changing the time, place, format or link notifies every active guest when you save." Editing the title, description, time, place, link, agenda, speakers, seats, deadline or prize notifies guests; cover and topics do not.
3. Changing the time resets the day-before and hour-before reminders so they fire again for the new time. A published event cannot be moved to a start in the past.
4. Ended or cancelled events open read-only ("Ended and cancelled events cannot be edited. Create a new event from Hosting to run it again.", **Back to event**).
5. Once any guest is checked in, editing and cancelling are locked ("A guest has checked in"). Undo every check-in to unlock.

### Cancel or delete

- **Cancel event** (More menu or Hosting card): enter a **Reason guests will see** (required, up to 500 characters). Every registered guest is emailed the reason, scheduled updates stop, and you cannot undo. Cancelling a draft notifies nobody. Cancel is refused on ended or already-cancelled events and after a check-in.
- **Delete draft** works only on drafts.
- A cancelled event closes challenge submissions and results are never published.

### Share the event

- **Copy invite link** (More menu or the side panel) copies the permanent invite link; **Copy event link** copies the plain link. The invite link cannot be rotated or expire.

## Hosts: Manage event (`/events/hosting/:eventId`)

Header shows cover, title, phase (Draft, Upcoming, Live now, Ended, Cancelled), start, format and visibility. **Check in** appears for upcoming or live in-person and hybrid events once check-in opens (2 hours before the start). **More event actions**: **Edit event**, **View event page**, **Copy invite link**, **Cancel event**. Tabs (kept in `?tab=`): **Overview**, **Guests**, **Updates**, **Evaluation**, **Feedback**. Counts refresh on their own.

### Overview

- Tiles: **Registered**, **Checked in** (or **Event status** for online), seats left of capacity ("No seat limit" if unlimited), guests by type, who is going, **Invite link**.
- **View attendees** and **Export attendees**.
- A cancelled event shows "This event was cancelled" with the reason.
- After the event ends a follow-up card appears by face: hirer "Invite attendees to apply", vendor "Add attendees to your talent pool", institution "Record attendance for your students", and for game night, sports and quiz "Send results to players".

### Guests

1. Open **Guests**. Filter by status (Any status, Registered, Cancelled), guest type, or search name, email or organisation. Pages of 25, 50 or 100. Counts for going, waitlist, declined, cancelled and checked in are shown.
2. A guest shows as Checked in, Registered (going, pending, waitlist) or Cancelled (declined, cancelled).
3. Select guests and click **Remove**, then confirm "Remove N guests?" ("Their tickets stop working and their seats open up."). Removed guests cannot register again, are not notified, and a waitlisted guest takes the seat. Up to 200 guests per action. Guests that already changed are skipped ("N guests skipped because their status already changed").
4. **Export CSV** downloads every registration (name, email, type, organisation, status, registered, checked in, one column per question). Cells starting with = + - @ are made safe.
5. Approve, decline and waitlist actions exist behind the scenes but the page offers only Remove.
6. Empty states: "No guests yet" and "No guests fit these filters". Removing is blocked on ended or cancelled events.

### Check in guests

1. Click **Check in** (opens 2 hours before the start, in-person and hybrid only). The drawer shows "N of M checked in".
2. Type the guest's ticket code and submit, or search by name, email or ticket code and press **Check in** on the row. **Undo** reverses it (not allowed after the event ends or is cancelled).
3. Outcomes: "<name> is checked in"; "<name> is already checked in" (shows when); refusals: "Ticket not found", "Guest is not confirmed", "Check-in is not open yet", "This event has ended", "This event was cancelled". An empty code says "Enter a ticket code". Online events show "Online events have no check-in".
4. There is no QR scanner. Codes are not case sensitive. A hybrid guest counts as attended without check-in.

### Updates

1. Open **Updates**, write a **Subject** (up to 120 characters) and **Message** (up to 2000), choose the audience, then **Send now** or **Schedule** (**Send at (event time zone)**, must be in the future and before the event ends).
2. Click **Send update** or **Schedule update**. Guests get it on the web, by push and by email, and see it on the event page. Sending needs at least one recipient.
3. History "Sent and scheduled" lists updates. **Cancel scheduled update** stops one that has not gone out ("That update already went out." if too late).
4. After the event ends or is cancelled: "Updates are closed".

### Evaluation (challenge setup)

1. Open **Evaluation**. Step "How results are decided": **Score entries** (guests upload files, scored against criteria) or **Enter ranks yourself** (manual ranks, no uploads). This choice is fixed once entries arrive or results are published, and must be set before the event ends.
2. For **Score entries**, switch on **Score entries for this event** (cannot be switched off once entries arrive). Set:
   - **Submissions open** and **Submissions close** (event time zone; open cannot be in the past; close after open).
   - **Allowed file types** (Images, PDFs, Videos) and **Files per entry** (1 to 5).
   - **Instructions for guests** (up to 2000 characters, shown to guests and given to the AI as guidance).
   - **Scoring criteria**: 2 to 6, each with a name (up to 60 characters), a "What a strong entry shows" description (up to 240), and a weight 1 to 100. Each is scored 0 to 10; weights set the share of the total.
3. Click **Save** ("Evaluation setup saved"). Defaults when unset: scoring off, opens at event start, closes at event end, all file types, 3 files.
4. Once entries exist the form shows **Locked**: criteria, file types and file count freeze, only instructions and a later closing time can change. After results are published the closing time is also locked, instructions stay editable. Ended or cancelled events make the setup read-only (you can still review and publish on an ended event).

### Review entries (score entries method)

1. The submissions table has filters **All**, **Needs review**, **Scored**, **Disqualified**, **Withdrawn**, a search by name or email, and shows Guest, Files, Flags, Final score, Status. Use **Needs review** first. The table refreshes itself while entries are being scored.
2. Click **Review entry** on a row. The drawer shows the entry, note, the final score, the **AI score** with reasons per criterion, flags, and any AI error.
3. Flags you may see: Off topic, Inappropriate, Unsure score, Unreadable file, Tries to instruct the AI, Same file as another entry, Left the event. A flag other than the last two, or a failed AI run, means "Needs review": the entry has no final score until you score it or disqualify it.
4. **Host override**: score each criterion 0 to 10 (one decimal) and add a required **Note** ("Add a note that explains the override."). **Save override**. **Clear override** returns to the AI score. Your score replaces the AI score for ranking.
5. **Re-run AI** asks the AI to score again ("AI is scoring this entry again"). It can give a slightly different score. Only for submitted entries.
6. **Disqualify** (reason required, the guest sees it and is told) and **Reinstate**.
7. The final score is your override if you set one, otherwise the AI total. A score is out of 100 from the weighted criteria.
8. On a cancelled event entries are read-only.

### Manual ranks method

1. With **Enter ranks yourself**, Evaluation shows a **Ranks** table: guests who are going (and checked in for in-person events), with **Score (0 to 100)** and **Rank** fields and a Save per row ("Score and rank saved for <name>").
2. Give ranks one by one from 1 with no gaps ("Rank N comes next. Ranks go 1, 2, 3 with no gaps."). Only the highest rank can be cleared ("Clear rank N first."). A ranked guest needs a score, and a better rank needs a strictly higher score than the next rank ("Rank N scored S. Give a lower score." / "Give a higher score."). Score 0 to 100 with at most one decimal. A rank can't be used twice ("Rank N already belongs to <name>").
3. Messages: "No guests to rank yet", "Guests did not load" with **Retry**.

### Publish results

1. The **Results** bar shows how many entries are ranked and how many still need a score, and when you can publish.
2. Click **Publish results**. It is disabled until 2 minutes after submissions close ("Submissions are still open or within the upload grace period. Publish results two minutes after they close."). Manual ranks have no closing-time wait.
3. If any ranked entry has no final score: "N entries still need a score. Score them or disqualify them, then publish again."
4. The confirmation says "N entries will be ranked. Ties share a rank." Every ranked guest and every disqualified guest is notified. Ranking sorts by total, then earlier submission; equal totals share a rank.
5. Important: an unflagged AI score is published as the final score even if you have not overridden it, and the AI's reasons and summary are shown to guests. Read the AI reasons first. A host override shows your note as the reason.
6. Manual publish needs at least one ranked guest ("Give at least one guest a rank, then publish.") and no gaps ("Rank N is missing.").
7. **Publish again** (after changes) notifies only guests whose rank or score changed, plus anyone no longer ranked. Disqualifying or removing a guest after publishing does not change the published leaderboard until you publish again.
8. On a cancelled event: "This event was cancelled, so results are never published."

### Feedback tab

- Shows the average rating, a distribution, comments (up to 100, newest first), and sources. "No feedback yet" before guests respond: guests who checked in (or confirmed guests at online events) get a request one hour after the end and can respond for 14 days.

## Hosts: Registrations across events (`/events/hosting/registrations`)

1. Click **Registrations** in the Events tabs. The table shows guest, event, status, registered time and checked-in time, newest first. Pages of 25, 50 or 100.
2. Filters: **Filter by event** (lists only the first page of upcoming and past events), status, guest type, name or email search. **Clear filters** resets.
3. Click a row to open that event's Guests tab filtered by the guest's email.
4. Empty: "No registrations yet" with **Create event**, or "No registrations fit these filters".

## Notifications

Events send notices (email, push, in-app) for: registration confirmed (guest and host members), promoted from waitlist, declined, event details changed, event cancelled (with the reason), host updates, day-before and hour-before reminders, a feedback request, challenge results published, entry disqualified, and "submissions closed" to the host. Emails show an event card (When, Where, Hosted by) and one button (View event, Open guest list, or Discover events). Preferences are in the notifications settings.

## AI scoring of challenge entries

- **What it does**: when a guest submits (or the host presses **Re-run AI**) an AI model reads the files and note and proposes a 0 to 10 score and a reason per criterion, a summary and flags. The host decides the final score.
- **What users see**: guests see "Your entry is being scored" and, only after publish, the scores, reasons and summary. Hosts see AI status in the review drawer: Waiting for AI, AI is scoring, AI scored, AI retrying, Needs review, AI locked.
- **Retries**: a failed run retries after 30 seconds and 2 minutes, then goes to Needs review with the error shown to the host.
- **Cost and access**: AI scoring is a paid hirer plan feature. It works only when the event's host face is hirer and the organization has a live paid subscription (active, or past due within the grace period). No per-entry credits are charged.
- **When locked** (free hirer plan, or any vendor or institution host): the setup header shows "AI scoring locked". Hirers see "AI scoring needs a paid plan" with **Go to billing**; vendors and institutions see "AI scoring is locked" and are told to contact HI Hub. Entries show an **AI locked** pill ("This entry has no AI score because AI scoring is locked. Score it yourself below."), **Re-run AI** is hidden, and the form reads **Save score** / **Clear score**; your score is the final score. Entries locked earlier are not scored automatically when the hirer later subscribes; press **Re-run AI** on each.
- **Privacy**: the guest's files and note and the event title and summary go to the AI provider; file names, emails and user ids do not. Guests are not told separately that an AI reads their files.
- Flags such as "Tries to instruct the AI" depend on the AI noticing, so read entries marked unflagged but suspicious.

## Rules and limits

- One seat per person; registration closes when the event starts; the deadline must be on or before the start.
- Registration, cancel limited to 10 a minute; follow 30 a minute.
- Cancelling a registration is allowed only before the event starts.
- Capacity: 1 to 100,000, or unlimited; cannot be lowered below guests going.
- Ticket code: 10 characters, same for the life of the registration, not case sensitive. Online events have no ticket.
- Check-in opens 2 hours before the start and closes when the event ends; in-person and hybrid only.
- Edit and cancel are locked after the first check-in (undo all check-ins to unlock). Ended or cancelled events cannot be edited.
- Only drafts can be deleted. Cancel needs a reason of 1 to 500 characters.
- Cover image: JPG, PNG or WebP under 5 MB, or one of 8 themes.
- Join link shows to going guests from 15 minutes before the start.
- Feedback: once, for attended guests, from the end until 14 days later; rating 1 to 5, comment up to 1000.
- Updates: subject up to 120, message up to 2000, scheduled time in the future and before the event ends.
- Bulk guest actions: up to 200 at a time.
- Entries: images 10 MB, PDFs 20 MB, videos 200 MB and 5 minutes; 1 to 5 files; note up to 1000 characters; 2-minute grace after the close only for files uploaded before it.
- Evaluation: 2 to 6 criteria, weight 1 to 100, instructions up to 2000; once entries exist only instructions and a later closing time change.
- Override: every criterion 0 to 10 (one decimal) and a note up to 500 characters.
- Manual ranks: 1, 2, 3 with no gaps; scores 0 to 100; better rank means strictly higher score.
- Results are private until published; publish needs 2 minutes after close.
- The invite code is permanent.
- Admin accounts are read only.

## Common problems

| Symptom | Why | What to do |
|---|---|---|
| "Event not found" | Event is a draft, unpublished, students-only for another institution, or the link is wrong | Check the link, use the invite link from the host, or browse **Discover** |
| "Registration closed" | The event has started or the deadline passed | Look for other events; ask the host if they can help |
| "This event is full" | All seats taken and no waitlist | Check back later, a cancellation may free a seat |
| "Students only" | The event is limited to students of the host institution | Needs an enrolled student account at that institution |
| "You cannot register" | The host removed you | Contact the host |
| "Your organisation is hosting this event" | Hosts do not register for their own events | Use **Manage event** from Hosting |
| "Admins cannot register" | Admin accounts are read only | Use a normal account |
| "No ticket for this event" | Online event, not registered, or cancelled | Online events need no ticket; use **Join the session** |
| Cannot cancel registration | The event has started or ended | Contact the host |
| Join link not visible | It appears 15 minutes before the start for going guests | Check back closer to the time |
| Feedback is closed | Feedback only opens after the end, for attended guests, for 14 days, once | Not possible after the window |
| Cannot submit an entry | Not going, not checked in (in-person), window not open or closed, or manual ranks | Check the block message on the Submit tab; show your ticket at the venue |
| "File limit reached" | The event allows only N files per entry | Remove a file first |
| File refused (type, size, length) | Over the limit or not allowed | Use the allowed type and size; videos up to 5 minutes |
| Event shows required questions but the app cannot join | The app has no questions form | Register on the web |
| Link-only event shared from the app does not open | The app share leaves out the invite code | Copy the invite link from the web instead |
| Cannot publish: "Fix N fields before you publish." | Missing summary, future start, venue/city, https link, or deadline rule | Use the readiness checklist beside the form |
| "Venue name must name the place in the city, not the city itself." | Venue name equals city | Enter a real venue name |
| Edit and Cancel are greyed with "A guest has checked in" | Someone was checked in | Undo every check-in to unlock |
| "Ended and cancelled events cannot be edited." | Event is over | Create a new event from Hosting |
| Check-in "not open yet" | Opens 2 hours before the start | Try again later |
| "Ticket not found" at check-in | Code is not on this event | Re-check the code with the guest |
| Cannot edit evaluation criteria | Entries already arrived (Locked) | Only instructions and a later closing time can change |
| Cannot change "How results are decided" | Entries exist, results published, or event ended | It must be set earlier; it cannot change now |
| Publish results disabled | Submissions still open or within 2 minutes after close, or event cancelled | Wait, or accept that cancelled events never publish |
| "N entries still need a score" | Flagged or failed entries have no final score | Open **Needs review**, score or disqualify each, then publish |
| "AI scoring needs a paid plan" / "AI scoring is locked" | Free plan hirer, or vendor/institution host | Hirers: **Go to billing**. Others: contact HI Hub. Meanwhile score entries yourself |
| "Rank N comes next" / "Rank N is missing." | Manual ranks must be 1, 2, 3 with no gaps | Fill ranks in order; clear the top rank first to change |
| Disqualified guest still on the leaderboard | Published results do not change automatically | Publish again |
| Guest sees "Your entry is being scored" for a long time | The entry may be waiting for the host to review it | Host: filter **Needs review** and act on each |
