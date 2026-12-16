import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { createServer } from "node:https";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const { chromium } = await import(process.env.QA_PLAYWRIGHT_MODULE || "../../tools/design-qa/browser.mjs");
const host = "127.0.0.1";
const appUrl = "http://127.0.0.1:3147";
const scratch = await mkdtemp(join(tmpdir(), "luminal-raffle-ui-"));
const cert = join(scratch, "cert.pem");
const key = join(scratch, "key.pem");
const mockKey = "local-raffle-ui-fixture";
const now = Date.now();
const date = hours => new Date(now + hours * 3_600_000).toISOString();
const row = (status, opens, closes) => ({
  id: "550e8400-e29b-41d4-a716-446655440000",
  slug: "qa-raffle",
  title: "Sample Meowhe release",
  summary: "A sample release for checking the storefront layout and status.",
  rules_summary: "Sample terms for interface checks.",
  rules_version: "qa",
  status,
  opens_at: date(opens),
  closes_at: date(closes),
  published_at: date(-48),
  product_id: null,
  variant_id: null,
  is_published: true,
  is_test: false,
});
const cases = [
  { name: "empty", listText: "No announced releases" },
  { name: "upcoming", listText: "Upcoming", detailText: "Coming soon", release: row("SCHEDULED", 4, 8) },
  { name: "open", listText: "Entry window open", detailText: "Open", release: row("OPEN", -4, 4) },
  { name: "closed", listText: "Entry window closed", detailText: "Closed", release: row("CLOSED", -8, -4) },
  { name: "unavailable", listText: "Release information is unavailable" },
];

let scenario = cases[0];
let server;
let app;
let browser;
let appLog = "";
let rejectedWrites = 0;

try {
  execFileSync("openssl", [
    "req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "1",
    "-subj", "/CN=127.0.0.1", "-addext", "subjectAltName=IP:127.0.0.1", "-keyout", key, "-out", cert,
  ], { stdio: "ignore" });
  server = createServer({ key: await readFile(key), cert: await readFile(cert) }, (request, response) => {
    const url = new URL(request.url, "https://127.0.0.1");
    response.setHeader("content-type", "application/json");
    response.setHeader("cache-control", "no-store");
    if (request.method !== "GET") {
      rejectedWrites++;
      response.writeHead(405).end("{}");
      return;
    }
    if (request.headers.apikey !== mockKey) {
      response.writeHead(403).end("{}");
      return;
    }
    if (url.pathname === "/rest/v1/raffles" && scenario.name === "unavailable") {
      response.writeHead(503).end('{"message":"Fixture unavailable"}');
      return;
    }
    const release = url.pathname === "/rest/v1/raffles" ? scenario.release : null;
    response.end(JSON.stringify(release ? [release] : []));
  });
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, host, resolve);
  });

  const env = {
    ...process.env,
    NODE_EXTRA_CA_CERTS: cert,
    NEXT_TELEMETRY_DISABLED: "1",
    NEXT_PUBLIC_SUPABASE_URL: `https://${host}:${server.address().port}`,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: mockKey,
    NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY: "qa-turnstile-placeholder",
    COMMERCE_RAFFLE_DETAIL_ENABLED: "true",
    COMMERCE_RAFFLE_ENTRY_ENABLED: "true",
  };
  const next = "node_modules/next/dist/bin/next";
  const build = spawn(process.execPath, [next, "build"], { env, stdio: "inherit" });
  await new Promise((resolve, reject) => {
    build.once("error", reject);
    build.once("exit", code => code === 0 ? resolve() : reject(new Error(`Fixture build failed (${code})`)));
  });
  app = spawn(process.execPath, [next, "start", "--hostname", host, "--port", "3147"], {
    env,
    stdio: ["ignore", "pipe", "pipe"],
  });
  for (const stream of [app.stdout, app.stderr]) {
    stream.on("data", chunk => { appLog = (appLog + chunk).slice(-7500); });
  }
  for (let attempt = 0; attempt < 120 && !appLog.includes("Ready in"); attempt++) {
    assert.equal(app.exitCode, null, "The local storefront exited during startup");
    await delay(500);
  }
  assert.ok(appLog.includes("Ready in"), "The local storefront did not start");

  browser = await chromium.launch({ executablePath: process.env.QA_CHROMIUM_EXECUTABLE || undefined });
  for (const width of [320, 768, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    await context.route("**/*", route => {
      const request = route.request();
      if (!["GET", "HEAD", "OPTIONS"].includes(request.method())) rejectedWrites++;
      if (request.method() === "GET" && new URL(request.url()).origin === appUrl) return route.continue();
      return route.abort();
    });
    for (scenario of cases) {
      const page = await context.newPage();
      page.setDefaultTimeout(15_000);
      const errors = [];
      page.on("pageerror", error => errors.push(error.message));
      assert.ok((await page.goto(appUrl + "/en/raffle", { waitUntil: "domcontentloaded" }))?.ok());
      const main = page.getByRole("main");
      const status = main.locator('[data-raffle-release-status]');
      await status.getByText(scenario.listText, { exact: true }).waitFor();
      assert.equal(await main.getByRole('timer').count(), 0);
      const statusBounds = await status.boundingBox();
      assert.ok(statusBounds && statusBounds.y >= 0 && statusBounds.y < (page.viewportSize()?.height ?? 0), "Raffle status starts in the first viewport");
      assert.equal(await page.locator("form").count(), 0);
      await assertLayoutFits(page);
      if (scenario.release) {
        const label = scenario.name === "open" ? "Enter Raffle" : "View release";
        const linkName = `${label}: ${scenario.release.title}`;
        const action = status.getByRole("link", { name: linkName, exact: true });
        const cardAction = main.getByRole("list").getByRole("link", { name: linkName, exact: true });
        const expectedHref = `/en/raffle/qa-raffle${scenario.name === "open" ? "#raffle-entry" : ""}`;
        assert.equal(await action.getAttribute("href"), expectedHref);
        assert.equal(await cardAction.getAttribute("href"), expectedHref);
        assert.equal(await status.getByRole("link", { name: "Explore announced releases" }).getAttribute("href"), "#announced-releases");
        const actionBounds = await action.boundingBox();
        assert.ok(actionBounds && actionBounds.height >= 44 && actionBounds.y + actionBounds.height <= page.viewportSize().height,
          "The latest release action is visible and touch-sized");
        await action.focus();
        await page.keyboard.press("Enter");
        await main.getByRole("heading", { name: scenario.release.title, exact: true }).waitFor();
        assert.equal(await main.locator(".raffle-detail-facts dd").first().innerText(), scenario.detailText);
        assert.equal(await main.locator("time").count(), 2);
        const entry = main.locator("#raffle-entry");
        const launcher = entry.getByRole("button", { name: "Enter Raffle", exact: true });
        assert.equal(await launcher.count(), Number(scenario.name === "open"));
        if (scenario.name === "open") {
          await launcher.click();
          await entry.getByLabel("Email", { exact: true }).waitFor();
          assert.equal(await entry.locator('button[type="submit"]').isDisabled(), true);
        }
        await assertLayoutFits(page);
      } else {
        assert.equal(await main.getByRole("link", { name: "Reload release information", exact: true }).count(), Number(scenario.name === "unavailable"));
        assert.equal(await main.getByRole("link", { name: "Explore Archive", exact: true }).count(), 1);
      }
      assert.deepEqual(errors, [], `${scenario.name} at ${width}px`);
      console.log(`PASS Raffle ${scenario.name} at ${width}px`);
      await page.close();
    }
    await context.close();
  }
  assert.equal(rejectedWrites, 0, "The UI check must never make a write request");
} catch (error) {
  console.error(appLog);
  throw error;
} finally {
  await browser?.close();
  if (app?.exitCode === null) {
    const exited = new Promise(resolve => app.once("exit", resolve));
    app.kill("SIGTERM");
    await exited;
  }
  if (server?.listening) await new Promise(resolve => server.close(resolve));
  await rm(scratch, { recursive: true, force: true });
}

async function assertLayoutFits(page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  assert.ok(overflow <= 2, `Raffle layout overflows the viewport by ${overflow}px`);
}
