# HI Hub skill

An agent skill that guides people through **HI Hub** (joinhihub.com) step by step. It works for candidates, hirers, vendors, institutions and admins. It also connects a hirer's AI tool to **HI Hub MCP** and uses it to build draft job posts.

The skill acts as an orchestrator:

1. It works out who you are and what you're trying to do.
2. It picks a route: a quick answer, a multi-step journey, connecting an AI tool, or doing the job-draft work through HI Hub MCP.
3. It walks you through each step with the real menu and button names.

## Install

**Claude Code (npm)**
```bash
npx hi-hub-skill               # for you: ~/.claude/skills/hihub
npx hi-hub-skill --project     # for one project: ./.claude/skills/hihub
npx hi-hub-skill --dir <path>  # any other skills folder, e.g. ~/.codex/skills/hihub
```
Run it again to update. Add `--uninstall` to remove the skill. Then start a new session, and ask anything about HI Hub or type `/hihub`.

**Claude Code (git)**
```bash
git clone https://github.com/jpteam/hi-hub-skill ~/.claude/skills/hihub
```

**claude.ai / Claude Desktop**
Zip this folder, then upload the zip in **Settings → Capabilities → Skills**.

## Connect HI Hub MCP (hirers)

In HI Hub, open **Settings → Connected apps**, copy the MCP URL, and follow the tab for your tool. For Claude Code:
```bash
claude mcp add --transport http hihub --scope user '<MCP URL>'
claude mcp login hihub
```
`references/mcp-connect.md` has the steps for every tool.

## What's inside

| File | What it covers |
|---|---|
| `SKILL.md` | How the guide runs a conversation, the topic map, and the HI Hub MCP operator rules |
| `references/journeys.md` | End-to-end paths for each role (first hire, first offer, getting paid, …) |
| `references/platform.md` | Overview: roles, portals, the hiring lifecycle, glossary |
| `references/guides/*.md` | One user guide per area of HI Hub |
| `references/mcp-connect.md` | Connecting each AI tool, consent, tokens, revoking, connection errors |
| `references/mcp-tools.md` | The 25 MCP tools, recipes, tool errors |

The content is written from the HI Hub product spec (`docs/release-v2.4.0/product-spec/` in the `hi-hub` repo). When the product changes, update the matching guide.
