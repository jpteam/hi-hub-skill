#!/usr/bin/env node
import { cpSync, existsSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const USAGE = `Install the HI Hub skill for Claude Code, Codex, Copilot, Cursor, Gemini CLI or any Agent Skills tool.

  npx hi-hub-skill               install for you (~/.claude/skills/hihub)
  npx hi-hub-skill --project     install for this project (./.claude/skills/hihub)
  npx hi-hub-skill --dir <path>  install into any tool's skills folder (e.g. ~/.agents/skills/hihub)
  add --uninstall to remove it from that place instead`

const args = process.argv.slice(2)
const has = (flag) => args.includes(flag)
const fail = (message) => {
  console.error(message)
  process.exit(1)
}

if (has('--help') || has('-h')) {
  console.log(USAGE)
  process.exit(0)
}

const dirAt = args.indexOf('--dir')
if (dirAt !== -1 && !args[dirAt + 1]) fail('--dir needs a path.\n\n' + USAGE)

const dest =
  dirAt !== -1
    ? resolve(args[dirAt + 1].replace(/^~(?=$|\/)/, homedir()))
    : has('--project')
      ? resolve('.claude/skills/hihub')
      : join(homedir(), '.claude/skills/hihub')

const isHihubSkill = (dir) => {
  const skill = join(dir, 'SKILL.md')
  return existsSync(skill) && /^name:\s*hihub\s*$/m.test(readFileSync(skill, 'utf8'))
}

if (existsSync(dest) && readdirSync(dest).length > 0 && !isHihubSkill(dest)) {
  fail(`${dest} already holds something that is not the hihub skill. Nothing was changed; pick another --dir.`)
}

if (has('--uninstall')) {
  rmSync(dest, { recursive: true, force: true })
  console.log(`Removed the hihub skill from ${dest}`)
  process.exit(0)
}

const source = resolve(dirname(fileURLToPath(import.meta.url)), '..')
rmSync(dest, { recursive: true, force: true })
for (const entry of ['SKILL.md', 'references']) {
  cpSync(join(source, entry), join(dest, entry), { recursive: true })
}
console.log(`Installed the hihub skill to ${dest}
Start a new Claude Code session, then ask anything about HI Hub or type /hihub.`)
