import test, { expect } from "@playwright/test";
import { drawAtPixel, getAddFrameButton, waitForEditorReady } from "../../testutils";

/** The ball of lesson 3 goes down by this many rows in each frame. */
const FALL_STEP = 5;
const FALL_FRAMES = 4;

test.describe("EduProstir lessons", () => {
  test("the page with no lesson shows the lesson list", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    await waitForEditorReady(page);
    await expect(page.locator(".edu-lesson-item")).toHaveCount(8);
    await expect(page.locator(".edu-lesson-free")).toHaveAttribute("href", "./?lesson=free");
    expect(errors).toEqual([]);
  });

  test("the free mode shows no task", async ({ page }) => {
    await page.goto("/?lesson=free");
    await waitForEditorReady(page);
    await expect(page.locator(".edu-lesson-list")).toHaveCount(0);
    await expect(page.locator(".edu-lesson-card")).toHaveCount(0);
  });

  test("lesson 3 passes with the onion skin and a falling ball", async ({ page }) => {
    await page.goto("/?lesson=lesson3");
    await waitForEditorReady(page);
    const card = page.locator(".edu-lesson-card");
    await expect(card).toContainText("Крок 1 з 2");
    await page.locator("[data-test-id=onion-skin-toggle-button]").click();
    await expect(card).toContainText("Крок 2 з 2");
    for (let frame = 0; frame < FALL_FRAMES; frame++) {
      if (frame > 0) {
        await getAddFrameButton(page).click();
      }
      await drawAtPixel(page, 10, 2 + frame * FALL_STEP);
    }
    await expect(card).toContainText("Урок пройдено");
    await expect(card.locator(".edu-lesson-next")).toHaveAttribute("href", "./?lesson=lesson4");
    const done = await page.evaluate(() => localStorage.getItem("edu-pixel-done"));
    expect(done).toBe('["lesson3"]');
  });
});
