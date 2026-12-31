import { expect, test, type Page } from "@playwright/test";

const section = (page: Page) =>
  page.getByRole("region", { name: "What we’ve done" });

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("lists the six 2026 events, newest first", async ({ page }) => {
  await expect(section(page).getByRole("heading", { level: 3 })).toHaveText([
    "DevFest Soweto",
    "Nemisa Hackathon final, Midrand",
    "Breaking into Cloud",
    "AWS Community Day Johannesburg",
    "HackSecure 2026",
    /^GDG Pretoria DevFest\s*Build Your Way In$/,
  ]);
  await expect(section(page).locator("time")).toHaveText([
    "12 December 2026",
    "27 November 2026",
    "25 November 2026",
    "30 October 2026",
    "27–28 October 2026",
    "October 2026",
  ]);
});

test("keeps the HackSecure loss in", async ({ page }) => {
  await expect(section(page)).toContainText(
    "We didn’t win. A judge told us to build products, not hackathon projects, so that’s what we did next.",
  );
});

test("keeps the DevFest Pretoria quote", async ({ page }) => {
  await expect(section(page).locator("blockquote")).toHaveText(
    "“Feedback received from the community is that they enjoyed the FORGE Build session.”",
  );
  await expect(section(page).locator("figcaption")).toHaveText(
    "Tash, Community Manager, GDG Pretoria",
  );
});

test("event photos load as pre-sized WebP", async ({ page }) => {
  const photos = section(page).locator("img");
  await expect(photos).toHaveCount(11);

  for (const photo of await photos.all()) {
    await photo.scrollIntoViewIfNeeded();
    await expect(photo).toHaveAttribute("srcset", /\.webp \d+w/);
    await expect
      .poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
    expect(
      await photo.evaluate((img: HTMLImageElement) => img.currentSrc),
    ).toMatch(/\/photos\/[\w-]+-\d+\.webp$/);
  }
});

test("phone downloads a phone-sized photo, not the largest", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "phone");
  const photo = section(page).locator("img").first();
  await photo.scrollIntoViewIfNeeded();
  await expect
    .poll(() => photo.evaluate((img: HTMLImageElement) => img.currentSrc))
    // Pixel 7: 412px at 2.625x DPR needs ~1081 device px -> the 1280 file.
    .toMatch(/-(640|828|1080|1280)\.webp$/);
});
