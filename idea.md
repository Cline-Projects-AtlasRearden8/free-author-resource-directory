# Idea: free-author-resource-directory

## VERDICT: BUILD

## The problem

An independent author or podcaster searching for "free AI tools for writers" gets listicles that
mix three very different things: genuinely free open-source software, free plans with hard caps,
and paid products with a free trial. Almost none of them answer the question that actually matters
before publishing: *may I use this commercially, and what do I have to keep proving later?*

Two expensive mistakes follow: paying for something a free tool already does, and using an asset
whose licence forbids the sale it ended up in.

## Who it is for

- Self-publishing authors who cannot spend on tooling before revenue.
- Podcasters producing narration, transcripts, and clips alone.
- Content creators selling books, courses, or client work who need licence clarity.

## What this does differently

1. **One free-tier statement per tool.** Not "free" as a marketing word.
2. **A commercial-use flag with a licence note**, so the reader knows whether to check terms.
3. **Rights-safe media is a first-class category**, not an afterthought.
4. **Verifiable maintenance**: a link checker and an offline test suite, so stale claims get caught.
5. **No tracking, no sign-up, no backend.** Static files that work from disk.

## Scope boundary

This is a directory, not a tutorial site. It does not host downloads, rank models, or resell
anything. It stays useful by staying small and honest, and it says when terms need checking rather
than guessing.

## Risks

- Free tiers change without notice. Mitigation: dated bundle, monthly link check, per-entry terms.
- Licence summaries are not legal advice. Mitigation: link the provider's own terms and say so.
- Directories decay. Mitigation: small fixed categories and a documented review routine.

## Why build it now

The build cost is a single static page plus a JSON file, the maintenance cost is one link check a
month, and the result is directly reusable as a reference page for every author-facing project.
