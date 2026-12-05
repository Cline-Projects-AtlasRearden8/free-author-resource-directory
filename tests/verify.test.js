#!/usr/bin/env node
/**
 * Offline tests: data schema, licence flags, and build consistency.
 * No network, no dependencies. Run with `npm test`.
 */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const items = JSON.parse(fs.readFileSync(path.join(root, "data", "resources.json"), "utf8"));
const CATEGORIES = new Set([
  "writing", "editing", "publishing", "audio", "video",
  "images", "rights-safe-media", "research", "marketing"
]);
const USE_FLAGS = new Set(["yes", "check"]);

test("dataset is a non-empty array of plain objects", () => {
  assert.ok(Array.isArray(items));
  assert.ok(items.length >= 20, `expected at least 20 resources, got ${items.length}`);
  items.forEach((item, index) => {
    assert.equal(typeof item, "object", `entry ${index} is not an object`);
    assert.ok(item !== null);
  });
});

test("every entry has the required fields with usable values", () => {
  items.forEach((item) => {
    assert.ok(item.name && item.name.trim(), `missing name: ${JSON.stringify(item)}`);
    assert.ok(CATEGORIES.has(item.category), `unknown category "${item.category}" for ${item.name}`);
    assert.ok(USE_FLAGS.has(item.commercial_use), `bad commercial_use for ${item.name}`);
    assert.match(item.url, /^https:\/\/[^\s]+$/, `url must be https: ${item.name}`);
    assert.ok(item.what.length >= 40, `description too thin for ${item.name}`);
    assert.ok(item.free_terms.length >= 10, `free_terms too thin for ${item.name}`);
    assert.ok(item.licence_note.length >= 15, `licence_note too thin for ${item.name}`);
    assert.ok(Array.isArray(item.tags) && item.tags.length >= 1, `tags missing for ${item.name}`);
    item.tags.forEach((tag) => assert.ok(tag.trim().length > 0, `empty tag for ${item.name}`));
  });
});

test("names and URLs are unique", () => {
  const names = items.map((item) => item.name.toLowerCase());
  const urls = items.map((item) => item.url.toLowerCase().replace(/\/$/, ""));
  assert.equal(new Set(names).size, names.length, "duplicate name");
  assert.equal(new Set(urls).size, urls.length, "duplicate URL");
});

test("every category is represented", () => {
  const used = new Set(items.map((item) => item.category));
  CATEGORIES.forEach((category) => {
    assert.ok(used.has(category), `no resources in category "${category}"`);
  });
});

test("commercial-use flags are used, not all one value", () => {
  const flags = new Set(items.map((item) => item.commercial_use));
  assert.ok(flags.has("yes"), "no entries marked commercially allowed");
  assert.ok(flags.has("check"), "no entries flagged for terms review");
});

test("browser bundle matches the JSON data", () => {
  const bundlePath = path.join(root, "assets", "resources.js");
  assert.ok(fs.existsSync(bundlePath), "assets/resources.js missing: run node scripts/build.js");
  const bundle = fs.readFileSync(bundlePath, "utf8");
  const match = bundle.match(/window\.RESOURCES = (\[[\s\S]*?\]);/);
  assert.ok(match, "bundle does not assign window.RESOURCES");
  assert.deepEqual(JSON.parse(match[1]), items);
  assert.match(bundle, /window\.DIRECTORY_META = \{ checked: "\d{4}-\d{2}-\d{2}" \}/);
});

test("HTML loads the bundle and has accessible filter controls", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.match(html, /src="assets\/resources\.js"/);
  assert.match(html, /src="assets\/app\.js"/);
  assert.match(html, /<label class="search">/);
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /<html lang="en">/);
  assert.doesNotMatch(html, /<script[^>]+src="https?:/);
});
