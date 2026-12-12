# Disney trip site

Static phone-first site for the family Orlando trip (17-27 Dec 2026), served by GitHub Pages at nsoni8882.github.io/disney-trip. Repo root = this folder (`site/`). Plain HTML/CSS/JS, no build, no dependencies.

## Files
- `index.html`, `styles.css`, `app.js`: the app. `data.js` is GENERATED from `../tools/gen.py` (inputs: `../tools/*.json`); edit the inputs, rerun `python3 gen.py` inside `tools/`, never hand-edit `data.js`.
- `config.js`: `MAPS_KEY` (empty until the owner makes a referrer-restricted key).
- Ride logs live in each phone's localStorage only.

## Rules from the owner (same as TradingView and Trading-Edge)
- Public repo: never put booking refs, flight locator, e-ticket numbers, surnames, or home address on the site.
- Every finished change: commit, `git push origin HEAD:main` (repo is on a detached HEAD), confirm `origin/main` equals `HEAD`. Bump the `?v=` stamp in `index.html` when `app.js`, `data.js`, `config.js` or `styles.css` change, only with this anchored command (a loose `v=` replace once broke the auto-update check): `sed -i '' -E "s/((app|data|config)\.js|styles\.css)\?v=[0-9]+/\1?v=$(date -u +%Y%m%d%H%M)/g" index.html`. Commit messages end with the Co-Authored-By line. Never commit `.DS_Store`.
- Skills: coding = `ponytail` + `karpathy-guidelines`. UI design = `unslop` + `impeccable`; motion/polish = `animate`, `emil-design-eng`, `break-ui`, `mobile-native`. Bug fix = `bug-echo:bug-echo` after the fix, before testing and committing; hard bugs = `diagnosing-bugs`. Search = `last30days` + `firecrawl` first. Say "Using X to Y" in one line.
- Bug order: reproduce in Playwright FIRST (say plainly if it cannot be reproduced), fix the root cause, run bug-echo (a grep is not bug-echo), re-verify, close the browser. Commit message needs `Echoes: <pattern scanned> -> <fixed, or none>`. Fix echoes and run tests without asking.
- Playwright: test on a throwaway copy (`d=$(mktemp -d); cp -R site/. $d; python3 -m http.server 4399 -d $d`), never the live site. Fit the real window (read `innerWidth/innerHeight` on `about:blank`, `browser_resize` to it). Also check a phone size (390x844). Call `browser_close` the moment testing ends, before the final reply. Delete `.playwright-mcp/` and saved screenshots, and stop the server you started.
- Hooks in `.claude/hooks` enforce this (commit blocked without bug-echo/Playwright proof). Never weaken them unless the owner asks.
- Quality over quantity; say plainly what is only partly verified. Output style: short, action first.
- Never state a transport or timing fact as certain unless it came from a Disney or Virgin source; mark estimates as "about".
