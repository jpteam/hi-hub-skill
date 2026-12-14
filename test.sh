#!/bin/sh
set -eu
cd "$(dirname "$0")"
T="$PWD/.t"
rm -rf "$T"
trap 'rm -rf "$T"' EXIT
run() { env -u XDG_CONFIG_HOME -u CLAUDE_CONFIG_DIR -u CODEX_HOME HOME="$T/home" node bin/install.js "$@" </dev/null; }

mkdir -p "$T/home/.cursor" "$T/home/.codex"
run
test -f "$T/home/.cursor/skills/hihub/SKILL.md"
test -f "$T/home/.agents/skills/hihub/SKILL.md"
test ! -e "$T/home/.claude"

run --agent claude-code,cline
test -f "$T/home/.claude/skills/hihub/references/guides/09-timesheets.md"

node bin/install.js --dir "$T/custom/hihub"
node bin/install.js --dir "$T/custom/hihub"
if node bin/install.js --dir "$T/custom" 2>/dev/null; then echo "overwrote a folder that is not the skill"; exit 1; fi

run --uninstall
test ! -e "$T/home/.cursor/skills/hihub"
test ! -e "$T/home/.agents/skills/hihub"
test ! -e "$T/home/.claude/skills/hihub"
echo "ok"
