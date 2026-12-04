import assert from "node:assert/strict";
import { getGalleryArrivalPadding, getGallerySettleOffset } from "../../src/features/home/home-gallery-motion.ts";

const chapterSelector = "[data-home-photo-handoff]";
const gridSelector = "[data-home-chapter-photo]";
const tileSelector = "[data-home-gallery-card]";

export async function verifyHomeGallery(page) {
  if (await page.locator("main[data-home-immersive=false]").count()) {
    return { mode: "featured-raffle", galleryChecked: false };
  }

  const chapter = page.locator(chapterSelector);
  const tiles = chapter.locator(tileSelector);
  const heading = chapter.locator("#gallery-title");
  assert.equal(await tiles.count(), 6, "Home gallery must show six photos");
  const reduced = await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const scrollToChapterOffset = (ratio) => chapter.evaluate((section, viewportRatio) => {
    const stage = section.querySelector("[data-home-gallery-viewport]")?.offsetHeight || innerHeight;
    window.scrollTo({ top: section.getBoundingClientRect().top + scrollY + stage * viewportRatio, behavior: "instant" });
  }, ratio);
  const waitForGrid = (moving) => page.waitForFunction(
    ({ selector, expected }) => document.querySelector(selector)?.inert === expected,
    { selector: gridSelector, expected: moving },
    { timeout: 15_000 },
  );

  if (!reduced) {
    await scrollToChapterOffset(-1.1);
    await page.waitForFunction(
      (selector) => document.querySelector(selector)?.dataset.galleryMotion === "ready",
      chapterSelector,
      { timeout: 20_000 },
    );
    await scrollToChapterOffset(0);
    await waitForGrid(true);
    const settledOffset = getGalleryArrivalPadding(1, 1) + 0.15;
    assert.equal(await heading.isVisible(), false, "The title stays hidden during the spiral");
    const arrivalInset = getGalleryArrivalPadding(1, 1);
    const lateArrivalOffset = arrivalInset + getGallerySettleOffset(0.94, 1);
    await scrollToChapterOffset(arrivalInset + getGallerySettleOffset(0.87, 1));
    await heading.waitFor({ state: "visible" });
    const firstHeadingTop = (await heading.boundingBox()).y;
    await scrollToChapterOffset(lateArrivalOffset);
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const nextHeadingTop = (await heading.boundingBox()).y;
    assert.ok(Math.abs(firstHeadingTop - nextHeadingTop) <= 2, "The title must stay in place while the lower rows settle");
    await waitForGrid(true);
    await scrollToChapterOffset(settledOffset);
    await waitForGrid(false);
    await heading.waitFor({ state: "visible" });
    await scrollToChapterOffset(lateArrivalOffset);
    await waitForGrid(true);
    assert.equal(await heading.isVisible(), true, "The title remains visible while the top row is in place");
    await scrollToChapterOffset(0);
    await waitForGrid(true);
    await heading.waitFor({ state: "hidden" });
    await scrollToChapterOffset(settledOffset);
    await waitForGrid(false);
  } else {
    await tiles.last().scrollIntoViewIfNeeded();
    await waitForGrid(false);
    assert.equal(await chapter.getAttribute("data-gallery-motion"), null);
    assert.equal(await heading.isVisible(), true);
  }

  await page.waitForFunction((selector) => {
    const images = [...document.querySelectorAll(selector)];
    return images.length === 6 && images.every((image) => image.complete && image.naturalWidth > 0);
  }, `${chapterSelector} ${tileSelector} img`, { timeout: 20_000 });
  await tiles.first().click();
  const preview = chapter.getByRole("dialog", { name: "Image preview" });
  await preview.waitFor({ state: "visible" });
  const position = preview.getByRole("status");
  const image = preview.locator("figure img");
  const firstSource = await image.getAttribute("src");
  assert.match(await position.innerText(), /1 \/ 6$/);
  const next = preview.getByRole("button", { name: "Next image" });
  const previous = preview.getByRole("button", { name: "Previous image" });
  for (const button of [next, previous]) {
    const bounds = await button.boundingBox();
    assert.ok(bounds && bounds.width >= 44 && bounds.height >= 44, "Preview controls must be touch-sized");
  }
  await next.click();
  assert.match(await position.innerText(), /2 \/ 6$/);
  assert.notEqual(await image.getAttribute("src"), firstSource);
  await page.keyboard.press("ArrowLeft");
  assert.match(await position.innerText(), /1 \/ 6$/);
  await previous.click();
  assert.match(await position.innerText(), /6 \/ 6$/);
  await page.keyboard.press("ArrowRight");
  assert.match(await position.innerText(), /1 \/ 6$/);
  await page.keyboard.press("Escape");
  await preview.waitFor({ state: "hidden" });
  assert.equal(await tiles.first().evaluate(tile => tile === document.activeElement), true, "Closing should restore focus to the opener");
  return { previewNavigation: true, mode: reduced ? "reduced-motion" : "scroll-motion", galleryChecked: true, photos: 6 };
}
