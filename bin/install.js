#!/usr/bin/env node
import { cpSync, existsSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { createInterface } from 'node:readline/promises'
import { fileURLToPath } from 'node:url'

const home = homedir()
const config = process.env.XDG_CONFIG_HOME || join(home, '.config')
const claudeHome = process.env.CLAUDE_CONFIG_DIR || join(home, '.claude')
const codexHome = process.env.CODEX_HOME || join(home, '.codex')

// reason: folders each tool reads skills from, as listed by github.com/vercel-labs/skills (src/agents/definitions.ts)
const AGENTS = [
  ['claude-code', 'Claude Code', join(claudeHome, 'skills'), [claudeHome]],
  ['codex', 'Codex', join(home, '.agents/skills'), [codexHome]],
  ['cursor', 'Cursor', join(home, '.cursor/skills'), [join(home, '.cursor')]],
  ['gemini-cli', 'Gemini CLI', join(home, '.gemini/skills'), [join(home, '.gemini')]],
  ['antigravity', 'Antigravity', join(home, '.gemini/config/skills'), ['antigravity', 'antigravity-ide', 'config'].map((d) => join(home, '.gemini', d))],
  ['github-copilot', 'GitHub Copilot', join(home, '.copilot/skills'), [join(home, '.copilot')]],
  ['opencode', 'OpenCode', join(config, 'opencode/skills'), [join(config, 'opencode')]],
  ['windsurf', 'Windsurf', join(home, '.codeium/windsurf/skills'), [join(home, '.codeium/windsurf')]],
  ['droid', 'Droid (Factory)', join(home, '.factory/skills'), [join(home, '.factory')]],
  ['cline', 'Cline', join(home, '.agents/skills'), [join(home, '.cline')]],
  ['amp', 'Amp', join(config, 'agents/skills'), [join(config, 'amp')]],
  ['kiro', 'Kiro', join(home, '.kiro/skills'), [join(home, '.kiro')]],
  ['goose', 'Goose', join(config, 'goose/skills'), [join(config, 'goose')]],
  ['roo', 'Roo Code', join(home, '.roo/skills'), [join(home, '.roo')]],
  ['qwen-code', 'Qwen Code', join(home, '.qwen/skills'), [join(home, '.qwen')]],
  ['continue', 'Continue', join(home, '.continue/skills'), [join(home, '.continue')]],
  ['augment', 'Augment', join(home, '.augment/skills'), [join(home, '.augment')]],
  ['trae', 'Trae', join(home, '.trae/skills'), [join(home, '.trae')]],
].map(([id, name, skills, markers]) => {
  const dest = join(skills, 'hihub')
  return { id, name, dest, found: markers.some(existsSync), installed: isHihubSkill(dest) }
})

const USAGE = `Install the HI Hub skill into your AI coding assistants.

  npx hi-hub-skill                      find your assistants and ask which to install into
  npx hi-hub-skill --yes                install into every assistant found, without asking
  npx hi-hub-skill --agent codex,cursor install into these (ids below)
  npx hi-hub-skill --project            install into this project (./.claude/skills and ./.agents/skills)
  npx hi-hub-skill --dir <path>         install into one folder of your choice
  add --uninstall to any of these to remove the skill instead

Assistant ids: ${AGENTS.map((a) => a.id).join(', ')}`

const args = process.argv.slice(2)
const has = (flag) => args.includes(flag)
const valueOf = (flag) => {
  const at = args.indexOf(flag)
  if (at === -1) return undefined
  if (!args[at + 1] || args[at + 1].startsWith('--')) fail(`${flag} needs a value.\n\n${USAGE}`)
  return args[at + 1]
}
function fail(message) {
  console.error(message)
  process.exit(1)
}
const tidy = (path) => (path.startsWith(home) ? '~' + path.slice(home.length) : path)

function isHihubSkill(dir) {
  const skill = join(dir, 'SKILL.md')
  return existsSync(skill) && /^name:\s*hihub\s*$/m.test(readFileSync(skill, 'utf8'))
}
const blocked = (dir) => existsSync(dir) && readdirSync(dir).length > 0 && !isHihubSkill(dir)

async function ask(question) {
  const rl = createInterface({ input: process.stdin, output: process.stdout })
  rl.on('SIGINT', () => rl.close())
  try {
    return (await rl.question(question)).trim().toLowerCase()
  } catch {
    fail('\nCancelled. Nothing was installed.')
  } finally {
    rl.close()
  }
}

async function chooseTargets() {
  const dir = valueOf('--dir')
  if (dir) return [{ name: 'your folder', dest: resolve(dir.replace(/^~(?=$|\/)/, home)) }]
  if (has('--project')) {
    return [
      { name: 'Claude Code (this project)', dest: resolve('.claude/skills/hihub') },
      { name: 'Codex, Cursor, Antigravity and others (this project)', dest: resolve('.agents/skills/hihub') },
    ]
  }
  const agentList = valueOf('--agent')
  if (agentList) {
    const ids = agentList.split(',').map((id) => id.trim())
    const unknown = ids.filter((id) => !AGENTS.some((a) => a.id === id))
    if (unknown.length) fail(`Unknown assistant: ${unknown.join(', ')}\n\n${USAGE}`)
    return AGENTS.filter((a) => ids.includes(a.id))
  }
  if (has('--uninstall')) return AGENTS.filter((a) => isHihubSkill(a.dest))

  const found = AGENTS.filter((a) => a.found)
  if (has('--yes') || has('-y') || !process.stdin.isTTY) {
    if (!found.length) fail(`No AI assistants found on this computer.\n\n${USAGE}`)
    return found
  }

  console.log('Which AI assistants should get the HI Hub skill?\n')
  AGENTS.forEach((a, i) =>
    console.log(`  ${String(i + 1).padStart(2)}. ${a.found ? '✓' : ' '} ${a.name}${a.found && a.installed ? '  (already installed)' : ''}`),
  )
  console.log('\n  ✓ = found on this computer. Picking one that is already installed updates it.')
  const answer = await ask(
    found.length
      ? '\nPress Enter for the ✓ ones, or type numbers (e.g. 1 3 5), or "all": '
      : '\nNone found. Type numbers (e.g. 1 3 5), or "all": ',
  )
  if (answer === '') return found
  if (answer === 'all') return AGENTS
  const picked = answer.split(/[\s,]+/).map(Number)
  if (picked.some((n) => !Number.isInteger(n) || n < 1 || n > AGENTS.length)) fail(`Use numbers from 1 to ${AGENTS.length}.`)
  return AGENTS.filter((_, i) => picked.includes(i + 1))
}

if (has('--help') || has('-h')) {
  console.log(USAGE)
  process.exit(0)
}

const targets = await chooseTargets()
if (!targets.length) fail('Nothing to do: no assistant was chosen or has the skill installed.')

const source = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const done = new Map()
let skipped = 0
for (const { name, dest } of targets) {
  if (done.has(dest)) {
    done.get(dest).names.push(name)
    continue
  }
  if (blocked(dest)) {
    console.error(`  ✗ ${name}: ${tidy(dest)} holds something that is not the hihub skill, so it was left alone.`)
    skipped++
    continue
  }
  const updated = isHihubSkill(dest)
  rmSync(dest, { recursive: true, force: true })
  if (!has('--uninstall')) {
    for (const entry of ['SKILL.md', 'references']) cpSync(join(source, entry), join(dest, entry), { recursive: true })
  }
  done.set(dest, { names: [name], updated })
}

for (const [dest, { names, updated }] of done) {
  const verb = has('--uninstall') ? 'Removed from' : updated ? 'Updated for' : 'Installed for'
  console.log(`  ✓ ${verb} ${names.join(' and ')}  (${tidy(dest)})`)
}
if (done.size && !has('--uninstall')) {
  console.log('\nStart a new session in your assistant, then ask anything about HI Hub. In Claude Code you can also type /hihub.')
}
if (skipped) process.exit(1)
