# Working on this repo

- Make changes directly on `master` and push to `master`. Do not create feature branches.
- The Cloudflare Pages project `asl-trainer` is connected to this repo: every push to
  `master` deploys to https://asl-trainer.pages.dev automatically. No build step.

# Layout

- `index.html` is the whole app (HTML, CSS, JS). Both word lists are embedded in it:
  `DEFAULT_CSV_INLINE` (category,word,video) and `TOP1000_CSV`, which is stored in
  frequency order (most common first).
- `functions/api/` holds Cloudflare Pages Functions that sync learner progress through a
  KV namespace bound as `PROGRESS`. Without them (e.g. opening the file locally) the app
  falls back to browser storage.
- `LifePrintWordList.csv` is a lookup library of sign videos (`url, gloss`), not loaded by
  the app. Use it to find a video when adding a word.
