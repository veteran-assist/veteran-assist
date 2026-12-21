import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";

const dir = mkdtempSync(join(tmpdir(), "va-count-"));
const entry = join(dir, "entry.ts");
const out = join(dir, "bundle.mjs");
const root = resolve(import.meta.dirname, "..");
writeFileSync(entry, `export * from ${JSON.stringify(join(root, "src/lib/page-count.ts"))};\n`);
if (process.env.VA_BUNDLER === "bun") {
  execFileSync("bun", ["build", entry, "--target=node", `--outfile=${out}`], { stdio: "ignore" });
} else {
  execFileSync("npx", ["esbuild", entry, "--bundle", "--platform=node", "--format=esm", `--outfile=${out}`], {
    stdio: "ignore",
  });
}
const pc = await import(pathToFileURL(out).href);

const KNOWN = new Set(["/", "/guides/delays", "/privacy"]);
const prodHost = (h) => h === "veteranassist.au";
const browser = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile Safari/604.1";
const base = { method: "GET", path: "/guides/delays", host: "veteranassist.au", userAgent: browser, purpose: null, accept: "text/html,application/xhtml+xml" };

test("a full page load of a known page is counted", () => {
  assert.equal(pc.shouldCount(base, KNOWN, prodHost), true);
  assert.equal(pc.shouldCount({ ...base, path: "/guides/delays/" }, KNOWN, prodHost), true);
});

test("robots, prefetches, other hosts, unknown paths and non-GET requests are not counted", () => {
  assert.equal(pc.shouldCount({ ...base, userAgent: "Googlebot/2.1 (+http://www.google.com/bot.html)" }, KNOWN, prodHost), false);
  assert.equal(pc.shouldCount({ ...base, userAgent: null }, KNOWN, prodHost), false);
  assert.equal(pc.shouldCount({ ...base, purpose: "prefetch" }, KNOWN, prodHost), false);
  assert.equal(pc.shouldCount({ ...base, host: "www.veteranassist.au" }, KNOWN, prodHost), false);
  assert.equal(pc.shouldCount({ ...base, host: "veteran-assist-abc.vercel.app" }, KNOWN, prodHost), false);
  assert.equal(pc.shouldCount({ ...base, path: "/feedback/inbox" }, KNOWN, prodHost), false);
  assert.equal(pc.shouldCount({ ...base, path: "/wp-login.php" }, KNOWN, prodHost), false);
  assert.equal(pc.shouldCount({ ...base, method: "POST" }, KNOWN, prodHost), false);
  assert.equal(pc.shouldCount({ ...base, accept: "application/json" }, KNOWN, prodHost), false);
});

test("the day is the Sydney date", () => {
  // 14:00 UTC on 31 December is 01:00 on 1 January in Sydney (AEDT, UTC+11).
  assert.equal(pc.sydneyDay(new Date("2026-12-31T14:00:00Z")), "2027-01-01");
  assert.equal(pc.sydneyDay(new Date("2026-12-31T12:00:00Z")), "2026-12-31");
});

test("the stored row holds only day, path and a number", () => {
  const sql = readFileSync(join(root, "migrations/0010_page_counts.sql"), "utf8");
  const cols = [...sql.matchAll(/^\s{2}(\w+)\s+(date|text|integer)/gm)].map((m) => m[1]);
  assert.deepEqual(cols, ["day", "path", "views"]);
  const mw = readFileSync(join(root, "server/middleware/page-count.ts"), "utf8");
  assert.match(mw, /insert into page_counts \(day, path, views\)/);
  assert.doesNotMatch(mw, /user-agent"\)\s*\?\?[^;]*\bparams\.push/);
});

test("the privacy page describes the count and its retention", () => {
  const privacy = readFileSync(join(root, "src/routes/privacy.tsx"), "utf8");
  assert.match(privacy, /A count of page loads\./);
  assert.match(privacy, /PAGE_COUNT_RETENTION_MONTHS/);
  assert.equal(pc.PAGE_COUNT_RETENTION_MONTHS, 13);
});
