# Free AI resources for authors, podcasters and content creators

A curated, filterable directory of tools that cost nothing to start with: free plans with
real limits, free-forever open-source software, and stock media whose licence permits
commercial use. Built for independent authors, podcasters, and content creators who need a
straight answer to two questions: *is it actually free?* and *can I sell what I make with it?*

Static site. No account, no build tooling beyond Node, no tracking, no external requests.

## What is in the directory

Thirty-seven resources across nine categories:

- Writing and drafting
- Editing and proofreading
- Formatting and publishing
- Audio, narration and podcasting
- Video and promo clips
- Images and cover design
- Rights-safe media
- Research and citations
- Marketing and newsletter

Each entry records the provider's URL, what the tool does, what the free tier includes, and a
licence note. The **Commercial use** flag has two values:

- **Allowed** — the provider's own licence or terms permit commercial use of what you create
  (for example GPL software, the Unsplash licence, or public-domain collections).
- **Check terms** — the tool is free, but model terms, asset licences, or subscription terms
  have conditions to read before publishing or selling the output.

The directory deliberately does not promise that a free tier will stay free. Every card is
dated at the top of the page and the link checker can be re-run at any time.

## Run it

Open `index.html` in any modern browser. There is no server step and no dependency install.

To rebuild the browser bundle after editing the data:

```bash
node scripts/build.js
```

## Verify it

```bash
npm test            # offline: schema, uniqueness, category coverage, bundle and HTML checks
npm run check:links # network: probes every URL and exits non-zero if any is unreachable
```

`npm test` uses only Node's built-in test runner (`node --test`) and needs no packages.

## Project layout

```
index.html              page shell and filter controls
assets/styles.css       responsive dark/light-aware styling
assets/app.js           search, category chips, commercial-use filter
assets/resources.js     generated bundle (window.RESOURCES) for file:// use
data/resources.json     the single source of truth
scripts/build.js        JSON -> browser bundle
scripts/check-links.js  live URL probe
tests/verify.test.js    offline integrity tests
```

## Add or fix an entry

1. Edit `data/resources.json` and keep every field filled.
2. Run `node scripts/build.js`.
3. Run `npm test`.
4. Run `npm run check:links` if you changed a URL.

Field reference:

| Field | Meaning |
| --- | --- |
| `name` | Provider or product name, unique |
| `category` | One of the nine category keys |
| `url` | Canonical `https://` page for the tool or its free tier |
| `what` | What the tool does, in plain language |
| `free_terms` | What the free tier actually includes |
| `commercial_use` | `yes` or `check` |
| `licence_note` | The licence or terms detail a creator needs |
| `tags` | Search keywords, at least one |

## Maintenance

Free tiers and licences change. Run `npm run check:links` monthly, and re-read the pricing or
licence page of any tool whose card looks stale. When a free tier ends, either replace the entry
or move it out rather than leaving an optimistic claim in place.

## Licence

MIT for the code and the data file. Linked tools and media keep their own licences; this
directory does not relicense them.
