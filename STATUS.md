# STATUS: free-author-resource-directory

## What was built

A static, filterable directory of 37 genuinely free tools and media sources for authors,
podcasters, and content creators. Each entry records the provider, category, what the tool does,
what the free tier includes, and whether commercial use is allowed or needs a terms check.

Files:

- `index.html` - page shell, search box, category chips, commercial-use filter
- `assets/styles.css` - responsive styling, light/dark aware, no external fonts
- `assets/app.js` - client-side search and filtering, accessible pressed states
- `assets/resources.js` - generated bundle so the page works when opened from disk
- `data/resources.json` - single source of truth for all 37 entries
- `scripts/build.js` - regenerates the bundle and stamps the checked date
- `scripts/check-links.js` - probes every URL, separates dead links from bot-blocked ones
- `tests/verify.test.js` - 7 offline integrity tests
- `README.md` - usage, field reference, maintenance routine
- `idea.md` - idea note with VERDICT: BUILD
- `LICENSE` - MIT, Copyright (c) 2026 Asdale Dynamics, LLC

### Why this repo exists

The Cline lab created this repository on 2026-12-04 and the push never delivered content, leaving
an empty repository. This build fills that same repository with the project its description
promised, instead of deleting the entry or leaving a blank stub.

## How to run it

```bash
# no install needed
# open index.html directly in a browser, or:
python -m http.server 8765
# then visit http://127.0.0.1:8765/

# rebuild the browser bundle after editing data/resources.json
node scripts/build.js

# offline tests
npm test

# live URL probe (network)
npm run check:links
```

## Verification results

- `npm test`: 7/7 tests pass offline - schema and field lengths, https-only URLs, unique names
  and URLs, all nine categories represented, both commercial-use flags used, bundle matches the
  JSON data exactly, HTML loads the bundle and exposes labelled controls with a live region.
- `node scripts/check-links.js`: 37 URLs probed, 0 failed. 32 answered 200. 5 block automated
  clients by design (Claude, Le Chat, Canva, Unsplash, Openverse) and were each confirmed loading
  in a real browser session on 2026-12-05, including page titles.
- Rendered check in a real browser: page loads with no console errors, shows "37 of 37 resources
  shown", 10 category chips (All plus nine), 38 links.
- Interaction check: selecting "Audio, narration & podcasting" reduces the list to 4 of 37 and
  sets the pressed state on that chip only.

## Known gaps

- **Free tiers change.** The directory is a dated snapshot. The bundle carries the checked date;
  `npm run check:links` catches dead links but cannot detect a quiet downgrade of a free tier.
  Re-reading pricing pages is a manual monthly job, documented in the README.
- **Licence notes are summaries, not legal advice.** Where the answer depends on model terms or
  per-asset licences, the entry says "Check terms" and points at the provider's page.
- **No automated link checking in CI.** No scheduled workflow runs the checker; it is manual so the
  project stays at zero GitHub spend.
- **English only.** No translated version of the directory.
- **No backend.** There is no submission form, account, or saved-shortlist feature; the page is a
  single static document by design.
