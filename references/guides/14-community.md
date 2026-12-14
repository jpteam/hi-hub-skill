# Community

Community is one shared feed that every HI Hub role uses: candidates, hirers, vendors and institutions post updates, ask questions, run polls, comment, react, save, repost, report and block. Signed-out visitors can read public posts. Admins (HI Hub staff) read, remove and moderate but never post. Posts and comments go live the moment they are saved; automatic safety checks look at them a few minutes later.

## Contents

- Key ideas
- All signed-in members (Candidate, Hirer, Vendor, Institution): web
- Candidate: mobile app
- Admin
- Visitors (signed out)
- AI features
- Rules and limits
- Common problems

## Key ideas

- Where: `/community` on the web. The old per-role addresses (`/candidate/community`, `/hirer/community`, `/vendor/community`, `/institutions/community`, `/admin/community`) all go to `/community`. In the sidebar it is "Community" (candidates see it in the COMMUNITY section).
- Channels (five): Tech, Career, Wins, Projects, General. The feed also has an "All" tab. ("Wins" is the achievements channel.)
- Post types: text, project, job, question, achievement and poll.
- Who can see a post (audience): "Anyone on the web" (Public) or "Signed-in people only" (Members). Public posts can be read without an account. The app words these as "Anyone" and "Signed-in only".
- Every plan can use Community, including a Hirer on a free plan.
- Posts and comments are visible immediately. If an automatic check later flags one, it is put on hold (only you and moderators see it) until a moderator decides.
- Admins can only read, remove, and moderate. Every action that is not delete or moderate (post, comment, react, vote, save, report, block) is refused for admins.

## All signed-in members (web)

### Read the feed

`/community`

1. Open "Community". The feed is the main column; on desktop only the post list scrolls. A side rail on the right has "Trending this week" (top 5 tags) and a second card: "Openings" plus "Hirers" and "Skills" (Candidate, Vendor, Institution) or "Vendors" (Hirer). On a phone the page scrolls as one column, the engagement card sits above the feed, and the rail follows.
2. Channel tabs: All, Tech, Career, Achievements (shown as "Wins"), Projects, General.
3. Sort: "Latest" (newest first), "Top" (best ranked, which weighs comments, reposts, saves and reactions, and favours newer posts), and "For you" (shown when community search is on; it is a personalized order based on what you engage with, and falls back to Top if you have no engagement history). The sort is disabled while you search, filter by tag, or look at My posts or Saved.
4. Search box: type words to search posts and author names (it waits about a third of a second after you stop typing). Type `#` plus a tag (for example `#llm`) to filter by that tag. If community search is off, the search matches author names only; the empty state says so ("Search matches author names here, not post text. Type # and a tag to filter by it, for example #llm."). Search results are not paged.
5. Click a trending tag in the rail or on a post to filter by it. A "Posts tagged" chip with the tag appears; click it to clear. A tag longer than 32 characters is not searched.
6. At the bottom of the list, "Load more" fetches the next page (20 posts at a time, up to 50) or you see "You are all caught up."
7. Empty and error states: "No posts yet" with "Be the first to share something with the community."; "Nothing fits this channel" with "Try another channel." and "Clear filters"; "The feed did not load" / "The community service did not respond."; "Nothing matches that search"; "The search did not run".

### My posts and Saved

1. Use the "My posts" or "Saved" buttons in the toolbar to switch the list in place (press again to return to the feed). The address shows `?view=mine` or `?view=saved`.
2. Or open `/community/saved` ("Saved posts") or your own page `/community/user/:userId/posts` ("Your posts"). Anyone else's page is titled "Posts".
3. Your own page lists your held and in-review posts with their notices; other people see only published posts. Posts made as an organization do not appear on a person's page.
4. Empty states: "You have not posted yet" and "Nothing saved yet" (with "Save a post from the feed and it will appear here."). A saved post that is later held or removed leaves the list.

### Create a post

1. Press "Create post" (last button in the toolbar). A panel opens on the right: "Pick a post type, then write your update."
2. Choose the post type tab: Text, Image, Poll, Link or Template.
   - Text: write in "What do you want to share?". Up to 2000 characters; a counter appears near the limit and "N characters over the limit" blocks Post. Formatted text is supported and cleaned of unsafe content; links open in a new tab and are marked so they do not pass on search ranking.
   - Image: "Add an image". Up to 4 images, JPG or PNG, 10 MB each; larger or other types are refused ("That image is over N MB. Choose a smaller one." / "That file is not a JPG or PNG image."). An editor opens inside the panel to crop (Original, Square, 4:5 or 16:9), drag, zoom and rotate; press "Apply", "Use as it is" or "Cancel edit". Post stays off until the edit is finished. You can also "Edit image" or "Remove image". Images you add must be your own uploads; if an upload expired you will be asked to upload again.
   - Poll: write the Question, then at least 2 and at most 4 different options (each up to 120 characters). Pick a closing time: "No closing time", "Closes in 1 day", "Closes in 3 days", "Closes in 1 week" or "Closes in 2 weeks". Message if not ready: "A poll needs at least two options, and they have to be different."
   - Link: paste a URL. The app reads the page ("Reading the link") and shows a link card with its title and picture; if the page has none: "This page gave no title or picture. The link still posts."
   - Template: starters "Ask a question", "Share a win", "Warn about a scam", "Something I learned". Templates only start from an empty draft ("Clear your draft to start from a template.").
3. Choose the channel (the open tab, or General if you are on All).
4. "Who can see this": "Anyone on the web" or "Signed-in people only". Use Members for private matters such as a rejection, salary or visa story.
5. "Post as": yourself, or your organization. This appears only if you belong to an organization with an enabled face. An organization post shows the organization's name and avatar; only you and admins can see which employee wrote it.
6. Tags: up to 5, one word each, up to 32 characters. Type a word and press space, or pick a popular tag.
7. Press "Post". It appears in the feed at once. Pressing Post twice or retrying after an error posts only once.
8. Failure messages: "Your post could not be sent. Try again." or the server's message. If you hit your daily limit: "You've posted 5 times in the last 24 hours. You can post again in <time>."

Job share: from a job's share menu choose "Share in community". The composer opens pre-filled (Career channel, job details as text, skills as tags up to 5, the job link as a link card). A Hirer's draft starts "We're hiring" and posts as the organization; everyone else's starts "Found an opening" and posts as themselves. The option is not shown to signed-out readers or admins. A job link card opens the job on your own portal (`/candidate/jobs/<id>`, `/vendor/jobs/<id>`, `/hirer/jobs/<id>`); other links open in a new tab.

Editing: the system supports editing a post within 24 hours, but there is no Edit control on the web or the app today. To change something, delete the post and post again (note that deleted posts still count toward your daily limit).

### Read, react and respond

On each post card:

- Reactions: press "Like", or choose another reaction (Like, Celebrate, Support, Insightful, Curious). One reaction per person per post; pressing a different one changes it. Click the reaction summary to see who reacted (newest 50). Reactions open only once a post is published.
- "Comment": opens a side panel with the thread (see Comments below).
- "Repost": shares the post (the original, even if you repost a repost) with your own audience setting. You can repost a given post only once; deleting your repost lets you share again. You cannot repost polls, or someone else's members-only post. The Repost button is hidden in those cases.
- "Share": copies the post link ("Post link copied").
- Counts line: reaction summary on the left; comments, reposts and impressions (views) on the right, each only when above zero.
- Images: one image shows whole (never cropped); several show as a carousel with arrows, swipe and a counter like "3/4".
- Link cards, reposts (the original's text, images and link show inside a frame; if the original is gone: "The original post is no longer available."), and "Edited" label.
- Author who left: "Former member" with "No longer on PAXI".
- Post menu ("Post actions"): "Save post" or "Remove from saved"; "Report post" (not on your own); "Block <name>" (another member's personal post only); "Delete post" (yours) or "Remove post" (admin).

Open a post by itself at `/community/:postId`. It shows the post, the comments panel and "Similar posts" (empty when search is off). "Back to the feed" returns to the feed. If the post is held for others, members-only for you as a visitor, removed, or from someone you blocked: "This post could not be loaded" / "It may have been removed, or you may not have access to it."

### Polls

- Open polls show options as buttons; press one to vote. You can press another option later to change your vote (while the poll is open). A notice says "The author can see how you vote."
- "Show results" reveals the tally without voting; results show bars with percentages, your own choice ticked ("Your vote"), total votes and time left or "Closed". Everyone can see the totals, whether or not they voted.
- Only the poll's author can open "See who voted" (up to 50 names shown). Messages: "This poll has closed", "Polls cannot be reposted".
- A poll that was reposted before polls became non-repostable shows the original read-only with "Vote on the original post".

### Comments

1. Press "Comment" on a post. The thread shows oldest comments first, with up to 50 replies under each. A reply to a reply attaches to the same top-level comment.
2. Type in "Add a comment" (or "Reply to <name>"), up to 1500 characters ("N characters over the limit"). Hint: "Be respectful and constructive". Failure: "Your comment could not be sent. Try again."
3. Comments appear at once, cannot be edited, and cannot carry images.
4. Your own comment shows "Delete" (no confirmation); others' comments show "Report". If a deleted comment has replies it stays as "This comment was deleted".
5. Comments panel states: "Comments did not load", "No comments yet" with "Be the first to share your thoughts."
6. The author of the post gets a "commented on your post" notification only after that comment passes its first automatic check; a held comment is never announced.

### Save a post

Use "Save post" in the post menu; "Remove from saved" undoes it. Saved posts appear in "Saved" newest save first. You can only save posts that are published and visible to you.

### Report a post or comment

1. Open the post menu, choose "Report post" (or "Report" on a comment).
2. Choose a reason: "Fake job or recruitment fraud" (asks for payment, guarantees placement, or impersonates an employer), "Spam", "Harassment", "Misinformation" (false claims about visas, employers or pay), "Inappropriate", or "Something else". Add an optional note (up to 1000 characters) under "Anything else we should know?".
3. Press "Send report". A report does not hide anything by itself; every report goes to the admins.
4. You cannot report your own content ("You cannot report your own content. Delete it instead, or edit it."). Reporting the same item twice says "You have already reported this". Failure: "The report could not be sent. Try again."

### Block a member

1. Open the post menu on their personal post and choose "Block <name>", then "Block" to confirm.
2. You stop seeing their personal posts, reposts of those posts, and their comments and replies, and their reactions, comments and reposts stop notifying you. They are not told, and they can still see your content.
3. Posts made as an organization are never hidden by a block. You cannot block yourself.
4. To unblock: Settings, Community tab (`?tab=community`) on the Candidate, Hirer, Vendor and Institution portals. The "Blocked users" list has an "Unblock" button on each row and "Load more". Empty: "You have not blocked anyone".
5. A blocked member's post page shows "not available" to you.

### Delete

- Delete your own post or comment from its menu; on the web there is no confirmation. A deleted post is gone for everyone; deleting a repost lets you repost again.
- Admins use "Remove post", which asks "Remove this post?".

### What you see if your post is checked

If an automatic check flags your post or comment, a notice appears above it and only you (and admins) can see the post:

- "Checking your post": only you can see this while it is checked; usually a few seconds.
- "A moderator is reviewing this": we could not check it automatically (or a moderator asked for a closer look); only you can see it until they decide.
- "This post is on hold": reasons are shown in plain words: flagged as spam, recruitment fraud or harmful content; an image was flagged; a moderator put it on hold; or "Our safety checks could not run, so this is not visible to others yet. Nothing was found against it."
- The notice says "Report a mistake and a moderator will take another look", but you cannot report your own content and there is no appeal button. The held item is already in the admin queue.
- If a moderator warns you, a dialog says "A moderator reviewed something you posted." with the note; press "I understand". Repeated warnings can lead to posts being removed.

### Your engagement score

A card "Your engagement" shows a score out of 100 and a streak ("N-day streak"). It covers your last 7 days: each post counts 5 points, each comment 2, each reaction you give 1, and each active day 1. The info button opens "How your score works". The score updates about every 15 minutes, counts UTC days, and is 0 until it is first computed.

### Notifications

Category Community. The author is notified when someone reacts to their post (first reaction only), reacts to their comment, comments on their post, or reposts it. Admins are notified of reports. Authors get a warning in-app (no push) when a moderator warns them. You are never notified about your own actions or about activity by someone you blocked. Community notification preferences are in Settings notifications.

## Candidate: mobile app

The app is candidate-only. Community is at `/community` in the app.

1. Top bar: You, Search, Compose. Notifications open from the Home bell. Tabs: All plus the five channels (the Wins tab is the achievements channel).
2. Feed order is always "For you"; there is no Latest or Top sort. On All, a Trending block appears after 2 posts and an Openings block after 5 (on Career, Openings after 4). Pull down to refresh; the next page loads as you scroll; the end says "You're all caught up". Offline: "You're offline".
3. Compose (`/community/compose`): channel (default Tech, or the one you came from), audience "Anyone" or "Signed-in only", text up to 2,000 characters, images (JPG or PNG up to 10 MB with crop), a link card, a poll (question and at least 2 options) and tags. Post stays off with a reason line when something is missing. Starters like "Warn about a scam" pre-fill the channel and text. Leaving with changes asks "Discard this post?". On success: "Posted to <channel>." Over the limit: "You've posted 5 times in 24 hours" with the retry time and your draft is kept.
4. There is no post-as-organization, no editing, no video, no impressions in the app.
5. Post menu: Copy link, Delete post (asks "Delete this post?"), View profile, Report post, Block <name>, Save or Remove from saved. Repost asks "Repost to the feed?"; Block asks "Block <name>?" and then shows "Blocked <name>." Report shows "Report sent. A moderator will review it." or "You already reported this post. A moderator will review it."
6. Post detail (`/community/posts/:id`): comments with Like, Reply, Delete (yours) or Report; "Comment posted." / "Reply posted."; "Similar posts" below. Poll options: tap to vote, tap another to change it. Tap an image to open a full-screen viewer (swipe, pinch or double-tap to zoom, swipe down to close).
7. Search and explore (`/community/search`): search words or `#tag`; with no query it shows "Trending this week" and tabs "Openings", "Hirers", "Skills". "No matches" suggests "Try a shorter word, or a tag like #jlpt."
8. Your community (`/community/you`): your profile header, the engagement card (info button explains the score) and tabs "My posts" and "Saved".
9. Author posts (`/community/authors/:id`).
10. Blocked users (`/settings/blocked-users`): list with "Unblock" (no confirmation).
11. On opening Community, an unread moderator warning appears in a sheet that cannot be dismissed; press "I understand" to continue.
12. Shared post links (`/community/:id`) open in the app on Android 12 and later and with Universal Links on iPhone; if signed out you land on the sign-in screen and the post is not reopened after sign-in. Tapping a community notification in the app only marks it read; it does not open the post.

## Admin

Admins can read the feed, see who reacted, search, remove any post or comment, and moderate. They cannot post, comment, react, vote, save, report or block (the composer and those buttons are hidden or disabled; the comment box says "Moderators cannot comment").

### Moderation queue

Admin menu, Moderation queue (`/admin/community-queue`; `/admin/content` redirects here). Report notifications open this page. Three tabs:

1. "Post reviews": posts that are held, in review, or published but flagged for review, oldest first. Each shows author (for organization posts, "Posted by <name>"), time, channel, report count, a "Held" or "In review" badge, the text and an evidence block (verdict, time taken, which checks fired and their scores, or "No cascade run recorded for this content.").
2. "Held comments": held and in-review comments with the post they reply to. Empty: "No comments are held or in review right now."
3. "Shadow flags": published posts that a monitoring-only classifier scored above its threshold, with a "Shadow <score>" and a stance select. If the classifier is off the tab says "The shadow list did not load".
4. Actions on each item: "Publish" (labelled "Keep published" for a published review item), "Remove", "Warn author" (needs a non-empty note up to 512 characters; the post stays up and the author is warned in-app) and "Dismiss reports" (only if the item has open reports). Publish and Remove act immediately with no confirmation. "Use my decision as training data" is ticked by default.
5. Effects: Remove closes open reports as content removed; Publish closes them as dismissed; Warn closes them as user warned. If the item changed since you opened it you see "This item changed since you opened it. It is now <state>. Reload the queue and decide again." Failure: "The moderation action did not apply."
6. States: "Nothing waiting" / "No posts need review right now."; "The queue did not load".
7. Reported-but-cleared posts, and Hold, Restore, and "Queue for review" actions, have no button in the page, and removed posts are not listed (although the Remove confirmation says you can restore from the queue).

### Community analytics

`/admin/community-analytics`. Pick 7, 30 (default) or 90 days. Tiles: Active members, Posts, Comments, Reactions. A table lists up to 50 members with posts, comments, reactions, total and last active. Empty: "Nobody posted in this window" with "Widen the window to see earlier activity." Error: "Community analytics did not load".

## Visitors (signed out)

1. Open `/community` while signed out (or add `?public=1`). You see only published public posts, with channel tabs, Latest and Top sort, and a "Posts tagged" chip for `?tag=`. There is no search box and no "For you".
2. Open a post at `/community/:postId` to read it. Comments are not readable when signed out.
3. Every action (react, comment, save, repost, report) sends you to `/signup` and brings you back afterwards. A card says "Join the conversation": "Reading is open to everyone. Create an account to react, comment and save posts." with "Create an account".
4. Members-only, held, removed or missing posts show "This post is not available" / "It may have been removed, or it is only visible to members." with "Go to the community".
5. The side rail shows "Latest openings"; Apply sends you through signup and then to the application.
6. `/community/saved` requires sign-in and sends you to login first.
7. Shared public links show the author's name, the post's opening and its image when pasted elsewhere; members-only or under-review posts show the default card.

## AI features

None of these charge credits to users.

- Automatic safety checks (everyone who posts): within about 10 minutes of posting (a scheduled pass), a post or comment is scanned for harmful content (hate, harassment, sexual content, violence, self-harm), recruitment fraud and spam, and personal data. A valid Aadhaar, PAN, named passport, card or named bank account number puts the post on hold; a phone number or email sends it for review but it stays visible. A confirmed finding puts it on hold; an uncertain one is queued for an admin while the post stays visible. It works on any language and normalizes tricks like hidden characters. If the checking system is down, harm checks fail safe and hold the post ("Our safety checks could not run..."); other checks leave the post visible. Because checks come after posting, a harmful post can be visible until the next pass. Editing text causes a new check.
- Image safety: each image on a post is scanned for harmful content. Clearly harmful images hold the post; borderline ones go to review while the post stays visible; images over 4 MB are not scanned and the post stays in review. Text drawn inside an image is not read. Comments carry no images.
- Community search: when on, searching finds posts by meaning as well as by words, ordered by relevance, alongside author-name matches. Tags, link titles and poll options are not searched as text. If it is off, search matches author names only. If it is temporarily down: "Community search is temporarily unavailable." and the web shows "The search did not run".
- "For you" ranking uses your engagement history; it falls back to Top if you have none or search is off.
- Moderator decisions can be marked as training data; this does not change anything a user sees.

## Rules and limits

- Post: 2000 characters; up to 4 images (JPG or PNG, 10 MB each); up to 5 tags (32 characters each); poll 2 to 4 options (120 characters each), closing time up to 2 weeks (web choices: none, 1 day, 3 days, 1 week, 2 weeks).
- Comment: 1500 characters.
- Quotas: 5 posts (reposts included) in any rolling 24 hours, and 10 comments in any rolling hour. Deleted items still count.
- Repost a post once; not polls; not another author's members-only post.
- Edit window is 24 hours in the system, but there is no editing control today.
- A post visible to everyone is `Public`; `Members` is signed-in only. A repost of a members-only post is members-only.
- Reactions: one per person per post or comment (Like, Celebrate, Support, Insightful, Curious).
- Report reasons: six; note up to 1000 characters; one report per item per member.
- Blocking is one-way and silent; it never hides organization posts.
- Comments cannot be edited.
- Lists page by cursor: 20 per page, up to 50. Reactor and voter lists show up to 50 names.
- Trending tags: the 10 most used in the last 7 days (the rail shows 5).
- Engagement score counts UTC days, so members in Japan posting before 09:00 count on the previous day.
- Moderation checks happen after posting, about every 10 minutes.
- Deleting your account clears your posts, comments and uploads; others see "Former member".

## Common problems

| Symptom | Why | What to do |
|---|---|---|
| "You've posted 5 times in the last 24 hours. You can post again in ..." | The daily posting limit (reposts and deleted posts count) | Wait for the time shown; your draft is kept in the app. |
| Cannot comment: a comment limit message | 10 comments per hour reached | Wait and try again. |
| "You have already reposted this" | One repost per post | Delete your earlier repost first. |
| Repost button missing | The post is a poll, a repost of a poll, or another author's members-only post | Use "Share" to copy the link instead. |
| "That image is over 10 MB" / "That file is not a JPG or PNG image." | Image limits | Use a smaller JPG or PNG. |
| Post button disabled | Over 2000 characters, empty text, poll with fewer than 2 different options, or an image edit still open | Fix the highlighted issue, finish or cancel the image edit. |
| "Your post could not be sent. Try again." | A temporary failure | Press Post again (it will not post twice). |
| My post says "on hold" or "A moderator is reviewing this" | An automatic check flagged it, or checks could not run | Wait; an admin will decide. There is no appeal button. Contact support if it stays. |
| Cannot find "Edit" on my post | Editing is not available in the web or app | Delete and post again. |
| "This post could not be loaded" | Removed, held, blocked author, or you do not have access | Go back to the feed; ask the author for a fresh link. |
| "This post is not available" (signed out) | Members-only, held or removed | Sign in to read members-only posts. |
| Cannot find "For you" / only see "For you" (app) | Web shows For you only when search is on; the app has only For you | Use the web for Latest and Top. |
| "Search matches author names here, not post text." | Full-text search is off | Use `#tag` to filter or search by author name. |
| Tapping a community notification in the app does not open the post | Known app behaviour | Open Community and find the post. |
| A report did not hide the post | Reports do not hide posts; moderators review them | None needed. Block the member if you do not want to see them. |
| "You cannot report your own content." | You cannot report yourself | Delete your own post if you want it gone. |
| Blocked someone but they still see my posts | Blocking is one-way | Settings, Community lets you unblock; use report for abuse. |
| Admin: Reactions, Like or Comment are disabled | Admins are read-only in the community | Use the moderation queue to act. |
| Admin: "This item changed since you opened it..." | Someone else or a new check changed the item | Reload the queue and decide again. |
| Admin: Shadow flags says "The shadow list did not load" | The monitoring classifier is off or unavailable | Use Post reviews instead. |
| Poll voters list not available | Only the poll's author can see it | Ask the author. |
