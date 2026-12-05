#!/usr/bin/env node
/**
 * Check every resource URL. Run manually before a release:
 *   node scripts/check-links.js
 * Not part of `npm test`, which must stay offline.
 */
const fs = require("node:fs");
const path = require("node:path");

const dataPath = path.join(__dirname, "..", "data", "resources.json");
const items = JSON.parse(fs.readFileSync(dataPath, "utf8"));
const TIMEOUT_MS = 20000;
const CONCURRENCY = 6;

async function probe(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    // GET from the start: several large hosts answer HEAD with 404 or 405.
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        accept: "text/html,application/xhtml+xml,*/*;q=0.8",
        "accept-language": "en-US,en;q=0.9"
      }
    });
    if (res.body) {
      // Headers are enough; do not download whole pages.
      try { await res.body.cancel(); } catch (_) { /* ignore */ }
    }
    return { status: res.status, finalUrl: res.url };
  } catch (error) {
    return { status: 0, error: String(error.message || error) };
  } finally {
    clearTimeout(timer);
  }
}

// Some sites refuse automated clients by design; that is not a dead link.
const BOT_BLOCKED = new Set([401, 403, 406, 429]);

async function run() {
  const queue = items.slice();
  const failures = [];
  const blocked = [];
  const ok = [];

  async function worker() {
    while (queue.length) {
      const item = queue.shift();
      const result = await probe(item.url);
      const good = result.status >= 200 && result.status < 400;
      const botBlocked = BOT_BLOCKED.has(result.status);
      (good ? ok : botBlocked ? blocked : failures).push({ item, result });
      const line = `${String(result.status).padStart(3)} ${item.name} <${item.url}>` +
        (result.error ? ` (${result.error})` : "") +
        (botBlocked ? "  [blocks automated checks; open it in a browser]" : "");
      console.log(line);
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  console.log("");
  console.log(`${ok.length} reachable, ${blocked.length} bot-blocked, ${failures.length} failed, of ${items.length} total.`);
  if (failures.length) {
    console.log("Needs attention:");
    failures.forEach(({ item, result }) => console.log(`- ${item.name}: ${result.status || result.error}`));
    process.exitCode = 1;
  }
}

run();
