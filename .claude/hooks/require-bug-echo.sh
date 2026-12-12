#!/bin/bash
# Blocks a bug-fix commit that has no record of the bug-echo scan (project rule: every bug fix includes its echoes).
# A commit counts as a bug fix when its command mentions fix/fixes/fixed/bug. It passes when the message has a line
# starting "Echoes:" (what was scanned -> what was fixed, or "none"), or when it is itself a "bug-echo:" commit.
cmd=$(jq -r '.tool_input.command // ""')
echo "$cmd" | grep -Eq '(^|[;&|[:space:]])git([[:space:]]+-C[[:space:]]+[^[:space:]]+)?[[:space:]]+commit' || exit 0
echo "$cmd" | grep -Eiq '\b(fix|fixes|fixed|bug|bugs)\b' || exit 0
echo "$cmd" | grep -Eq '(^|[^[:alnum:]])Echoes:' && exit 0
echo "$cmd" | grep -Eq 'bug-echo:' && exit 0
echo "Blocked: this looks like a bug-fix commit with no bug-echo record. Run /bug-echo:bug-echo for the fix (or an equivalent scan of app.js, data.js, styles.css), fix the real echoes, then add a line to the commit message: 'Echoes: <pattern scanned> -> <what was fixed, or none>'." >&2
exit 2
