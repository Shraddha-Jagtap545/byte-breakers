# Byte Breakers – Learn Python by Playing

Byte Breakers is a gamified programming practice platform that runs in the browser. Learners solve Python
challenges, earn XP, rank up from **Bit** to **Byte Breaker**, collect badges and build a daily streak.

The aim of the project is to make practising coding feel like playing a game: instant feedback, small
wins and visible progress keep beginners motivated.

## Demo
<img width="1878" height="912" alt="image" src="https://github.com/user-attachments/assets/29fe7b47-e6b9-48d4-b5ee-ec992a5548de" />


## Features
- 9 Python challenges across 3 levels (Easy, Medium, Hard), each checked by automated test cases
- XP system with 5 ranks, 7 badges and a daily streak
- Optional hints (using one halves the XP earned for that challenge)
- Runs real Python directly in the browser, with no server needed
- Clear feedback: failed tests show the expected result and what the code returned, and errors and `print()` output are displayed
- Infinite loops are stopped after 5 seconds instead of freezing the page
- Progress and unfinished code are saved in the browser
- Keyboard friendly: **Tab** inserts 4 spaces and **Ctrl + Enter** runs the tests

## How it works
1. Each challenge (description, starter code, hint and test cases) is stored in `challenges.json`.
2. A Python script, `build_challenges.py`, checks every test against `reference_solutions.py` and confirms
   the starter code does not already pass. It then generates `challenges.js` for the website.
3. In the browser, the player's code runs with [Pyodide](https://pyodide.org) (Python compiled to
   WebAssembly) inside a Web Worker, and the function's results are compared with the expected values.
4. `app.js` handles XP, ranks, badges, streaks, saved progress and the interface.

## Tech stack
HTML, CSS, JavaScript, Python (Pyodide in the browser, plus a Python validation script)

## Limitations and future ideas
- Needs an internet connection to load the Python engine
- Progress is stored per browser, so there is no login or shared leaderboard yet
- Challenges are function-based; `input()`-style programs are not supported
- Ideas: more challenges, a leaderboard backed by a database, unlocking levels, a code editor with syntax highlighting
