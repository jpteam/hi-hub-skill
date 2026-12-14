# HI Hub skill

An agent skill that guides people through **HI Hub** (joinhihub.com) step by step. It works for candidates, hirers, vendors, institutions and admins. It also connects a hirer's AI tool to **HI Hub MCP** and uses it to build draft job posts.

The skill acts as an orchestrator:

1. It works out who you are and what you're trying to do.
2. It picks a route: a quick answer, a multi-step journey, connecting an AI tool, or doing the job-draft work through HI Hub MCP.
3. It walks you through each step with the real menu and button names.

## Works with

Claude Code · claude.ai · Claude Desktop · OpenAI Codex · GitHub Copilot (VS Code) · Cursor · Gemini CLI · OpenCode · and any other AI tool that reads Agent Skills (`SKILL.md`).

ChatGPT doesn't load skills. ChatGPT users can still connect HI Hub MCP (see below) and ask in their own words.

## Install

| Where | Command |
|---|---|
| Claude Code (you) | `npx hi-hub-skill` → `~/.claude/skills/hihub` |
| Claude Code (one project) | `npx hi-hub-skill --project` → `./.claude/skills/hihub` |
| Codex, Copilot, Cursor, Gemini CLI, OpenCode, any Agent Skills tool | `npx hi-hub-skill --dir <your tool's skills folder>/hihub`, e.g. `npx hi-hub-skill --dir ~/.agents/skills/hihub` |
| Several tools at once, from GitHub | `npx skills add jpteam/hi-hub-skill` |
| claude.ai / Claude Desktop | Download this repo as a ZIP (**Code → Download ZIP**), then upload it in **Settings → Capabilities → Skills** |
| With git | `git clone https://github.com/jpteam/hi-hub-skill ~/.claude/skills/hihub` |

Run the same `npx` command again to update. Add `--uninstall` to remove the skill. After installing, start a new session, then ask anything about HI Hub. In Claude Code you can also type `/hihub`.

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
