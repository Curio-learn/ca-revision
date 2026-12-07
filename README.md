# CA Foundations Revision

A study app for CA ANZ Foundations, one course at a time, all in one app. It runs entirely in the browser: no accounts and no server. Progress is stored in the browser's localStorage (use Progress → Copy/Paste progress to move it between devices).

Live: https://curio-learn.github.io/ca-revision/

## Courses
| Code | Subject | Status |
|---|---|---|
| CAF304 | Management Accounting | Live: all 5 topics |
| CAF302 | Financial Reporting | Next (from mid-Jan 2027) |
| CAF306 | Tax and Business Law | Planned |
| CAF303 | Audit and Governance | Planned |

## What's in each course
- **Concept check**: multiple-choice questions written from the CA ANZ readings, tagged by subtopic and difficulty.
- **Calculations**: templates that generate new numbers every time. Each wrong option is a computed trap with an explanation.
- **Course cards** (lists to recall) and **Glossary**.
- **Mock exam**: the same format as the real paper (CAF304: 50 multiple-choice questions in 3 hours, equal share per topic, about 40% calculations), marked at the end against the 60% pass mark and the 80% booking gate.
- Spaced review, weak-topic drill, saved items and "Copy for Claude".

## Structure
- `index.html`: the engine (shared by all courses).
- `content/<course>-*.js`: one set of files per course. They call `C()` (concept MCQ), `N()` (calculation template), `G()` (glossary), `K()` (course card) after setting `SUBJ`.
- Adding a course: write its content files, add `<script>` tags in `index.html`, add it to `SUBJECTS` with `active: true`, and add the files to `CONTENT` in `sw.js`.

## Deploying a change
1. Edit `index.html` or the content files.
2. Bump `VERSION` in `sw.js` and the `?v=N` query on the content scripts, `sw.js`, the manifest and the icons, so installed phones fetch the new version.

Self-study material written from the CA ANZ readings, not official CA ANZ content. Where CA ANZ materials differ, they win.
