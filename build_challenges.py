"""Validate challenges.json against the reference solutions, then write challenges.js.

Run:  python build_challenges.py
The website (index.html) loads challenges.js, so run this after editing challenges.json.
"""
import json
import sys
from pathlib import Path

import reference_solutions as ref

ROOT = Path(__file__).parent
REQUIRED = {"id", "level", "xp", "title", "fn", "description", "starter", "hint", "tests"}


def run_case(fn, case):
    got = json.loads(json.dumps(fn(*case["args"])))
    return got == case["expected"]


def main():
    challenges = json.loads((ROOT / "challenges.json").read_text(encoding="utf-8"))
    problems = []
    ids = set()

    for ch in challenges:
        missing = REQUIRED - ch.keys()
        if missing:
            problems.append(f"{ch.get('id', '?')}: missing fields {sorted(missing)}")
            continue
        if ch["id"] in ids:
            problems.append(f"{ch['id']}: duplicate id")
        ids.add(ch["id"])

        fn = getattr(ref, ch["fn"], None)
        if fn is None:
            problems.append(f"{ch['id']}: no reference solution named {ch['fn']}")
            continue
        for i, case in enumerate(ch["tests"], start=1):
            if not run_case(fn, case):
                problems.append(f"{ch['id']}: reference solution fails test {i}")

        # The starter code must NOT already pass, otherwise the challenge is free XP.
        namespace = {}
        exec(ch["starter"], namespace)
        starter_fn = namespace[ch["fn"]]
        if all(run_case(starter_fn, c) for c in ch["tests"]):
            problems.append(f"{ch['id']}: starter code already passes every test")

    if problems:
        print("Problems found:")
        for p in problems:
            print(" -", p)
        sys.exit(1)

    js = "window.CHALLENGES = " + json.dumps(challenges, indent=2) + ";\n"
    (ROOT / "challenges.js").write_text(js, encoding="utf-8")
    print(f"OK: {len(challenges)} challenges validated, challenges.js written.")


if __name__ == "__main__":
    main()
