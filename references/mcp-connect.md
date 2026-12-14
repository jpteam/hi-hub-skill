# Connecting an AI tool to HI Hub MCP

## Before you start

All of these must be true, or the connection is refused:

- The person signs in as a **hirer**. If the account also has a vendor face, switch to the hirer face. Candidates, vendors, institutions and admins cannot connect.
- An **owner or admin** of the organization has turned on **Allow AI tool connections** in **Settings → Connected apps → Organization**. While it's off, the page shows no MCP URL and no steps.
- The organization's plan includes the **Jobs** module. HI Hub MCP itself is free.
- HI Hub has MCP switched on for the platform (admins control this).

## Get the MCP URL

In HI Hub, go to **Settings → Connected apps**. The first card, **Connect an AI tool**, has a **Copy MCP URL** button and a tab for each AI tool, with the URL already filled in. This is the reliable source for every environment.

- Team dev environment: `https://dev-mcp.joinhihub.com/mcp`, used with the web app at `https://dev.joinhihub.com`.
- Don't guess any other host. If the card says the URL isn't set up yet, that environment has no MCP yet.

## Steps for each tool

Replace `<MCP URL>` with the copied URL. The server name is always `hihub`.

### Claude (claude.ai and Claude Desktop)
1. Open **Customize → Connectors**.
2. Click **+ Add**, then **Add custom connector**.
3. Paste the MCP URL and click **Continue**.
4. Under **Sign-in method**, keep **OAuth** and click **Add**.
5. Click **Connect** if Claude shows it.

This works on every Claude plan. The Free plan allows one custom connector. On Team or Enterprise, an owner first adds the connector in **Organization settings → Connectors**.

### ChatGPT
1. On chatgpt.com, open **Plugins**.
2. Click **+**, then **Add custom MCP server**.
3. Name it **HI Hub** and paste the MCP URL under **Connection**.
4. Choose **OAuth** for authentication.
5. Tick **I understand and want to continue**, then click **Create as a plugin**.
6. Install the plugin.

This works on ChatGPT Business, Enterprise and Edu, on the web. On Business, only a workspace owner or admin can add it. On Pro, the tool can only read. To use it, type `@`, pick **HI Hub**, then ask.

### Claude Code
Paste in a terminal and press Enter:
```bash
claude mcp add --transport http hihub --scope user '<MCP URL>'
claude mcp login hihub
```
Inside a Claude Code session, `/mcp` → **hihub** → **Authenticate** does the same sign-in.

### Codex CLI
```bash
codex mcp add hihub --url '<MCP URL>'
```
This signs in during the add. If no browser opens, run `codex mcp login hihub`. Writing a test or interview questions can take about a minute, and Codex stops tool calls after 60 seconds by default. To avoid that, raise `tool_timeout_sec` for `hihub` in `~/.codex/config.toml`, for example under `[mcp_servers.hihub]`, set `tool_timeout_sec = 180`.

### VS Code (needs GitHub Copilot)
Click **Install in VS Code** on the Connected apps card and confirm. If the `code` command is set up, you can run this instead:
```bash
code --add-mcp '{"name":"hihub","type":"http","url":"<MCP URL>"}'
```
Then open Copilot Chat. VS Code asks you to sign in to HI Hub the first time Copilot uses it.

### Grok Build (Cursor)
Click **Add to Grok Build** on the Connected apps card and confirm. Or add this to `~/.cursor/mcp.json`. If the file already exists, add only the `hihub` entry under `mcpServers`:
```json
{
  "mcpServers": {
    "hihub": { "url": "<MCP URL>" }
  }
}
```
It asks you to sign in to HI Hub the first time it uses the server.

## What happens at sign-in (the consent page)

The tool opens HI Hub in the browser at `/connect/authorize`:
1. Sign in if needed, as a hirer.
2. The page names the AI tool, your organization, what the tool can do, and what it cannot do (publish a job, change a posted job, see candidates). An app that registered itself without a verified domain is labeled **Unverified app**.
3. **Everything** is selected by default. **Customize** lets you grant less. **Read your job drafts** is always included.
4. Click **Allow**. "You can close this tab" appears, and you return to the tool. **Cancel** refuses the connection.

The four permissions:

| Permission | Shown as | Lets the tool |
|---|---|---|
| `jobs:read` | Read your job drafts | Read drafts, rounds and tests, and look up skills, languages, degrees, locations and organizations |
| `jobs:write` | Edit job drafts | Create drafts and change fields, rounds and screening rules |
| `assessments:write` | Write test papers | Create, edit and remove tests on drafts |
| `interviews:write` | Set up AI interviews | Configure the AI interview and write its questions |

If you leave a permission out, tools that need it fail with `MCP_SCOPE_INSUFFICIENT`. Reconnect to grant it.

## Personal access tokens (tools without browser sign-in)

For scripts or tools that can't open a browser:
1. Go to **Settings → Connected apps → Personal access tokens → Create token**.
2. Enter a name, choose the permissions and pick an expiry (7 or 30 days at most).
3. Copy the token, which starts with `hhp_`. HI Hub shows it **once**.
4. The tool sends it as the header `Authorization: Bearer <token>`. For example, in Claude Code:
   ```bash
   claude mcp add --transport http hihub '<MCP URL>' --header "Authorization: Bearer hhp_..."
   ```

Treat the token like a password. Keep it in the tool's config or an environment variable, not in a chat message. Tokens can't be refreshed. Create a new one when the old one expires.

## Managing connections

**Settings → Connected apps → AI tools** lists each connection with the tool name, its permissions, when it was last used and its status, plus a **Revoke** button. Revoking takes effect on the tool's next call and does not sign you out of the web app. Revoked connections stay listed for 30 days with the reason.

Owners and admins also see **Every member's AI tools** and can revoke any connection. Turning **Allow AI tool connections** off stops every connection and token in the organization immediately. Turning it back on does **not** restore them, so everyone reconnects.

**What ends a connection on its own:**
- a password change or reset
- being removed from the organization
- account or organization suspension
- the organization switch being turned off
- a security sign-out after suspicious session reuse
- an expired token: refresh tokens last 30 days, and personal tokens until their expiry

Signing out of the web app does **not** end connections. A revoked connection never comes back. Connect again.

## Troubleshooting connections

| Symptom | Cause | Fix |
|---|---|---|
| Consent page: AI connections are off | The organization switch is off | An owner or admin turns on **Allow AI tool connections** in Settings → Connected apps |
| Consent page: not a hirer / platform admin | Wrong account type | Sign out and sign in with a hirer account |
| Consent page: on the vendor face | Wrong face | Click **Switch to hirer**, then **Allow** |
| Consent page: request expired or already answered | The link is single-use and expires in minutes | Start the connection again from the tool |
| Consent page: HI Hub MCP is switched off | Platform flag off | Ask HI Hub support |
| Connected apps shows no MCP URL | The switch is off, or the environment has no MCP | See the first row, or ask HI Hub |
| 401 / `MCP_CONNECTION_REVOKED` | Revoked, expired, or the password changed | Reconnect (`claude mcp login hihub`, or reconnect in the tool's connector settings) |
| 403 `MCP_NOT_A_HIRER` | The account lost hirer access | Check the account and face |
| 403 `MCP_AI_CONNECTIONS_OFF` | The switch was turned off | An owner or admin turns it on, then everyone reconnects |
| 403 `MODULE_LOCKED` | The plan lacks the Jobs module | Settings → Plan & billing |
| 403 `AUTH_ACCOUNT_SUSPENDED` | The organization is suspended | Contact HI Hub |
| 429 | Rate limit: 60 calls/min per connection, 300/min per organization, 30 test-writing calls/hour per organization | Wait for `Retry-After`, then continue |
| 503 | MCP switched off for the platform, or a server misconfiguration | Try later, or tell HI Hub |
| Tool times out after ~60s (Codex) | Test-writing takes about a minute | Raise `tool_timeout_sec` (see Codex above) |
| Browser never opens during sign-in | The tool can't open a browser | Run the tool's login command (`codex mcp login hihub`, `claude mcp login hihub`), or use a personal access token |
