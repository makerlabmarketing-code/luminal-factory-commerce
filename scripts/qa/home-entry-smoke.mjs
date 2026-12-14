import assert from "node:assert/strict";
import { chromium } from "../../tools/design-qa/browser.mjs";

const homeUrl = process.argv[2] ?? "http://127.0.0.1:3145/en";
const browser = await chromium.launch({
  executablePath: process.env.QA_CHROMIUM_EXECUTABLE || undefined,
});

const cases = [
  { name: "desktop load", width: 1440, outcome: "load", shutters: "pinned" },
  { name: "tablet load", width: 768, height: 1024, outcome: "load" },
  { name: "3D error", width: 1440, outcome: "error" },
  { name: "stalled JavaScript", width: 1440, outcome: "stalled" },
  { name: "mobile fallback", width: 390, touch: true, shutters: "static", staticPhoto: true },
  { name: "reduced-motion tablet", width: 768, height: 1024, touch: true, reducedMotion: "reduce", staticPhoto: true },
  { name: "reduced motion", width: 1440, reducedMotion: "reduce", shutters: "static", staticPhoto: true },
];

async function verifyEntry({ width, height = 900, outcome, reducedMotion = "no-preference", touch = false, shutters, staticPhoto = false }) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion, hasTouch: touch, isMobile: touch });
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

    if (staticPhoto) {
      const photo = page.locator(".home-hero-static-photo img");
      await photo.waitFor();
      await photo.evaluate((image) => image.decode());
      const bounds = await photo.boundingBox();
      assert.ok(bounds && bounds.y < height && bounds.x >= 0 && bounds.x + bounds.width <= width,
        "The product photo must enter the first viewport inside its horizontal bounds");
      assert.match(await photo.evaluate((image) => image.currentSrc), /lolipop-garden/);
      assert.equal(await page.locator("model-viewer").count(), 0, "Still layouts must skip the 3D renderer");
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), 0,
        "The still hero must leave the page free of horizontal overflow");
    }

    if (shutters) {
      await verifyShutters(page, shutters);
      console.log(`PASS Home shutters: ${shutters} (${width}px, motion ${reducedMotion}, touch ${touch})`);
    }
    assert.deepEqual(pageErrors, []);
  } finally {
    releaseClient();
    await page.close();
  }
}

async function verifyShutters(page, mode) {
  const section = page.locator('section[aria-labelledby="making-title"]');
  const guide = section.locator("[data-process-next]");
  const scene = guide.locator("[data-process-next-scene]");
  const commerce = section.locator("[data-process-commerce]");
  const published = guide.getByRole("link", { name: /view published releases/i });
  const destinations = commerce.locator("a[href]");
  await scene.waitFor({ state: "attached" });
  assert.deepEqual(await destinations.evaluateAll((links) => links.map((link) => link.getAttribute("href"))),
    ["/en/raffle", "/en/commission"], "Raffle and Commission must be behind the guide");

  if (mode === "static") {
    assert.equal(await section.getAttribute("data-process-pinned"), null);
    assert.equal(await scene.evaluate((element) => getComputedStyle(element).maskImage), "none");
    assert.ok(await guide.evaluate((element) =>
      element.getBoundingClientRect().bottom <= element.nextElementSibling.getBoundingClientRect().top + 1));
    await published.click({ trial: true });
    await destinations.first().click({ trial: true });
    return;
  }

  await section.and(page.locator("[data-process-pinned]")).waitFor({ state: "attached" });
  await page.evaluate(() => document.fonts.ready);
  async function readAt(point) {
    return section.evaluate(async (element, marker) => {
      const guide = element.querySelector("[data-process-next]");
      const scene = guide.querySelector("[data-process-next-scene]");
      const commerce = element.querySelector("[data-process-commerce]");
      const start = scrollY + element.getBoundingClientRect().top;
      const end = start + element.offsetHeight - guide.offsetHeight;
      const top = end + guide.clientHeight * marker;
      scrollTo({ top, behavior: "instant" });
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

      const mask = getComputedStyle(scene).maskSize.split(",").map((band) => parseFloat(band.trim().split(" ").at(-1)));
      const headings = [...commerce.querySelectorAll("h2")].map((heading) => heading.getBoundingClientRect().top);
      return {
        mask,
        positions: [guide.getBoundingClientRect().top, commerce.getBoundingClientRect().top, ...headings],
        guideInert: guide.inert,
        commerceInert: commerce.inert,
      };
    }, point);
  }

  const distance = await section.evaluate((element) => parseFloat(element.style.getPropertyValue("--process-travel")));
  assert.ok(distance >= 3750 && distance <= 4100, `Expected about 4,000 px of pinned travel at 1440 × 900, got ${distance}`);
  const initial = await readAt(-.5);
  assert.equal(initial.guideInert, false);
  assert.equal(initial.commerceInert, true);
  assert.ok(initial.mask.every((height) => height >= 20), "Guide initially fills the scene");
  await published.click({ trial: true });
  await destinations.first().evaluate((link) => link.focus());
  assert.equal(await destinations.first().evaluate((link) => document.activeElement === link), false);

  const opening = await readAt(-.3);
  const middle = await readAt(-.14);
  assert.ok(opening.mask.some((height) => height < 19));
  assert.ok(new Set(middle.mask).size >= 4, "Horizontal bands must open in sequence");
  assert.ok(middle.mask.every((height, index) => height <= opening.mask[index]));
  for (const phase of [opening, middle]) {
    assert.ok(phase.positions.every((position, index) => Math.abs(position - initial.positions[index]) <= 1),
      "Guide, Raffle and Commission must stay fixed in the viewport while the bands open");
    assert.equal(phase.guideInert, true);
    assert.equal(phase.commerceInert, true);
  }

  const revealed = await readAt(.02);
  assert.ok(revealed.mask.every((height) => height === 0));
  assert.equal(revealed.commerceInert, false);
  await destinations.first().click({ trial: true });
  await destinations.last().click({ trial: true });
  const released = await readAt(.2);
  assert.ok(released.positions[1] < -80, "The page must continue scrolling once the scene is revealed");

  const reverse = await readAt(-.14);
  assert.deepEqual(reverse, middle, "Reversing the scroll must restore the same scene");
  assert.deepEqual(await readAt(-.5), initial, "The guide must be fully restored and interactive");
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
