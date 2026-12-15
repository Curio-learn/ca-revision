"""Build content/caf304-bank-*.js from the per-subtopic Python sources.
Add a new subtopic by writing tools/bank_X_Y.py and listing it below."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
import bank_lib, mistakes  # noqa: F401  (registers mistake tags)
import bank_2_1, bank_2_2, bank_2_3  # noqa: F401
OUT = os.path.join(os.path.dirname(__file__), "..", "content", "caf304-bank.js")
bank_lib.emit(OUT, "MA", "CAF304 exam-style bank: 4-option MCQs, computed distractors, each wrong option tagged with a mistake")
from collections import Counter
c = Counter((x["src"], x["kind"]) for x in bank_lib.QUESTIONS)
ms = Counter(x["src"] for x in bank_lib.QUESTIONS if x["msteps"] >= 2)
pos = Counter(next(i for i, o in enumerate(x["opts"]) if o.get("ok")) for x in bank_lib.QUESTIONS)
print(len(bank_lib.QUESTIONS), "questions;", dict(c), "multi-step:", dict(ms), "correct letter spread:", {"ABCD"[k]: v for k, v in sorted(pos.items())})
