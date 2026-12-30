import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "../../tools/design-qa/browser.mjs";
import { inspectAccessibility } from "../../tools/design-qa/accessibility.mjs";
import { verifyHomeGallery } from "./home-gallery-smoke.mjs";

const base = "https://luminalfactory.com/en";
const output = "artifacts/visual-smoke";
const sizes = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "tablet-landscape", width: 1024, height: 768 },
  { name: "tablet-portrait", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
];
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.QA_CHROMIUM_EXECUTABLE || undefined,
});
const report = [];
const captureEvents = [];
let failed = false;

async function visit(context, route, size) {
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message.slice(0, 180)));
  const response = await page.goto(base + route, { waitUntil: "domcontentloaded", timeout: 45_000 });
  assert.ok(response?.ok(), `${route || "/"} ${size.name} HTTP ${response?.status() ?? "no response"}`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  await page.locator('header[data-layout="split"]:visible').waitFor();
  await page.locator(".entry-route-loading").waitFor({ state: "hidden" });
  const info = await page.evaluate(() => ({
    horizontalOverflow: document.documentElement.scrollWidth - window.innerWidth,
    title: document.title,
    href: location.pathname,
  }));
  assert.ok(info.horizontalOverflow <= 5, `${route} ${size.name} overflowed horizontally by ${info.horizontalOverflow}px`);
  return { page, errors, info };
}

async function capture(page, name) {
  const options = { path: `${output}/${name}.png`, animations: "disabled", timeout: 10_000 };
  const diagnostics = [];
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      await page.screenshot(options);
      if (attempt === 2) {
        captureEvents.push({ status: "SCREENSHOT_RECOVERED", capture: name, diagnostics });
      }
      return;
    } catch (error) {
      if (!(error instanceof Error) || error.name !== "TimeoutError") throw error;
      diagnostics.push(error.message.slice(0, 800));
    }
  }
  captureEvents.push({ status: "SCREENSHOT_TIMEOUT", capture: name, diagnostics });
}

async function verifyMobileNavigation(page, viewport) {
  const toggle = page.getByRole("button", { name: "Open menu", exact: true });
  const mobile = page.getByRole("navigation", { name: "Mobile main navigation", exact: true });
  const panel = page.locator("#home-arrival-mobile-menu");

  assert.equal(await panel.evaluate(element => element.inert), true);
  await toggle.click();
  await page.waitForFunction(() => document.activeElement?.getAttribute("href") === "/en/raffle");
  assert.equal(await page.evaluate(() => document.body.style.overflow), "hidden");
  assert.equal(await page.locator("main").evaluate((element) => !!element.closest("[inert]")), true);
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => document.activeElement?.getAttribute("aria-label") === "Open menu");
  assert.equal(await panel.evaluate(element => element.inert), true);
  assert.notEqual(await page.evaluate(() => document.body.style.overflow), "hidden");

  await toggle.click();
  await mobile.getByRole("link", { name: "Archive", exact: true }).focus();
  await page.setViewportSize({ width: 900, height: viewport.height });
  await page.waitForFunction(() => document.activeElement?.closest("nav")?.getAttribute("aria-label") === "Main navigation");
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute("href")), "/en/archive");
  assert.notEqual(await page.evaluate(() => document.body.style.overflow), "hidden");
}

try {
  for (const size of sizes) {
    const context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      deviceScaleFactor: 1,
      reducedMotion: size.name === "tablet-portrait" ? "reduce" : "no-preference",
    });

    // Homepage: gallery interaction and the current process rail.
    {
      const { page, info, errors } = await visit(context, "", size);
      await capture(page, `home-hero-${size.name}`);
      const gallery = await verifyHomeGallery(page);
      assert.equal(await page.getByRole("main").locator('a[href$="/shop"]').count(), 0, "Home must not promote the paused Shop");
      const galleryAccessibility = gallery.galleryChecked
        ? await inspectAccessibility(page, "[data-home-photo-handoff]")
        : undefined;
      const making = page.locator('section[aria-labelledby="making-title"]');
      const rail = making.getByRole("group");
      const nextPanel = making.locator("[data-process-next]");
      await rail.scrollIntoViewIfNeeded({ timeout: 20_000 });
      assert.equal(await rail.getByRole("listitem").count(), 4, "Expected four process steps");
      const processImages = rail.locator("li img");
      assert.equal(await processImages.count(), 4);
      assert.ok((await processImages.evaluateAll(images => images.map(image => image.sizes)))
        .every(sizes => sizes === "(min-width: 900px) min(48vw, 784px), min(84vw, 576px)"),
      "Process images should use the same width caps as the cards");
      const pinned = await page.evaluate(() =>
        matchMedia("(min-width: 900px) and (min-height: 600px) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches);
      if (pinned) {
        await page.locator("section[data-process-pinned]").waitFor({ state: "attached" });
        const guideTop = await making.evaluate((section) => {
          const guide = section.querySelector("[data-process-next]");
          const travel = parseFloat(section.style.getPropertyValue("--process-travel"));
          return section.getBoundingClientRect().top + scrollY + travel - guide.clientHeight * .5;
        });
        await page.evaluate((top) => scrollTo({ top, behavior: "instant" }), guideTop);
        await page.waitForFunction(() => document.querySelector("[data-process-next]")?.inert === false);
      } else {
        assert.equal(await rail.getAttribute("tabindex"), "0", "Manual process rail must be keyboard reachable");
        assert.equal(await nextPanel.evaluate((element) => element.inert), false);
      }
      await capture(page, `home-making-${size.name}`);
      report.push({ route: "/", viewport: size.name, processPinned: pinned, gallery, galleryAccessibility, ...info, pageErrors: errors });
      await page.close();
    }

    // Archive: see both tent entrance and the three real photographed colorways.
    {
      const { page, info, errors } = await visit(context, "/archive", size);
      const stage = page.locator("#meowhe-stage");
      const colorwayLinks = stage.locator('a[href*="/archive/meowhe-"]');
      assert.equal(await colorwayLinks.count(), 3, "Expected exactly three Meowhe colorway links");
      const portraits = colorwayLinks.locator("img");
      await page.waitForFunction(() => {
        const images = [...document.querySelectorAll("#meowhe-stage a img")];
        return images.length === 3 && images.every(image => image.complete && image.naturalWidth > 0);
      }, undefined, { polling: 100, timeout: 15_000 }).catch(async error => {
        if (!(error instanceof Error) || error.name !== "TimeoutError") throw error;
        const imageStates = await portraits.evaluateAll(images => images.map(image => ({
          alt: image.alt,
          requested: Boolean(image.currentSrc),
          complete: image.complete,
          naturalWidth: image.naturalWidth,
        })));
        throw new Error(`Archive portraits did not load at ${size.name}: ${JSON.stringify(imageStates)}`, { cause: error });
      });
      await capture(page, `archive-stage-${size.name}`);
      if (size.width <= 700) {
        const tiles = await colorwayLinks.evaluateAll(links => links.map(link => {
          const { left, right, top, bottom } = link.getBoundingClientRect();
          return { left, right, top, bottom };
        }));
        assert.ok(tiles.every(tile => tile.left >= 0 && tile.right <= size.width && tile.bottom <= size.height),
          `All three phone colorways must fit the first fold: ${JSON.stringify(tiles)}`);
        assert.ok(tiles.every(tile => Math.abs(tile.top - tiles[0].top) <= 1), "Phone colorways share one row");
        await colorwayLinks.first().focus();
        for (let index = 1; index < tiles.length; index += 1) {
          await page.keyboard.press("Tab");
          assert.equal(await colorwayLinks.nth(index).evaluate(link => document.activeElement === link), true);
        }
        await colorwayLinks.last().blur();
      }
      const firstColorway = colorwayLinks.first();
      await firstColorway.evaluate((link) => link.scrollIntoView({ block: "center", behavior: "instant" }));
      const images = await portraits.evaluateAll((nodes) =>
        nodes.map((image) => Math.round(image.getBoundingClientRect().width)));
      assert.ok(images.length === 3 && images.every((width) => width >= 90),
        `Colorway thumbnails too small at ${size.name}: ${JSON.stringify(images)}`);
      const lightBg = await stage.locator('[class*="stageLight"]').evaluate((node) => getComputedStyle(node).backgroundImage);
      assert.ok(!lightBg.includes("conic-gradient"), "Misaligned directional spotlight has returned");
      await capture(page, `archive-colorways-${size.name}`);
      await firstColorway.focus();
      await page.keyboard.press("Enter");
      await page.getByRole("heading", { level: 1, name: "Meowhe Lolipop" }).waitFor();
      const switcher = page.getByRole("navigation", { name: "Meowhe colorways", exact: true });
      const current = switcher.locator('[aria-current="page"]');
      assert.equal(await current.innerText(), "Lolipop");
      assert.equal(await switcher.getByRole("link").count(), 2);
      const mono = switcher.getByRole("link", { name: "Mono", exact: true });
      const bounds = await mono.boundingBox();
      assert.ok(bounds && bounds.height >= 44, "Colorway link must be easy to tap");
      await mono.focus();
      await page.keyboard.press("Enter");
      await page.getByRole("heading", { level: 1, name: "Meowhe Mono" }).waitFor();
      assert.equal(await current.innerText(), "Mono");
      const recordPhoto = page.locator("main article .archive-media img");
      assert.equal(await recordPhoto.getAttribute("loading"), "eager", "The first-fold detail photo must load immediately");
      assert.equal(await recordPhoto.getAttribute("fetchpriority"), "high");
      await recordPhoto.evaluate((image) => image.decode());
      const recordLayout = await page.evaluate(() => {
        const title = document.querySelector("#archive-detail-title").getBoundingClientRect();
        const photo = document.querySelector("main article .archive-media img");
        const bounds = photo.getBoundingClientRect();
        const navigation = document.querySelector('nav[aria-label="Meowhe colorways"]').getBoundingClientRect();
        return {
          titleTop: title.top + scrollY,
          photoBottom: bounds.bottom + scrollY,
          square: Math.abs(bounds.height - bounds.width) <= 1,
          fit: getComputedStyle(photo).objectFit,
          navigationBeforePhoto: navigation.bottom <= bounds.top,
          navigationBesidePhoto: navigation.left >= bounds.right,
          overflow: document.documentElement.scrollWidth - innerWidth,
        };
      });
      assert.ok(recordLayout.overflow <= 5);
      assert.ok(recordLayout.titleTop >= 90 && recordLayout.titleTop <= 220);
      assert.equal(recordLayout.fit, "contain");
      assert.ok(recordLayout.square && recordLayout.photoBottom <= size.height,
        `The original photo should fit in the first viewport: ${JSON.stringify(recordLayout)}`);
      assert.ok(size.width <= 800 ? recordLayout.navigationBeforePhoto : recordLayout.navigationBesidePhoto,
        "The colorway switcher should be visible near the title");
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await capture(page, `archive-record-first-fold-${size.name}`);
      const expand = page.getByRole("button", { name: "View image: Meowhe Mono" });
      const preview = page.getByRole("dialog", { name: "Image preview" });
      assert.equal(await page.locator("dialog img").count(), 0, "Load the full image only when opened");
      await expand.focus();
      await page.keyboard.press("Enter");
      const closePreview = preview.getByRole("button", { name: "Close" });
      await closePreview.waitFor();
      assert.equal(await closePreview.evaluate(button => button === document.activeElement), true);
      const fullPhoto = preview.locator("img");
      await fullPhoto.evaluate(image => image.decode());
      assert.equal(await fullPhoto.getAttribute("alt"), await recordPhoto.getAttribute("alt"));
      assert.ok((await fullPhoto.boundingBox()).width > (await recordPhoto.boundingBox()).width,
        "The photo preview should give more room to inspect the keycap");
      await page.keyboard.press("Escape");
      await preview.waitFor({ state: "hidden" });
      await page.waitForFunction(() => document.activeElement?.getAttribute("aria-haspopup") === "dialog");
      await expand.click();
      await closePreview.click();
      await preview.waitFor({ state: "hidden" });

      await switcher.evaluate((node) => node.scrollIntoView({ block: "nearest", behavior: "instant" }));
      await capture(page, `archive-record-${size.name}`);
      await page.getByRole("link", { name: /Back to the Archive/ }).click();
      await page.waitForURL("**/archive#archive-records");
      await page.locator("#archive-records").waitFor();
      const mobileNavigationChecked = size.width < 900;
      if (mobileNavigationChecked) await verifyMobileNavigation(page, size);
      report.push({ route: "/archive", viewport: size.name, colorwayWidths: images, recordNavigationChecked: true, recordLayout, mobileNavigationChecked, ...info, pageErrors: errors });
      await page.close();
    }

    {
      const { page, info, errors } = await visit(context, "/commission", size);
      const commission = page.getByRole("main");
      assert.equal(await commission.locator('a[href$="/shop"]').count(), 0, "Commission must not promote the paused Shop");
      const inquiryEnabled = await commission.locator("#commission-name").count() === 1;
      const targetId = inquiryEnabled ? "commission-inquiry-title" : "commission-examples-title";
      const label = inquiryEnabled ? "Start an inquiry" : "View project examples";
      const action = commission.locator('section[aria-labelledby="commission-title"]').getByRole("link", { name: label });
      assert.equal(await action.getAttribute("href"), `#${targetId}`);
      await capture(page, `commission-${size.name}`);
      await action.focus();
      await page.keyboard.press("Enter");
      await page.waitForURL(`**/commission#${targetId}`);
      await page.waitForFunction(id => {
        const heading = document.activeElement;
        if (heading?.id !== id) return false;
        const { top, bottom } = heading.getBoundingClientRect();
        return top >= 64 && bottom <= window.innerHeight;
      }, targetId, { polling: 100 });
      report.push({ route: "/commission", viewport: size.name, inquiryEnabled, destination: targetId, ...info, pageErrors: errors });
      await page.close();
    }

    {
      const page = await context.newPage();
      const missingPaths = size.name === "desktop"
        ? ["/missing-page-qa", "/archive/missing-record-qa"]
        : ["/missing-page-qa"];
      for (const path of missingPaths) {
        const response = await page.goto(base + path, { waitUntil: "domcontentloaded" });
        assert.equal(response?.status(), 404, `${path} must return HTTP 404`);
        await page.getByRole("heading", { level: 1, name: "Page not found" }).waitFor();
        const robots = await page.locator('meta[name="robots"]').evaluateAll(tags =>
          tags.flatMap(tag => tag.content.toLowerCase().split(/[,\s]+/)));
        assert.ok(robots.includes("noindex") && !robots.includes("index"), `${path} must emit unambiguous noindex`);
        const main = page.getByRole("main");
        assert.equal(await main.getByRole("link", { name: "Explore Archive" }).getAttribute("href"), "/en/archive");
        const home = main.getByRole("link", { name: "Back to Luminal" });
        assert.equal(await home.getAttribute("href"), "/en");
        await home.focus();
        assert.equal(await home.evaluate(link => link === document.activeElement), true);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      }
      await capture(page, `not-found-${size.name}`);
      report.push({ route: "/missing-page-qa", viewport: size.name, httpStatus: 404, missingPaths });
      await page.close();
    }

    {
      const { page, info, errors } = await visit(context, "/support", size);
      const topics = page.getByRole("navigation", { name: "Support topics" });
      await capture(page, `support-${size.name}`);
      for (const [label, id] of [["Object care", "care"], ["Shipping & releases", "shipping"], ["Contact the studio", "contact"]]) {
        const link = topics.getByRole("link", { name: label, exact: true });
        assert.equal(await link.getAttribute("href"), `#${id}`);
        await link.focus();
        await page.keyboard.press("Enter");
        await page.waitForURL(`**/support#${id}`);
        await page.waitForFunction(id => {
          const target = document.activeElement;
          if (target?.id !== id) return false;
          const top = target.getBoundingClientRect().top;
          return top >= 64 && top < window.innerHeight;
        }, id, { polling: 100 });
      }
      const question = page.getByRole("button", { name: "Gentle handling" });
      assert.equal(await question.getAttribute("aria-expanded"), "false");
      await question.focus();
      await page.keyboard.press("Enter");
      assert.equal(await question.getAttribute("aria-expanded"), "true");
      await page.getByText(/Support the body of the object/).waitFor();
      await page.keyboard.press("Space");
      assert.equal(await question.getAttribute("aria-expanded"), "false");
      report.push({ route: "/support", viewport: size.name, topicsChecked: 3, disclosureChecked: true, ...info, pageErrors: errors });
      await page.close();
    }

    // Shop is guest-readable and must never advertise checkout as already working.
    {
      const { page, info, errors } = await visit(context, "/shop", size);
      assert.equal(await page.locator("main.shop-route").count(), 1, "Shop route missing");
      assert.equal(await page.locator('[data-shop-paused="true"]').count(), 1, "Shop must be paused while raffle-first");
      assert.equal(await page.locator(".shop-route-card").count(), 0, "A paused Shop must not render product cards");
      assert.equal(await page.locator('a[href$="/raffle"]').count() > 0, true, "Shop pause screen must link to Raffle");
      assert.equal(await page.locator('nav a[href$="/shop"]').count(), 0, "Shop must not appear in public navigation");
      const shopRobots = await page.locator('meta[name="robots"]').getAttribute("content");
      assert.match(shopRobots ?? "", /noindex/i, "Paused Shop must declare noindex");
      const featured = page.locator(".shop-route-section--featured");
      if (await featured.count() === 1 && await featured.locator(".shop-route-image img").count() > 0) {
        // Real approved catalog image must decode without a manual scroll or a fixture fallback.
        await page.waitForFunction(() => {
          const image = document.querySelector(".shop-route-card--featured .shop-route-image img");
          return image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0;
        }, null, { timeout: 15_000 });
      }
      await capture(page, `shop-${size.name}`);
      let productFirst = false;
      let productImageWidth = null;
      if (await featured.count() === 1) {
        const filters = page.locator(".shop-route-filters");
        const positions = await page.evaluate(() => {
          const product = document.querySelector(".shop-route-section--featured");
          const filters = document.querySelector(".shop-route-filters");
          return {
            productTop: product.getBoundingClientRect().top + scrollY,
            filtersTop: filters.getBoundingClientRect().top + scrollY,
          };
        });
        assert.ok(positions.productTop < positions.filtersTop, "Single published object must appear before search filters");
        const details = filters.locator("details");
        assert.equal(await details.evaluate((el) => el.open), false, "Filters should start collapsed on a small unfiltered catalog");
        productImageWidth = Math.round(await featured.locator(".shop-route-image").first()
          .evaluate((element) => element.getBoundingClientRect().width));
        assert.ok(productImageWidth >= Math.min(250, size.width * .65),
          "A featured keycap photo must not shrink to a tiny thumbnail");
        await featured.scrollIntoViewIfNeeded();
        await capture(page, `shop-product-${size.name}`);
        await details.locator("summary").click();
        assert.equal(await details.evaluate((el) => el.open), true, "Filters must remain operable");
        assert.equal(await details.locator('input[name="q"]').count(), 1, "Search input missing");
        productFirst = true;
      }
      report.push({ route: "/shop", viewport: size.name, productFirst, productImageWidth, ...info, pageErrors: errors });
      await page.close();
    }

    // Guest Raffle is the active discovery surface, even if no release is currently published.
    {
      const { page, info, errors } = await visit(context, "/raffle", size);
      assert.equal(await page.locator("#raffle-title").count(), 1, "Raffle discovery heading missing");
      const releaseStatus = page.locator("[data-raffle-release-status]");
      const releaseState = await releaseStatus.getAttribute("data-raffle-release-status");
      if (releaseState === "disabled") {
        await releaseStatus.getByRole("heading", { name: "Raffle listings are paused" }).waitFor();
        const browseArchive = releaseStatus.getByRole("link", { name: "Explore Archive" });
        assert.equal(await browseArchive.getAttribute("href"), "/en/archive");
        assert.match(await browseArchive.getAttribute("class"), /\bbutton-link\b/);
        assert.equal(await releaseStatus.getByRole("link", { name: "Reload release information" }).count(), 0);
      }
      assert.equal(await page.locator('nav a[href$="/shop"]').count(), 0, "Shop still shown in navigation");
      await capture(page, `raffle-${size.name}`);
      const discoveryAccessibility = await inspectAccessibility(page);
      report.push({ route: "/raffle", viewport: size.name, releaseState, discoveryAccessibility, ...info, pageErrors: errors });
      await page.close();
    }

    // Check the sample form's guest presentation without sending an entry.
    {
      const route = "/raffle/preview/meowhe";
      const { page, info, errors } = await visit(context, route, size);
      assert.equal(info.title, "Meowhe Raffle Preview — Luminal Factory");
      await page.route("**/*", (request) =>
        ["GET", "HEAD", "OPTIONS"].includes(request.request().method()) ? request.continue() : request.abort());
      assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /\bnoindex\b/);
      await page.getByRole("heading", { level: 1, name: "Meowhe Archive" }).waitFor();
      await page.locator('main img[alt*="Meowhe artisan keycap"]').evaluate(image => image.decode());
      await capture(page, `raffle-preview-${size.name}`);

      const sample = page.locator("#raffle-entry");
      const toggle = sample.locator('button[aria-controls="raffle-entry-fields"]');
      assert.equal(await toggle.getAttribute("aria-expanded"), "false");
      await sample.getByRole("button", { name: "Participate", exact: true }).focus();
      await page.keyboard.press("Enter");
      assert.equal(await toggle.getAttribute("aria-expanded"), "true");
      const form = sample.locator("#raffle-entry-fields");
      await form.getByLabel("Display name", { exact: true }).waitFor();
      await page.keyboard.press("Tab");
      assert.equal(await form.getByLabel("Display name", { exact: true }).evaluate(input => input === document.activeElement), true);
      assert.equal(await form.getByLabel("Email", { exact: true }).inputValue(), "tester@example.invalid");
      assert.equal(await form.getByRole("checkbox").isChecked(), false);
      const clipped = await form.evaluate(element => {
        const { left, right } = element.getBoundingClientRect();
        return Array.from(element.querySelectorAll("input:not([type=hidden]), button"))
          .some(control => {
            const bounds = control.getBoundingClientRect();
            return bounds.left < left - 1 || bounds.right > right + 1;
          });
      });
      assert.equal(clipped, false, "Preview form controls must fit inside the mobile or desktop form");
      await capture(page, `raffle-preview-form-${size.name}`);
      const formAccessibility = await inspectAccessibility(page, "#raffle-entry-fields");

      await sample.getByRole("button", { name: "Hide entry form", exact: true }).click();
      await form.waitFor({ state: "hidden" });
      assert.equal(await toggle.getAttribute("aria-expanded"), "false");
      await page.getByRole("link", { name: "Back to raffle releases", exact: true }).click();
      await page.waitForURL("**/en/raffle");
      await page.locator("#raffle-title").waitFor();
      assert.deepEqual(errors, [], "Preview navigation must not throw client errors");
      report.push({ route, viewport: size.name, previewFormChecked: true, formAccessibility, ...info, pageErrors: errors });
      await page.close();
    }

    // Direct public Shop bookmarks (including product details) remain safe and reversible.
    {
      const { page, info, errors } = await visit(context, "/shop/meowhe-lolipop", size);
      assert.equal(await page.locator('[data-shop-paused="true"]').count(), 1, "Deep-linked Shop object must respect public pause");
      await capture(page, `shop-paused-detail-${size.name}`);
      report.push({ route: "/shop/meowhe-lolipop", viewport: size.name, ...info, pageErrors: errors });
      await page.close();
    }

    await context.close();
  }
} catch (error) {
  failed = true;
  report.push({ status: "FAIL", error: error instanceof Error ? error.stack ?? error.message : String(error) });
} finally {
  await browser.close();
  await writeFile(`${output}/report.json`, JSON.stringify([...report, ...captureEvents], null, 2) + "\n");
}
for (const entry of [...report, ...captureEvents]) {
  process.stdout.write(JSON.stringify(entry) + "\n");
}
if (failed) process.exitCode = 1;
else process.stdout.write(`LUMINAL_VISUAL_SMOKE_PASS: ${report.length} route/viewport checks; CSS and responsive geometry checked.\n`);
