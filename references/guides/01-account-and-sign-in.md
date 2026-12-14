# Account and Sign-in

This module covers creating an HI Hub account, signing in (email, mobile number, Google, Apple, LinkedIn, Microsoft), resetting or changing a password, staying signed in, signing out, switching between organization identities ("faces"), choosing a language, and (for Candidates) managing communication emails, phone verification and account deletion. Candidates can use the website and the mobile app. Hirers, Vendors, Institutions and Admins use the website only; the app is Candidate-only.

Onboarding after sign-up, the Master Service Agreement, `/pending-approval`, invites, profile editing, payout settings and notification preferences are covered in other guides.

## Contents

- Who can do what
- Everyone: sign up, sign in, reset password (website)
- Candidate (website): Settings
- Candidate (mobile app)
- Hirer, Vendor, Institution: Settings and faces
- Admin: sign-in, Settings, deletion requests
- Rules and limits
- Common problems

## Who can do what

| Task | Candidate | Hirer | Vendor | Institution | Admin |
|---|---|---|---|---|---|
| Create an account with email, password and email code | Website and app | Website | Website | Website | No (Admin accounts cannot be created by sign-up) |
| Sign in with email or mobile number and password | Website and app | Website | Website | Website | Website |
| Sign in with Google, Apple, LinkedIn, Microsoft | Website; app has Google, Apple (iOS only), Microsoft | Website | Website | Website | Website, existing account only |
| Forgot password / change password | Website and app | Website | Website | Website | Website |
| Switch face | No | Yes, if 2+ faces | Yes, if 2+ faces | Yes, if 2+ faces | No |
| Connect / disconnect Google | Website and app | Website | Website | Website | Website |
| Connect / disconnect Apple, LinkedIn, Microsoft | Website only | Website | Website | Website | Website |
| Communication emails | Yes | No | No | No | No |
| Verify a phone number | Yes | No | No | No | No |
| Choose interface language | Website and app | Website | Website | Website | No control |
| Request / cancel account deletion | Yes | No | No | No | No (Admin reviews requests) |

## Everyone: sign up, sign in, reset password (website)

### Create an account
1. Open `/signup`. Step 1 asks what you are here to do. Candidate is under "For individuals" ("Looking for a job?"). Hirer ("Hiring for your company?"), Vendor ("Supplying skilled professionals?") and Institution ("Connecting students to careers?") are under "For organisations". Admin is not offered. Pick a role and click Continue (no role selected shows "Please select a role").
2. Step 2 ("Create account") asks for Full Name, Email, Password and Confirm Password. Candidates also enter a mobile number: click to send a code to the phone, enter the 6-digit code, and wait for the Verified tick and a Change action. You cannot continue until the number shows as verified ("Send a code to your mobile number and enter it to continue."). Click Create account. You can instead use a provider button (Google, Apple, LinkedIn, Microsoft), see "Sign up with a provider".
3. Step 3 ("Verify email") asks for the 6-digit code emailed to you. Enter it and click "Verify & create account". The code is valid 10 minutes and gives 5 tries.
4. On success you are signed in and sent to onboarding for your role (see the onboarding guide (`02-onboarding-and-agreements.md`)). Vendor, Hirer and Institution sign-ups get an organization automatically ("<your name>'s Company" or "<your name>'s Institution") that you then complete in onboarding. A Candidate starts in the onboarding stage.

Details:
- Password rule: at least 8 characters, one uppercase letter, one digit and one special character. The same rule applies to sign-up, reset and change. The confirmation-match message only appears once the password itself passes the rule.
- "Resend code" is disabled for 30 seconds ("Resend in Ns"), then re-sends and clears the field.
- Step, role, name and email are remembered as a draft if you go back or reload; the password is never saved.
- `/signup?step=3&email=<email>` reopens the code step for that email.
- If the email already has a verified account you get an "already exists" error. If an earlier sign-up for that email was never verified, signing up again replaces its password and name and sends a fresh code, with the same message as a new account.
- An email with an invalid ending (for example `.con`) is refused with "Enter a valid email address". If the deployment blocks temporary emails, those are refused too ("Temporary email addresses are not allowed").
- Invite link (`?invite=<token>`): name and email are locked, the role is set by the invite, provider buttons are hidden, and the code step is skipped. An invalid invite shows "This invite link is invalid or has expired."
- Candidate mobile number: a number already verified on another account with a verified email shows "Account exists - please log in". Some countries cannot receive codes ("Codes can't be sent to mobile numbers in this country."), and there is a daily cap on sign-up codes across all users ("Today's limit for sign-up codes is reached. Try again tomorrow."). If the verification expires you see "Your mobile number verification expired. Verify your number again." The number you verify at sign-up is shown as verified in Settings and Basic Details with no second code.

### Sign up with a provider
1. On `/signup` step 2 (or `/login`), click Continue with Google, Apple, LinkedIn or Microsoft.
2. If you have no HI Hub account yet, you are taken back to `/signup` ("Signing in as <email>. Choose what you are here to do."). Pick a role. The account is created already verified, with no code.
3. If an account with that verified email already exists, it is linked and you are signed in; no second account is created.

Notes:
- Choosing a provider before picking a role returns you to step 1.
- The provider hand-off expires after 5 minutes. Messages like "Google sign-in expired. Start again from the sign-in page." mean start over.
- If you pick a role that differs from the role of the existing account with that email (Google): "This email is already registered with the {role} role. Try another email address." Nothing is linked and no session is created.
- If you disconnected a provider in Settings earlier, it will not sign you in again by email match. You see, for example, "LinkedIn is disconnected for this account. Sign in with your email and password, then reconnect LinkedIn in Settings." Reconnect it from Settings to clear this.
- Apple "Hide My Email" addresses cannot be connected to an existing account (they are not a verified address on it).
- A provider email that matches only an unverified secondary email, or an account that already has a different identity from that provider, is refused.
- Provider sign-up shares the "3 attempts per 15 minutes per email" sign-up limit.
- Microsoft: both work/school and personal accounts work. A Microsoft account with no email, or a work email Microsoft has not confirmed, is refused ("Your Microsoft account has no email address..."). If your organisation blocks HI Hub: "Your organisation has not approved HI Hub for Microsoft sign-in. Ask your IT admin, or sign in another way." If the Microsoft sign-in is not set up on the deployment, the button is replaced by "Microsoft sign-in is unavailable right now." (same for LinkedIn: "LinkedIn sign-in is unavailable right now.").
- Google/Apple buttons only appear when configured. If the Google button does not load within 10 seconds you see "Google sign-in did not load. Check your connection or browser shields, then try again." with a retry. Closing the Google chooser or Apple popup shows no error.
- LinkedIn and Microsoft return you to `/auth/linkedin` or `/auth/microsoft` ("Finishing LinkedIn sign-in..." / "Finishing Microsoft sign-in..."). Open the sign-in in the same browser you started it in. If you see "LinkedIn sign-in could not be verified. Start again from the sign-in page." (or the Microsoft version) the callback was opened in a different browser or tab context. "LinkedIn sign-in did not complete. Try again." means the hand-off key is missing, for example after reloading that page. Every error state has a "Back to sign in" button.

### Sign in
1. Open `/login`. Click a provider button, or enter your email or mobile number and password and click Sign in ("Signing in" shows while it runs).
2. Mobile number sign-in works only with a verified mobile number on the account. Any email on the account (verified or not) works with the account password.
3. On success a welcome screen with your first name shows when you land on a role home; otherwise a "Signed in successfully" toast shows. You go to:
   - Hirer, Vendor or Institution whose onboarding is unfinished: your onboarding route.
   - Organization awaiting approval: `/pending-approval`.
   - Candidate still onboarding: `/signup/onboarding`.
   - Otherwise your home: `/candidate/home`, `/vendor/dashboard`, `/hirer/dashboard`, `/institutions/dashboard`, `/admin/dashboard`.
4. If you opened a link that needed sign-in, you are sent back to it after sign-in (`/login?redirect=...`) once onboarding is finished. External links, `//...`, `/`, and sign-in/sign-up paths are ignored. Signing out on purpose returns to a bare `/login`.

Sign-in messages:
- Wrong password, unknown email or number, or an account that only has Google/Apple/LinkedIn: "Invalid email, mobile number or password." (the same message for all three on purpose).
- Email not verified: "Verify your email before signing in." with a "Resend verification code" button. It sends a code and opens `/signup?step=3&email=<email>`.
- Suspended: "Your account is suspended. Contact support@paxi.ai." (a time-limited suspension is lifted automatically at sign-in once it has expired; bans are not).
- Deleted: "Your account was deleted. Ask your team administrator for a new invitation."
- Too many attempts: "Too many sign-in attempts. Wait and try again." The sign-in route allows 10 requests per minute; the page may then show the server's own wording instead.
- If you signed in with LinkedIn and returned with an error, the message appears in the same alert once and then clears from the address.
- There is no per-account lockout; only the request throttle applies.
- Opening `/login` while already signed in sends you to your home (add `?signin=1` to show the form).
- Employer or partner accounts can sign in on the website with a password; the "candidate only" restriction applies only to the app.

### Forgot or reset your password
1. On `/login` click "Forgot password?" (or open `/forgot-password`; it works even while signed in).
2. Step 1: enter your email. The page always moves on ("If an account exists for <email>, we sent a 6-digit code to it."), whether or not the account exists.
3. Step 2: enter the 6-digit code (10 minutes, 5 tries). Resend is disabled for 30 seconds.
4. Step 3: enter a new password and confirmation (same rule as sign-up). You must finish within 5 minutes of verifying the code. On success a toast shows and you land on `/login`.
5. Sign in with the new password. Resetting does not sign you in. It signs out every other session of the account, including the app. Open tabs keep working until their short-lived access ends.

Notes:
- An account that so far only used Google, Apple or LinkedIn sets its first password through this same flow.
- You can request at most 3 codes per email per 15 minutes (shared with Resend). The fourth shows a rate-limit message. Each request is also limited to 3 per minute.
- A used or expired reset token shows an invalid-token error; start the flow again.
- Reset works on suspended or deleted accounts, but sign-in will then still fail with the status message.
- You get an email ("password was changed") after a reset or change, naming the time in IST and a reset link.

### Stay signed in, sign out
- You stay signed in for up to 30 days of use; your session renews itself in the background. If it cannot (account suspended or deleted, session ended by a password reset or security event), you are sent to `/login` (suspended and deleted accounts get the matching message).
- Signed in on several browser tabs is fine; tabs share the renewal.
- To sign out, use the account menu's sign-out. A "Signing you out..." overlay shows and you land on `/login`. If a voice recording is still uploading you see a warning ("Your voice recording is still uploading"): choose "Stay signed in" to let it finish, or "Sign out" to lose the unsent part.
- A password change or reset ends all sessions. If a stale session is reused in a way that looks like theft, all sessions of that account end and you see "This session ended. Sign in again."

### Interface language
Language options: English, Japanese, Kannada, Tamil, Hindi, Telugu, Bengali (app: English, Tamil, Kannada, Telugu, Hindi, Bengali, Japanese in the splash picker; the Settings picker lists five). Choose it in Settings, Preferences (see each role). The choice is saved to the account and applied at the next sign-in on any device. If saving to the account fails, the interface still switches and an error toast says the language was not saved to the account. A reload keeps the language last used on the device. Admin Settings has no language control.

## Candidate (website)

### Settings: `/candidate/settings`
Tabs (kept in `?tab=`, so a reload returns to it): General, Availability, "Representation and release" (shown only when you are represented by a Vendor), Finance, Purchases, Notifications, Preferences, Community, Account. An unknown tab opens General. (Old `payout` and `rate-card` links open Finance.)

#### Add or manage emails and choose the communication email
Settings, General, Email addresses card:
1. The list shows every address with badges: Primary / Sign-in, Communication Email, Verified, Unverified. The sign-in address is read-only and cannot be removed.
2. Click "Add Email". A panel ("Add email") takes the address; click "Send verification". A 6-digit code (10 minutes) is emailed to it. Enter it and click Verify (Resend or "Use a different email" are available). Errors: "Enter a valid email address", "That email is already on your account", an email already used by any other account is refused, and a wrong or expired code is refused. There is no attempt limit on this code.
3. Under "Communication email" ("Where offers, interview invites and platform notices are sent.") pick a verified address. The picker lists verified addresses only and is disabled with "No verified emails yet" until one is verified. Picking the sign-in address resets it to default.
4. Use the remove icon to delete a non-sign-in address. If you remove the communication address, communication falls back to your sign-in email. The new current address gets a confirmation email naming it and saying your sign-in is unchanged.

Where emails go:
- To the communication email: offers, interview invites, pipeline stage emails, interview schedule/reschedule/cancel emails, AI-interview link, platform notices and other notification emails. If that address is no longer yours or verified, they go to the sign-in email.
- Always to the sign-in email: sign-in codes, password reset and password notices, welcome email, and security notices (new device, password and phone change).
- Hirers, Vendors, Institutions and Admins see your communication email wherever your email appears, and invites typed to any of your addresses reach your current communication address.
- If the page fails to load: "Email addresses did not load".

#### Verify or change your phone number
Settings, General, Phone card:
1. With no phone it shows "Add phone"; with one it shows the number with a Verified badge and a Change button.
2. Click Add or Change, enter the number (8 to 15 digits, optional leading `+`; bare digits use +91), send the code, enter it. While a code is checked, "Checking code" shows.
3. Entering the number you already have: "This is already your mobile number. Enter a different number." Send code stays disabled until the number differs.
4. A number already verified on another account with a verified email: "Another account already uses this mobile number." Cancelling, a wrong or expired code, or a provider failure keeps the old phone.
5. A phone saved some other way without a code is not shown as verified. Phones stored before 2026-12-08 start unverified.

#### Social Logins card (General tab)
Shows "Email and password" plus a column per enabled provider (Google, Apple, LinkedIn, Microsoft; each appears only if configured).
- Email and password: "A password is set for this account." with "Change password", or the Google-only message ("This account signs in with Google only. Set a password to sign in with your email as well.") with "Set a password" that opens `/forgot-password`.
- Connect: Connect Google opens Google's button; Connect Apple an Apple popup; Connect LinkedIn / Connect Microsoft leaves the site and returns to Settings (you see "LinkedIn connected" or an error once).
- The provider's email must be a verified address on your account, otherwise: "Connect the Google account that matches your HI-HUB email address" (Apple similar). For LinkedIn: "That LinkedIn account uses a different email address. Sign out of LinkedIn, then connect the account that matches your HI-HUB email." with a "Sign out of LinkedIn" button (LinkedIn reuses your signed-in LinkedIn browser account). If the provider is already connected elsewhere, you get an "already linked" error. You can connect each provider once.
- A connected provider shows its address, "Connected on <date>" and a Disconnect button (e.g. "Disconnect Google"). Disconnect is disabled with "Set a password before disconnecting Google." (etc.) when you have no password. It disconnects immediately without a confirmation and shows "Google disconnected".
- The first time LinkedIn is linked to an existing account, your account name becomes your LinkedIn profile name. Later LinkedIn sign-ins never change it and your photo is never changed. Microsoft linking never changes name or photo.
- Load failure: "Social logins could not be loaded." with "Try again".

#### Change password
In the Email and password column click "Change password". A modal asks for current, new and confirm password. Errors show inline (mismatch, same as current, rule failure, wrong current password under the current field). On success the modal closes with a toast. A change signs out all your sessions; your current browser tab keeps working until its short access ends.

#### Choose a language
Settings, Preferences tab: pick from the language combobox. The interface switches at once and a saved toast shows.

#### Request, cancel or repeat account deletion
Settings, Account tab (visible to every Candidate, including represented ones):
1. The tab loads your latest request ("Could not load your account deletion status." with Retry if it fails).
2. With no open request, the card explains what is erased and shows a red "Request account deletion" button.
3. Click it. A confirmation panel asks you to type your name as it appears on the account (case and extra spaces ignored; your email if your name is empty). The confirm button stays disabled until it matches.
4. After confirming: "Deletion requested on <date>" and "Your request is waiting for review." with "Cancel request". You keep using HI Hub normally while it is pending. Failure: "Could not submit your request. Try again."
5. Click "Cancel request" to withdraw while pending (failure: "Could not cancel your request. Try again."; if it was already decided the card just refreshes).
6. If an Admin rejects it you see "Your last request was rejected" (no reason is shown) with "Request again". A cancelled request returns the card to the first state.
7. If an Admin approves, your account is erased at once with no grace period. Your next action returns you to `/login`, and you cannot sign in again with that email. You may register again with the same email later.

What deletion does: erases your profile, education, experience, applications that nothing else depends on, messages, notifications, devices, assessment data, saved files, voice and camera recordings, and your payout account details. Free-text on kept records (cover letters, rejection reasons, invoice notes, timesheet notes and reasons, appeal text) is blanked but the records stay. Contract records, agreement acceptances, vendor engagements, payouts and the audit log are kept. Your community posts are hidden immediately. Hirers, Vendors and Institutions linked to you are told (in-app, push and, per their settings, email) that an admin deleted the account and you no longer appear in their pipeline, candidates or students. Only the Candidate role has an account-deletion path.

## Candidate (mobile app)

The app accepts Candidate accounts only. An employer or partner account gets "This account is for employers and partners. Sign in on the HI Hub website." (the wrong password still gives the ordinary error, so the app never reveals which emails belong to employers). Opening a screen directly never needs sign-in; an ended session just sends you to the splash screen when the next request fails.

### Splash and Get started: `/`
1. With no stored session, the logo animation focuses on your Indian state (uses location only if you allow it, asked at most once) and then shows "Get started" and a language button (English, Tamil, Kannada, Telugu, Hindi, Bengali, Japanese). "Reduce motion" jumps the animation to its end.
2. With a stored session the app loads your account and opens `/onboarding` (Candidate still onboarding) or `/home`. If the account cannot load (offline), it opens `/home`.
3. When a session ends (revoked, refused refresh, after account deletion approval) the app returns to the splash screen with no message.

### Sign in: `/auth/sign-in`
1. Choose Continue with Google, Continue with Apple (iOS only) or Continue with Microsoft (Android and iOS, only when the build has Microsoft configured), or enter email or mobile number and password and tap Sign in.
2. Success opens `/onboarding` or `/home`; push notifications register in the background.
3. New Google, Apple or Microsoft identities create a Candidate account with no code and open onboarding. Cancelling a provider sheet shows no message.
4. Errors show as a snackbar: unverified email re-sends a code and opens Verify email; "No connection to the server."; "The request timed out."; wrong password, suspended, deleted and rate limit show their messages. A disconnected Google: "Google is disconnected for this account. Sign in with your email and password, then reconnect Google in Settings." A Microsoft account with no email, an unproven work email, a blocked organisation, or a non-Candidate account shows a message naming the problem.
5. "Forgot password" opens `/auth/forgot-password` with your typed email; on return the email is filled and "Password reset" shows. "Create account" opens `/auth/create-account`.

### Create account: `/auth/create-account`
1. Use Google/Apple, or fill name, email and password. A live checklist of the four password rules and a strength bar show. Mobile number verification (code, then Verified tick and Change) is required before continuing, as on the website.
2. Tap Create account. The app opens Verify email.
3. Only Candidate accounts can be created in the app. Email-exists, rate limit and network errors show as snackbars. The app's checklist accepts only the standard special characters `!@#$%^&*()_+-=[]{};':"\|,.<>/?`.
4. "Already have an account? Sign in" goes to sign-in.

### Verify email: `/auth/verify-email`
1. Reached after Create account or an unverified sign-in. Enter the 6-digit code (it submits automatically on the sixth digit). Spam-folder hint shown.
2. Resend is disabled for 30 seconds. The fifth wrong code invalidates the code; tap Resend. Wrong or expired code shows a snackbar. An already-verified address returns "Invalid OTP". A non-Candidate address is refused and stays unverified.
3. Success signs you in and opens `/onboarding` or `/home`.

### Invite: `/invite/:token`
For a student invited by an institution. If no account holds the invited email, Create account opens with the email read-only. If an account exists and you are signed out, Sign in opens with "Sign in as {email} to accept this invite."; after sign-in you return to the invite and join. If signed in, joining happens at once. An unusable link shows "This invite link is not valid." The invite is held in memory only, so closing the app drops it.

### Forgot password: `/auth/forgot-password`
Three steps (email, 6-digit code with auto-submit, new password with the same live rules). Resend has a 30-second countdown. Success returns to sign-in with the email. All other sessions of the account end. Limit: 3 per minute.

### Settings: `/settings`
- Profile card (opens `/profile`).
- General rows: Mobile number (verifies a phone in a sheet), Hiring state, Account preferences, Communication email (`/settings/communication-email`).
- Security rows: Change password (only when the account already has a password; opens `/settings/password?mode=change`), Google account (`/settings/google`), Privacy policy, Delete account (`/settings/delete-account`).
- Community: Blocked users. Finance: Payout account, Rate card.
- Language row: sheet with five app languages; applies at once, is stored on the device and saved to the account ("Could not save. Try again." on failure).
- About (`/settings/about`: version, Privacy policy, Terms of service, open-source licences, Contact support to `support@joinhihub.com`, Visit website).
- Log out: signs you out of the server (when it can), removes push registration, clears the device's tokens and data, and opens the splash. The footer shows the installed version.

### Communication email (app): `/settings/communication-email`
Subtitle: "Where offers and interview invites are sent". Lists all addresses with badges Sign-in, Communication email, Verified or Unverified.
- Add: tap + , enter the address (trimmed; "Enter a valid email address." or "That email is already on your account." are refused before sending), then enter the emailed code. A 409 shows "That email is already registered on another account."; other failures "Could not add email. Try again."; wrong code "Incorrect code. Try again."; "Resend code" is available.
- Use for communication: in the row menu of a verified address; confirms "Offers and interview invites now go to {email}." An unverified address says "Verify this email before using it for communication."
- Delete: asks first; the sign-in address cannot be deleted. Removing the one in use says "Emails now go to your sign-in email."

### Sign-in and password: `/settings/google` and `/settings/password`
- The Sign-in & password screen shows an Email and password card ("password set" with Change password, or "Set a password") and a Google card (connected email and date with Disconnect Google, or Connect Google). The app offers no Apple or LinkedIn connect or disconnect, and no Microsoft connect; use the website for those.
- Connect Google: pick the account; it must match a verified email on your account ("Connect the Google account that matches your HI Hub email address."). If already linked to this account it just shows connected.
- Disconnect Google asks first ("Disconnect Google? You will sign in with your email and password."). With no password it opens "Set a password first" ("Google is your only way to sign in right now. Set a password first, then you can disconnect Google...") with Set a password and Cancel.
- Set password (`mode=set`): Send code emails a 6-digit code to your account email, enter it, then new password and "Confirm new password". Mismatch shows "Passwords don't match." Success returns with "Password set. You can now sign in with your email too." Wrong code returns to the code step; expired code returns to Send code.
- Change password (`mode=change`): current, new, confirm. It warns that the change signs out every device including this one. "Forgot current password?" switches to the email-code path. Success signs out this device and opens Sign in with "Password changed. Sign in with your new password."

### Delete account (app): `/settings/delete-account`
Same flow as the website: a card with a red "Request account deletion" button, a bottom sheet to type your name, then "Deletion requested on <date>", "Your request is waiting for review." and Cancel request; "Your last request was rejected" with "Request again". After approval the next request clears the app and returns to the splash.

## Hirer, Vendor, Institution: Settings and faces

### Settings pages
- Hirer: `/hirer/settings` tabs Policy, Team, Skill requests, Notifications, Preferences, Security, Verification, Community. It stays open even when the plan requires payment, so Security and Preferences are always reachable.
- Vendor: `/vendor/settings` tabs Team, Payout account, Notifications, Preferences, Security, Verification, Community.
- Institution: `/institutions/settings` tabs Team, Notifications, Preferences, Security, Verification, Community.
- The active tab comes from `?tab=` or `#hash`; an unknown value falls back to the first/default tab.
- Security tab: the same Social Logins card as the Candidate (connect or disconnect Google, Apple, LinkedIn and Microsoft; Change password; "Set a password" for provider-only accounts; the same errors and "Set a password before disconnecting..." rule).
- Preferences tab: language combobox (English, Japanese, Kannada, Tamil, Hindi, Telugu, Bengali), switches at once, saved to the account. Vendor screens, side menu and dashboard follow the chosen language.
- These pages have no communication-email section and no delete-account option. These accounts cannot request deletion in the product.
- A non-matching active face opening the page is redirected to its own home.

### Switch face
1. An account that belongs to an organization with two or more enabled faces (Vendor, Hirer, Institution) shows a face switcher in the sidebar. With only one face, a static badge shows the current face.
2. Pick the other face. The page moves to that face's home and shows "Switched to <face>". On failure: "Could not switch face".
3. A face you are not allowed to use is refused. After switching, a page reload may show the home of your account's default role while your session still uses the switched face; if a screen looks wrong, switch again.
4. The mobile app has no face switcher.

## Admin: sign-in, Settings, deletion requests

- Admin signs in at `/login` with email and password or an existing provider link; Admin accounts cannot be created by sign-up or by a provider.
- Settings `/admin/settings` tabs: General, Security, Social Logins, Integrations, Feature Flags, Notifications, Team. Social Logins lets an Admin connect providers. The Security tab shows toggles (MFA for admins, MFA for hirers, password complexity, session IP lock, suspicious login alerts) but they do not change sign-in behaviour today; sign-in rules stay at 8 characters with no MFA or IP lock. There is no language control and no delete-account section.

### Review account deletion requests: `/admin/account-deletion-requests`
1. Tabs: Pending (default), Approved, Closed (rejected and cancelled together). Tab, page and page size (25, 50, 100) are kept in the address.
2. Pending columns: Candidate, Email, Submitted, Actions. Approved: Candidate, Email, Submitted, Decided on, Decided by (name and role). Closed: adds Outcome (Rejected or Cancelled).
3. Approve: click Approve. A confirmation names the Candidate and email and states erasure is permanent; the button reads "Approve and erase". On success: "Approved. <name>'s account was erased." The Candidate's sessions end immediately and their community content is hidden; the rest of the erasure runs in the background.
4. Reject: click Reject. It acts at once with no confirmation and no reason: "Rejected <name>'s deletion request."
5. Errors: already decided: "This request was already decided. The list has been refreshed."; missing: "This request no longer exists."; approving your own request: "You cannot approve the deletion of your own account"; if erasure cannot be queued the approval fails, nothing is erased, and the request stays Pending ("We couldn't approve this request. Try again.").
6. On the Approved tab, the Candidate and Email columns show the name and email as they were before erasure.
7. Load error: "Failed to load deletion requests: <message>" with Retry. Empty Pending: "When a candidate asks to delete their account, the request appears here for review."

## Rules and limits

- Email code (sign-up, forgot password): 6 digits, 10 minutes, 5 wrong tries then the code is cleared and you must request a new one.
- Resend and forgot-password code sends share a limit of 3 per email per 15 minutes; each is also limited to 3 per minute.
- Sign-up: 3 successful attempts per email per 15 minutes. Sign-in: 10 requests per minute.
- Password reset token: 5 minutes, single use. Provider hand-off (Google, Apple, LinkedIn, Microsoft): 5 minutes.
- Password: at least 8 characters, 1 uppercase, 1 digit, 1 special character. The website accepts any symbol as special but the server only accepts `!@#$%^&*()_+-=[]{};':"\|,.<>/?`, so a password whose only special character is `~`, a backtick or a space can pass the page and then fail.
- Resend buttons wait 30 seconds on web and app.
- Session: you stay signed in up to 30 days; resetting or changing the password, or a security event, ends all sessions.
- Candidate mobile number: 8 to 15 digits, optional `+`; sign-up number must be verified before continuing.
- Secondary email code: 10 minutes; communication email must be verified; the sign-in email cannot be removed or chosen as a separate extra.
- You cannot disconnect a provider while you have no password.
- A disconnected provider cannot sign you in by email match until you reconnect it from Settings.
- Account deletion: Candidates only; one open request at a time; typed name must match; no grace period after approval; rejected or cancelled requests can be re-filed.
- Admin deletion queue: Admin cannot approve their own request.
- Languages: English, Japanese, Kannada, Tamil, Hindi, Telugu, Bengali; account language applies at sign-in only.
- The app refuses every non-Candidate account.

## Common problems

| Symptom | Why | What to do |
|---|---|---|
| "Invalid email, mobile number or password." | Wrong password, unknown email or number, or the account has no password (only Google/Apple/LinkedIn). A mobile number only works if it is verified on the account | Retry; if you only ever used a provider, use that provider or "Forgot password?" to set a password |
| "Verify your email before signing in." | Sign-up was never completed | Click "Resend verification code", enter the 6-digit code |
| "Your account is suspended. Contact support@paxi.ai." | Account is suspended or banned (time-limited suspensions lift on their own at next sign-in) | Contact support |
| "Your account was deleted. Ask your team administrator for a new invitation." | Account was erased | Ask for a new invite or register again (Candidates) |
| "Too many sign-in attempts. Wait and try again." or a throttle message | Request limit reached | Wait a minute |
| Code says invalid or expired | Wrong, older than 10 minutes, or 5 wrong tries used | Click Resend code and use the newest code; check spam |
| Rate-limit message on Resend / Forgot password | More than 3 codes in 15 minutes for that email | Wait 15 minutes |
| "Account exists - please log in" on mobile number step | That number is verified on an account with a verified email | Sign in instead |
| "Today's limit for sign-up codes is reached. Try again tomorrow." | Daily SMS cap reached platform-wide | Try again the next day (India time) |
| "Codes can't be sent to mobile numbers in this country." | Country not enabled for SMS codes | Use a number from a supported country or contact support |
| "This email is already registered with the {role} role." | Google email belongs to an account with a different role | Pick that role, or use another email |
| Google sign-in "did not load" | Blocker, firewall, network or the host is not allowed by Google | Check connection and browser shields, click retry; if on a new host contact support |
| "LinkedIn is disconnected for this account..." (or Google, Apple, Microsoft) | You disconnected that provider earlier | Sign in with email and password, then reconnect in Settings |
| "That LinkedIn account uses a different email address..." | LinkedIn's email is not a verified address on your HI Hub account | Click "Sign out of LinkedIn", then connect the matching account, or add and verify that email first (Candidates) |
| Disconnect button is disabled or says "Set a password before disconnecting..." | The provider is your only sign-in method | Click Set a password, finish it, then disconnect |
| "LinkedIn sign-in could not be verified..." / "Microsoft sign-in could not be verified..." | Callback opened in a different browser, or tab storage cleared | Start again from `/login` in one browser |
| "Your organisation has not approved HI Hub for Microsoft sign-in..." | Your company's Microsoft admin blocks the app | Ask your IT admin, or use another sign-in method |
| App: "This account is for employers and partners. Sign in on the HI Hub website." | The app is Candidate-only | Use the website |
| Password reset worked but app/other browser got signed out | A reset or change ends all sessions | Sign in again with the new password |
| Password rejected although it looks fine | Server accepts only listed special characters | Use one of `!@#$%^&*()_+-=[]{};':"\|,.<>/?` |
| Could not switch face | The call failed or the face is not allowed | Retry; if only one face is listed you cannot switch |
| No "Request account deletion" or communication email for Hirer/Vendor/Institution | These exist for Candidates only | Contact support for account changes |
| "Your last request was rejected" | Admin rejected deletion, no reason shown | Click "Request again" or contact support |
| "Email addresses did not load" / "Social logins could not be loaded." | Temporary load failure | Reload or click "Try again" |
