import assert from "node:assert/strict";
import { getGalleryArrivalPadding } from "../../src/features/home/home-gallery-motion.ts";

const chapterSelector = "[data-home-photo-handoff]";
const gridSelector = "[data-home-chapter-photo]";
const tileSelector = "[data-home-gallery-card]";

export async function verifyHomeGallery(page) {
  if (await page.locator("main[data-home-immersive=false]").count()) {
    return { mode: "featured-raffle", galleryChecked: false };
  }

  const chapter = page.locator(chapterSelector);
  const tiles = chapter.locator(tileSelector);
  assert.equal(await tiles.count(), 6, "Home gallery must show six photos");
  const reduced = await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const geometry = await chapter.evaluate((section) => ({
    start: section.getBoundingClientRect().top + scrollY,
    stage: section.querySelector("[data-home-gallery-viewport]")?.offsetHeight || innerHeight,
  }));
  const scrollToChapterOffset = (offset) => page.evaluate(
    (top) => window.scrollTo({ top, behavior: "instant" }),
    geometry.start + offset,
  );
  const waitForGrid = (moving) => page.waitForFunction(
    ({ selector, expected }) => document.querySelector(selector)?.inert === expected,
    { selector: gridSelector, expected: moving },
    { timeout: 15_000 },
  );

  if (!reduced) {
    await scrollToChapterOffset(-geometry.stage * 1.1);
    await page.waitForFunction(
      (selector) => document.querySelector(selector)?.dataset.galleryMotion === "ready",
      chapterSelector,
      { timeout: 20_000 },
    );
    await scrollToChapterOffset(0);
    await waitForGrid(true);
    const settledOffset = getGalleryArrivalPadding(geometry.stage, geometry.stage);
    await scrollToChapterOffset(settledOffset);
    await waitForGrid(false);
    await scrollToChapterOffset(0);
    await waitForGrid(true);
    await scrollToChapterOffset(settledOffset);
    await waitForGrid(false);
  } else {
    await tiles.last().scrollIntoViewIfNeeded();
    await waitForGrid(false);
    assert.equal(await chapter.getAttribute("data-gallery-motion"), null);
  }

  await page.waitForFunction((selector) => {
    const images = [...document.querySelectorAll(selector)];
    return images.length === 6 && images.every((image) => image.complete && image.naturalWidth > 0);
  }, `${chapterSelector} ${tileSelector} img`, { timeout: 20_000 });
  await tiles.first().click();
  const preview = chapter.getByRole("dialog", { name: "Image preview" });
  await preview.waitFor({ state: "visible" });
  await page.keyboard.press("Escape");
  await preview.waitFor({ state: "hidden" });
  return { mode: reduced ? "reduced-motion" : "scroll-motion", galleryChecked: true, photos: 6 };
}
