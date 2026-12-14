# HI Hub Guide for AI assistants

This adds step-by-step help with [HI Hub](https://joinhihub.com) to your AI assistants. One command installs it into Claude Code, Codex, Cursor, Gemini CLI, Antigravity, Copilot and more.

Ask a question in your own words, such as "I just signed up as a hirer, what do I do next?" or "How do I submit my timesheet?". The assistant figures out what you need and walks you through it, one step at a time, using the real menu and button names in HI Hub.

## What it can help you with

- **Candidates:** signing up, onboarding, your profile and HI Score, skill tests, finding and applying for jobs, AI interviews, offers, timesheets, and getting paid.
- **Hirers:** setting up your company, plans and billing, posting jobs, your hiring pipeline, tests and AI interviews, offers, timesheets, and invoices. Your assistant can also **write draft job posts for you**: see [Let your AI write job posts](#let-your-ai-write-job-posts-hirers).
- **Recruitment agencies (vendors):** representing candidates, approving applications, signing offers, timesheets, and invoices.
- **Colleges (institutions):** programs and batches, inviting students, and tracking placements.
- **Everyone:** courses and certificates, community, events, notifications, and fixing errors.

## Install

One command for every AI coding assistant on your computer:

```bash
npx hi-hub-skill
```

It finds the assistants you have, marks the ones that already have the skill, and asks which ones to install into (picking an installed one updates it):

```
Which AI assistants should get the HI Hub skill?

   1. ✓ Claude Code  (already installed)
   2. ✓ Codex
   3. ✓ Cursor
   4.   Gemini CLI
   5.   Antigravity
   ...
Press Enter for the ✓ ones, or type numbers (e.g. 1 3 5), or "all":
```

Works with Claude Code, Codex, Cursor, Gemini CLI, Antigravity, GitHub Copilot, OpenCode, Windsurf, Droid (Factory), Cline, Amp, Kiro, Goose, Roo Code, Qwen Code, Continue, Augment and Trae.

This needs [Node.js](https://nodejs.org) 18 or newer. If your terminal says `npx: command not found`, install Node.js first.

**Other ways to install**

| You want to… | Run |
|---|---|
| Skip the question and install into every assistant found | `npx hi-hub-skill --yes` |
| Pick assistants by name | `npx hi-hub-skill --agent codex,cursor` |
| Install into the current project only | `npx hi-hub-skill --project` |
| Install into a folder of your choice | `npx hi-hub-skill --dir <path>` |
| See every option and assistant name | `npx hi-hub-skill --help` |

### Claude (claude.ai or the Claude desktop app)

1. On this page, click **Code → Download ZIP**.
2. In Claude, open **Settings → Capabilities**, find **Skills**, and upload the ZIP.

### ChatGPT

ChatGPT can't load skills. Hirers can still connect ChatGPT to HI Hub so it can write job posts: see [Let your AI write job posts](#let-your-ai-write-job-posts-hirers).

## Use it

1. Start a **new** chat or session after installing.
2. Ask about HI Hub in your own words. For example:
   - "I'm a candidate. How do I get my first offer on HI Hub?"
   - "My technical skill test won't start. What's wrong?"
   - "When do I get paid for my approved timesheet?"
   - "How do I add my team to our HI Hub company account?"
   - "Walk me through posting my first job on HI Hub."
3. In Claude Code you can also type `/hihub` to start the guide.

For a bigger goal, the assistant shows a short checklist of the steps, then guides you through one step at a time. It tells you which steps only you can do yourself, such as paying, signing an offer, or publishing a job.

## Let your AI write job posts (hirers)

HI Hub MCP connects your AI tool to your HI Hub account. Your assistant can then draft a complete job post for you: the details, skills, a test and an AI interview.

**Before you start:**
- You need a **hirer** account.
- An owner or admin of your company must turn on **Allow AI tool connections** in **Settings → Connected apps**.
- Your plan must include **Jobs**.

**Connect:**
1. In HI Hub, open **Settings → Connected apps** and click **Copy MCP URL**.
2. Pick your AI tool's tab on that page and follow its steps. For example, in Claude Code:
   ```bash
   claude mcp add --transport http hihub --scope user '<paste the MCP URL>'
   claude mcp login hihub
   ```
3. Your browser opens HI Hub. Sign in, check what the tool is allowed to do, and click **Allow**.

**Then ask**, for example: *"Create a job for a Junior Data Analyst in Chennai, 4 lakh a year, 1 year of experience, with an MCQ test and an AI interview."*

**What it can't do:**
- **It only creates drafts.** Your AI can't publish, close or delete a job. You review each draft and publish it yourself in HI Hub.
- **It can't see your candidates** or their applications.
- **You can stop it at any time.** Click **Revoke** in **Settings → Connected apps**, and the connection ends straight away.

## Update or remove

```bash
npx hi-hub-skill@latest               # update: run the install again
npx hi-hub-skill --uninstall          # remove it from every assistant that has it
```

To remove it from only some assistants, add `--agent`, for example `npx hi-hub-skill --uninstall --agent cursor`. If you installed with `--project` or `--dir`, add that option too.

## Troubleshooting

| Problem | Fix |
|---|---|
| The assistant doesn't seem to know about HI Hub | Start a new session after installing, and mention "HI Hub" in your question. In Claude Code, type `/hihub`. |
| `npx: command not found` | Install [Node.js](https://nodejs.org) 18 or newer, then try again. |
| The installer says a folder "holds something that is not the hihub skill" | That folder already has other files, so the installer left it alone. Pick a different folder with `--dir`. |
| HI Hub says AI connections are off | Ask an owner or admin of your company to turn on **Allow AI tool connections** in **Settings → Connected apps**. |
| A problem with your HI Hub account itself | Contact HI Hub support at support@joinhihub.com. |

## Privacy

The skill is a set of guides saved on your computer, and it sends nothing anywhere. Your AI assistant reads the guides to answer you.

HI Hub MCP, if you connect it, only lets your assistant read and edit your job **drafts**, and only after you click **Allow**. You can revoke that access at any time.

## Found a mistake?

HI Hub changes over time. If a step or button name doesn't match what you see, please [open an issue](https://github.com/jpteam/hi-hub-skill/issues).
