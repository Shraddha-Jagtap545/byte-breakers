# Byte Breakers – Learn Python by Playing

A gamified coding platform that runs in the browser. Solve Python challenges, earn XP, rank up from
**Bit** to **Byte Breaker**, collect badges and keep a daily streak. Your Python code runs directly on the
page (no server needed) using [Pyodide](https://pyodide.org), so it can be hosted for free on GitHub Pages.

## Demo
Live site: _add your GitHub Pages link here_  
Screenshot: _add `screenshot.png` here_

## Features
- 9 challenges across 3 levels (Easy, Medium, Hard), each checked by automated test cases
- XP system, 5 ranks, 7 badges and a daily streak
- Optional hints (using one halves the XP for that challenge)
- Real Python execution in a Web Worker, so an infinite loop is stopped after 5 seconds instead of freezing the page
- Clear feedback: failed tests show the expected value and what your code returned; errors and `print()` output are shown
- Progress and unfinished code are saved in the browser (localStorage)
- Keyboard friendly: **Tab** inserts 4 spaces, **Ctrl + Enter** runs the tests

## How it works
```
challenges.json ──► build_challenges.py ──► challenges.js ──► index.html + app.js
 (questions + tests)   (validates every test      (loaded by the page)       │
                        against reference_solutions.py)                      ▼
                                                              runner.js ─► Web Worker ─► Pyodide (Python)
```
1. `challenges.json` holds each challenge: description, starter code, hint and test cases.
2. `build_challenges.py` (Python) runs every test against `reference_solutions.py`, checks that the starter code
   does not already pass, and then writes `challenges.js`.
3. In the browser, `runner.js` runs the player's code with Pyodide inside a Web Worker and compares the
   function's results with the expected values.
4. `app.js` handles XP, ranks, badges, streaks, saved progress and the interface.

## Run locally
1. Open `index.html` in a browser (internet is needed to download the Python engine the first time).
2. Or, for a local server: `python -m http.server 8000`, then open http://localhost:8000

## Add your own challenge
1. Add an entry to `challenges.json` (copy an existing one) and a matching function to `reference_solutions.py`.
2. Run `python build_challenges.py`. It reports any wrong test before you publish.
3. Commit `challenges.json`, `reference_solutions.py` and the regenerated `challenges.js`.

## Deploy on GitHub Pages
Repo **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save**.
After a minute your site is live at `https://<your-username>.github.io/<repo-name>/`.

## Limitations and ideas
- Needs an internet connection to load Pyodide from a CDN.
- Progress is stored per browser, so there is no login or shared leaderboard yet.
- Challenges are function-based; input()-style programs are not supported.
- Ideas: more challenges, a leaderboard backed by a database, unlocking levels, a code editor with syntax highlighting.

## Tech stack
HTML, CSS, JavaScript, Python (Pyodide in the browser, plus a Python build/validation script)
