# harborview-site

The static site of Harborview Clinic (four pages in `site/`, no build step, plain HTML and CSS). Last month a form change shipped with the validation removed and nobody noticed for a week; the marketing team edits the pages by hand.

- `site/`: the pages, deployed to GitHub Pages from `main`.
- `tests/smoke.spec.js`: the Playwright smoke tests (added in this task).
- `scripts/snapshot.mjs`: captures full-page screenshots of the live site (a teammate's script).
- `screenshots/`: refreshed nightly from the live site and shown below.

## Live site, captured nightly

![Home](screenshots/home.png)
![Services](screenshots/services.png)
![Book an appointment](screenshots/book.png)

Smoke tests run in CI on every pull request and push; the live site is captured nightly.
