import assert from "node:assert/strict";
import { chromium } from "playwright";

const homeUrl = process.argv[2] ?? "http://127.0.0.1:3145/en";
const browser = await chromium.launch({
  executablePath: process.env.QA_CHROMIUM_EXECUTABLE || undefined,
});

const cases = [
  { name: "desktop load", width: 1440, outcome: "load" },
  { name: "tablet load", width: 768, height: 1024, outcome: "load" },
  { name: "3D error", width: 1440, outcome: "error" },
  { name: "stalled JavaScript", width: 1440, outcome: "stalled" },
  { name: "mobile fallback", width: 390 },
  { name: "reduced motion", width: 1440, reducedMotion: "reduce" },
];

async function verifyEntry({ width, height = 900, outcome, reducedMotion = "no-preference" }) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion });
  page.setDefaultTimeout(12_000);
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  const { promise: clientGate, resolve: releaseClient } = Promise.withResolvers();
  try {
    if (outcome) {
      await page.route("**/_next/static/**/*.js", async (route) => {
        await clientGate;
        await route.continue();
      });
      // Use the real Home controller, with a deterministic viewer-ready or error signal.
      await page.route("**/model-viewer.min.js", (route) => route.fulfill({
        contentType: "text/javascript",
        headers: { "access-control-allow-origin": "*" },
        body: 'customElements.define("model-viewer", class extends HTMLElement {});',
      }));
    }

    const response = await page.goto(homeUrl, { waitUntil: "commit" });
    assert.ok(response?.ok(), `Home HTTP ${response?.status() ?? "no response"}`);
    await page.locator("#hero-title").waitFor();

    const header = page.locator("header[data-hero-loading]");
    const veil = header.locator('[class*="heroLoadingVeil"]');
    const logo = header.locator("[data-home-logo-dock]");
    const brand = header.locator('[class*="railLabel"]');
    const control = width < 900
      ? header.getByRole("button", { name: "Open menu", exact: true, includeHidden: true })
      : header.getByRole("link", { name: "Raffle", exact: true, includeHidden: true }).first();
    await logo.waitFor();

    if (outcome) {
      assert.equal(await header.getAttribute("data-hero-loading"), "true", "Loading must start in the server HTML");
      await veil.waitFor();
      assert.equal(await veil.evaluate((element) => getComputedStyle(element).opacity), "1");
      assert.equal(await page.locator("model-viewer").count(), 0, "Client is still suspended");
      assert.equal(await brand.isVisible(), false);
      assert.equal(await control.isVisible(), false);
      assert.equal(await control.evaluate((element) => {
        element.focus();
        return document.activeElement === element;
      }), false, "Hidden navigation must stay out of keyboard focus");
      const bounds = await logo.boundingBox();
      assert.ok(bounds && Math.abs(bounds.x + bounds.width / 2 - width / 2) < 4 &&
        Math.abs(bounds.y + bounds.height / 2 - height / 2) < 4, "Loading logo must be centered");

      if (outcome === "stalled") {
        // Accelerate the CSS fail-safe while keeping the application script paused.
        await header.evaluate((element) => element.style.setProperty("--hero-loading-failsafe", "0s"));
      } else {
        releaseClient();
        const viewer = page.locator("model-viewer");
        await viewer.waitFor({ state: "attached" });
        assert.equal(await control.isVisible(), false, "Hydration must not expose navigation");
        await viewer.dispatchEvent(outcome);
        await page.locator('header[data-hero-loading="false"]').waitFor();
        const dockTransition = await logo.evaluate(async (element) => {
          const transition = element.getAnimations().find((animation) => animation.transitionProperty === "transform");
          if (!transition) return null;

          const shell = element.parentElement;
          let movingFrames = 0;
          let revealedEarly = false;
          while (transition.playState === "running") {
            movingFrames += 1;
            revealedEarly ||= getComputedStyle(shell).visibility !== "hidden";
            await new Promise(requestAnimationFrame);
          }
          return { movingFrames, revealedEarly };
        });
        assert.ok(dockTransition?.movingFrames, "Expected to observe the logo move to its dock");
        assert.equal(dockTransition.revealedEarly, false, "Navigation must wait until the logo finishes moving");
      }
    }

    await veil.waitFor({ state: "hidden" });
    await control.waitFor();
    if (width >= 900) await brand.waitFor();
    await page.waitForFunction(() => document.querySelector("[data-home-logo-dock]")?.getBoundingClientRect().left < 60);
    assert.deepEqual(pageErrors, []);
  } finally {
    releaseClient();
    await page.close();
  }
}

try {
  for (const scenario of cases) {
    try {
      await verifyEntry(scenario);
      console.log(`PASS Home entry: ${scenario.name}`);
    } catch (cause) {
      throw new Error(`Home entry: ${scenario.name}`, { cause });
    }
  }
} finally {
  await browser.close();
}
