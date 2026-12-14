# Public Site and Help

The public site is everything anyone can open without signing in: the landing page (`/`), the blog, the legal pages, the product docs and the "Page not found" page. Candidates also have a Help page inside the portal. All of it is web only; the mobile app has no landing page, docs or Help screen. Signed-in users of every role see the same public pages as visitors.

## Contents

- Visitors: landing page, language, contact form, blog, legal pages, docs, not-found page
- Candidate: Help page
- All roles: moving between the public site and the portal
- Admin and staff notes
- Rules and limits
- Common problems

## Visitors

Nothing on these pages needs an account. If you are signed in, the top button reads **Dashboard** (or **Continue setup** if onboarding is unfinished) and takes you to your own home; otherwise it reads **Sign in**.

### Landing page (`/`)

The landing page is a single long page. The top menu links, in order, to What is HI Hub, the India-to-Japan-and-US story, How engineers are proven, How hiring works, Corridors, FAQ, Contact, and finally Community (`/community`). On small screens the links fold into a menu button; the menu covers the screen and closes when you click a link.

Sections, top to bottom:
1. Hero: headline, a primary button (**Find Jobs**) to `/signup`, and a second button that scrolls to How hiring works.
2. What is HI Hub: a short animation of the route from profile to payout and four audience cards (hirers, candidates, institutions, vendors). Each card goes to `/signup` with that role chosen.
3. Partners: a scrolling strip of partner logos. It lists organizations that are verified, fully onboarded Hirers or Institutions (Vendors are not shown). New partners can take up to about 10 minutes to appear. The strip pauses when you hover. If no partners load, the whole strip is simply missing.
4. The story: a world map with India as the hub drawing routes to Japan and the United States.
5. How engineers are proven: personality test, skill assessment, job assessment and AI interview.
6. How hiring works: one tab per login (hirers, candidates, institutions, vendors), four numbered steps each, and a feature list with a sign-up button that carries that role to `/signup`.
7. Corridors, Community (links to `/community`, with example posts labelled as examples), Trust.
8. FAQ: tabs by audience (hirers, candidates, institutions, vendors).
9. Contact form and the final call to action (it sends you to `/signup` as a hirer).
10. Footer: Community, Docs, Blog, Privacy, Terms, Cookies, and sign-up links. The footer has a small game on the landing page only. The footer has no GDPR link; open `/gdpr` directly.

Opening an address like `/#faq` scrolls to that section. The hero's "50000+ vetted engineers" is fixed text in every language.

### Choose a language

1. Use the language picker in the top menu on the landing page. Languages: English, 日本語, हिन्दी, ಕನ್ನಡ, தமிழ், తెలుగు, বাংলা.
2. The page changes at once with no reload, and the choice is remembered in your browser and carried to the other public pages and to sign-in.
3. If you never choose, the browser language is used; if it is not supported, English is used. Any text with no translation shows in English.
4. The picker is hidden on blog pages. Blog posts follow the language you chose earlier.
5. Docs guides follow the same language; blog posts only translate into Japanese, Kannada, Tamil, Hindi and Telugu (not Bengali).

### Send a contact request

Use this for hiring or partnership questions. It is a message to the HI Hub team, not a chat, and nothing is sent back on screen except a success note.

1. Scroll to the contact section (or use **Contact** in the top menu, `/#contact`).
2. Fill Name (required, up to 80 characters), Email (valid, not a throwaway/disposable address, up to 120), Mobile (optional; 7 to 20 characters of digits, spaces, `-`, `(`, `)` and a leading `+`) and Message (10 to 1000 characters).
3. Submit. While sending, the fields are locked. On success the four fields clear and a success message shows.
4. Any problem (bad input rejected by the server, too many requests, network issue) shows one general error and keeps what you typed; try again.
5. There is a mail card with an address you can write to instead.

Good to know: the message goes to the team's internal channel and is not saved anywhere else, so there is no inbox, ticket or reply screen. If the team's notification is down, the page still says success but the message is lost. For anything urgent, use the email shown on the legal pages or the contact card. Nothing stops sending twice, so avoid pressing again after success.

### Blog (`/blog`, `/blog/:slug`)

- `/blog` shows published posts as cards, 6 per page, newest first. Each card has a cover (or the logo), title, date in your language, "<n> min read" and its first tag (with "+n" for more).
- Search: use the search box in the top menu (from medium-width screens up). It matches post titles and excerpts, waits a moment after you type, and puts your text in the address (`?q=`). Below medium width there is no search or tag control.
- Tags: open the tag selector in the top menu (loads the 20 most used tags, with its own search and "No tags found."). Picking one filters the list and shows a removable chip. The page is kept in `?page=`.
- States: loading skeletons, "Unable to load blog posts. Please try again." and "No posts match your search."
- Search and tag filtering always match the English text, even when you read in another language, so translated tag names will not necessarily work in the filter.
- A post (`/blog/<slug>`): Back to blog, tags, title, excerpt, author, date, read time, optional cover image, the article, and "Written by <author>". Links open in a new tab.
- Missing, unpublished or failed post: "We could not find that post" with a link back to `/blog`. A failure is not retried, so refresh the page.
- Translation (machine): if your language is Japanese, Kannada, Tamil, Hindi or Telugu, the post and the list are translated by AI the first time anyone asks, then kept for 30 days. The first reader of a new post in a language may wait a while. If translation fails you see the English post and, on the post page only, the notice "This post could not be translated right now. Showing the English version." A successful translation carries no "machine translated" label, so treat it as machine output. It is not legal text. The list page shows no notice when some titles stay English.
- English readers and unsupported languages always get the English original. Translation is free for visitors (no credits).

### Legal pages

| Page | Address |
|---|---|
| Privacy policy (14 sections) | `/privacy` (also `/legal/privacy`; the cookie banner links here; `/candidate/legal` also redirects here) |
| Terms of service (15 sections) | `/terms` |
| GDPR statement (7 sections, English only) | `/gdpr` |
| Cookie policy (5 sections and a cookie table) | `/cookies` |

- Each page shows "Last updated: June 2026", an "On this page" list (on wide screens), a summary banner that says the signed agreements win if there is a conflict, and a contact block: C1X Adtech Pvt Ltd, 1883 Agnew Road #425, Santa Clara, `contact-usa@c1exchange.com`, `+1 (669) 244 1982`.
- In any language other than English a notice says "Translation pending native-speaker and legal review. The English version is authoritative."
- These pages are readable summaries, not the contract. The signed MSA, SOW and candidate terms (accepted during onboarding) govern. Visiting a legal page records nothing.
- Privacy says the platform is for people aged 16 and over and covers EU/UK GDPR, India DPDP and California rights. Terms say that creating an account or using the platform means you accept them.
- The cookie table lists representative cookie names and says the set may change; the names there are not the exact storage names the site uses.
- Cookie banner: **Accept** allows analytics; **Not now** keeps analytics off. The choice is stored in your browser; analytics stay off until you accept.

### Product docs (`/docs`)

A guide library with its own header and a left menu. No sign-in.

1. Open `/docs`. You see the four portals as cards (candidate, hirer, institution, vendor), "First steps" (the first three guides of each portal that has guides) and "Shared basics".
2. Portals with guides are links to `/docs/<role>` (candidate and institution have guides; there is also a shared set at `/docs/shared`). Hirer and vendor show "coming soon" and are not links.
3. A portal page (`/docs/candidate`, etc.) shows a headline, capability tiles and a numbered list of guides, grouped in the left menu. Click a guide to open `/docs/<role>/<guide>`.
4. A guide shows the title, summary, steps (numbered), tip/warning boxes, screenshots with captions, and **previous / next** links (none before the first or after the last). The left menu keeps its scroll position.
5. Search: type at least 2 characters in the header search field (shortcut Cmd+K on Mac or Ctrl+K), optionally filter by portal, and pick a hit (up to 12). Escape or a click outside closes it. Search reads the English guide text only, even if you view another language.
6. Language: guides exist in Japanese, Kannada, Tamil, Hindi and Telugu where translated files are provided; otherwise English is shown. Titles and menu text may take a moment to translate; if they fail, English shows.
7. **Back to app** in the header returns to your portal.
8. A wrong portal in the address goes to `/docs`; a wrong guide name goes to that portal's list. The count of guides in the repository: candidate 14, institution 11, shared 1.
9. Screenshots come from test accounts and are not live data.

### Page not found (`/404`)

Any unknown address ends on a page that says "404 - Page not found" with **Go Home** (your portal home if signed in, otherwise `/`) and **Go Back** (does nothing if there is no previous page). It mentions Cmd+K search, which only works inside the signed-in portal and docs.

### Developer-only page

`/design` is a component gallery that exists only in development builds. On the live site it leads to the not-found page. Users cannot use it.

## Candidate

### Help page (`/candidate/help`)

1. Sign in as a Candidate and open **Help** from the Candidate portal (or go to `/candidate/help`). Without a session you are sent to sign in first and returned here after. Candidates still in onboarding are sent to finish onboarding; Hirers, Vendors and Institutions go to their own home; admins can open it.
2. The page title is "Help". The "Frequently asked questions" card has a search box ("Search help") that filters questions and answers as you type; clear it to see all five. No match: "No help articles match that search."
3. The five questions (tap to expand):
   - How is a job fit score calculated? A fit score compares the profile and assessment data available to HI Hub with the requirements of the job; missing profile data can reduce the evidence for matching.
   - How do I improve my profile? Add current skills, work history, projects, education and verified coding profiles from the Profile workspace, and save each section.
   - Where can I see my assessment status? The Assessment workspace shows eligibility, attempt state, result status and next action.
   - Where can I track an application? The Applications workspace shows each application and its current stage; open one to see available actions.
   - How do I manage account settings? Use Settings for the profile, availability, hiring state, connected accounts and other options.
4. "Account workspaces" quick links: **Profile**, **Assessment**, **Applications**, **Settings**.
5. "Legal": **Privacy policy** and **Terms of service** (open `/privacy` and `/terms`).
6. Help is fixed text with no live data, so it never shows a loading or error state. Represented candidates (those with a vendor) can use it too. The mobile app has no Help screen; use the app's Settings legal screens.

## All roles

- Hirers, Vendors, Institutions and Admins have no Help page of their own; use the docs library, the contact form and the footer links.
- Public pages do not redirect signed-in users away. Use the top button (**Dashboard** / **Continue setup**) to return to your portal.
- Links to a shared candidate resume (`/resume/<code>`), public jobs (`/jobs/<id>`), community and events are covered in their own guides.

## Admin and staff notes

- Contact-form submissions arrive in a Slack channel; there is no admin screen to see or answer them, and nothing is stored in the platform.
- Blog posts are loaded by the technical team (not through an admin page); editing an English post makes its translations regenerate on the next view.
- The partners strip shows only organizations that are verified and have finished onboarding (Hirer or Institution face).

## Rules and limits

- Contact form: name up to 80 characters; email up to 120, valid and not disposable; mobile optional, 7 to 20 characters; message 10 to 1000 characters.
- General request limit: heavy repeat requests return a "too many requests" error and a wait time.
- Blog: 6 posts per page on the site; search text up to 120 characters; a tag filter takes one tag.
- Blog translation languages: Japanese, Kannada, Tamil, Hindi, Telugu. Source is always English. Translations are kept 30 days.
- Docs search needs 2 or more characters and shows at most 12 results.
- Partners strip: up to 24 shown by default.
- Landing language list: English, Japanese, Hindi, Kannada, Tamil, Telugu, Bengali. Bengali has no blog translation.
- Legal pages: last updated June 2026; the English text is authoritative; GDPR page is English only.
- Public search engines may index public pages; the site asks AI training crawlers not to copy it while allowing AI search and assistant lookups. Pages behind sign-in are not listed.
- Help is a candidate-only page and is static.
- The mobile app has none of these pages.

## Common problems

| Symptom | Why | What to do |
|---|---|---|
| Contact form shows a general error and keeps my text | Invalid field, too many requests or a network problem | Check name, email (real address), mobile format and a 10+ character message, then retry |
| I sent a contact message but nobody replied | Messages go to an internal channel with no reply screen; if the notification was down the message is lost | Send it again later or email the address shown on the legal pages; include your phone or email in the message |
| Blog post says "We could not find that post" | Wrong address, unpublished post, or the page failed to load | Go back to `/blog` and open it from the list; refresh |
| Blog shows English though I picked another language | Translation failed, or the language is not Japanese, Kannada, Tamil, Hindi or Telugu | Refresh later; the post page shows "This post could not be translated right now. Showing the English version." |
| Blog search finds nothing in my language | Search and tags match the English text | Search with English words |
| No search box or tag filter on the blog | They appear only on medium and larger screens | Use a wider window or rotate the device |
| First open of a translated post is slow | The translation is being made the first time | Wait, then refresh; later opens are quick |
| Language picker missing on blog pages | It is hidden there | Go to the landing page `/`, pick a language, return to the blog |
| Docs search shows nothing | Fewer than 2 characters, or no English match | Type 2 or more characters; try different words or the portal filter |
| Docs search results look English in another language | Search reads English guide text | Use the result title to open the guide; the body follows your language where translated |
| Hirer or Vendor docs say "coming soon" | No guides have been published for those portals yet | Use the candidate, institution and shared guides or contact support |
| Partners strip is missing on the landing page | No partners could be loaded | Refresh later |
| I opened `/design` and got Page not found | The gallery exists only in development builds | Nothing to do |
| `/candidate/help` sends me to sign in or elsewhere | You are not signed in, not a Candidate, or still onboarding | Sign in as a Candidate and finish onboarding |
| Page not found for a legal or old link | `/candidate/legal` and `/legal/privacy` lead to the Privacy page; other unknown addresses show 404 | Use `/privacy`, `/terms`, `/gdpr` or `/cookies` |
| Legal page shows a translation notice | Only English is the authoritative text | Read the English version when exact wording matters |
| Cookie banner keeps asking | The choice is stored per browser | Click Accept or Not now once; clearing browser data asks again |
| Cmd+K does nothing on the 404 page | Search exists only inside the signed-in portal and docs | Use the docs search or go home |
