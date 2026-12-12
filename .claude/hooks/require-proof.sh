#!/bin/bash
# Blocks a git commit unless this session's transcript PROVES the owner's checks were done (owner rule, 2026-11-17):
#  1. bug-fix commit (message mentions fix/bug) -> the bug-echo skill must have been invoked this session.
#  2. any change to the site UI           -> Playwright must have been used AND the browser closed this session.
# Reads the hook JSON on stdin: tool_input.command and transcript_path.
in=$(cat)
cmd=$(echo "$in" | jq -r '.tool_input.command // ""')
tr=$(echo "$in" | jq -r '.transcript_path // ""')
echo "$cmd" | grep -Eq '(^|[;&|[:space:]])git([[:space:]]+-C[[:space:]]+[^[:space:]]+)?[[:space:]]+commit' || exit 0
[ -f "$tr" ] || { echo "Blocked: cannot read the session transcript to check bug-echo / Playwright were run." >&2; exit 2; }
root="${CLAUDE_PROJECT_DIR:-.}"
msgs=""
# Proof must be FRESH: after the last commit this session pushed ("HEAD -> main" in the push output), so one bug-echo run
# or one Playwright session early on cannot cover every later fix.
base=$(grep -nE 'To https://github\.com[^"]*[0-9a-f]{7,}\.\.[0-9a-f]{7,} +HEAD -> main' "$tr" | tail -1 | cut -d: -f1); base=${base:-0}
since() { local n; n=$(grep -nE "$1" "$tr" | tail -1 | cut -d: -f1); [ "${n:-0}" -gt "$base" ]; }
if echo "$cmd" | grep -Eiq '\b(fix|fixes|fixed|bug|bugs)\b' && ! echo "$cmd" | grep -Eq 'bug-echo:'; then
  since '"skill": ?"bug-echo:bug-echo"' || msgs="$msgs\n- Bug-fix commit but the bug-echo skill was not invoked since the last commit (each fix needs its own run, without asking the owner). Run the Skill 'bug-echo:bug-echo' (a grep is not a substitute), fix the real echoes, then commit."
fi
if git -C "$root" status --porcelain 2>/dev/null | awk '{print $NF}' | grep -Eq '(^|/)(app\.js|styles\.css|index\.html|data\.js)$'; then
  { since 'browser_(navigate|run_code)' && since '"name": ?"mcp__plugin_playwright_playwright__browser_close"'; } || msgs="$msgs\n- the site (app.js, styles.css, index.html, data.js) changed but Playwright was not used and closed since the last commit. Test on a throwaway copy (python3 -m http.server 4399 from a mktemp -d copy of site/), reproduce the bug BEFORE fixing, screenshot-check after, browser_close, then commit."
fi
[ -z "$msgs" ] && exit 0
printf "Blocked by the owner's rules:%b\n" "$msgs" >&2
exit 2
