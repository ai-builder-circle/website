import { expect, test, type Page } from "@playwright/test";

const section = (page: Page) =>
  page.getByRole("region", { name: "What we’ve shipped" });

const card = (page: Page, name: string) =>
  section(page)
    .getByRole("article")
    .filter({ has: page.getByRole("heading", { level: 3, name, exact: true }) });

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Rebook comes first, with its founders credited", async ({ page }) => {
  await expect(section(page).getByRole("heading", { level: 3 })).toHaveText([
    "Rebook",
    "FraudFence SA",
    "Study Sessions platform",
    "FORGE tracker",
    "DSA practice repo",
  ]);
  const rebook = card(page, "Rebook");
  await expect(rebook).toContainText("FORGE’s flagship project");
  await expect(rebook.locator("dl > div")).toHaveText([
    "FoundersKananelo, Symphorose, Rotshidzwa, Banele",
    "Project managerOratile",
    "System designTlhompho",
    "StatusIn development",
  ]);
});

test("every project shows its real status", async ({ page }) => {
  for (const [name, status] of [
    ["Rebook", "In development"],
    ["FraudFence SA", "Prototype, built at HackSecure 2026"],
    ["Study Sessions platform", "Shipped, August 2026"],
    ["FORGE tracker", "Live"],
    ["DSA practice repo", "For members"],
  ]) {
    await expect(card(page, name).locator("dd").last()).toHaveText(status);
  }
});

test("projects have no links", async ({ page }) => {
  await expect(section(page).getByRole("link")).toHaveCount(0);
});

test("the Rebook poster loads uncropped at 4:5", async ({ page }) => {
  const poster = section(page).getByRole("img", {
    name: "Rebook poster: Same street. Finally met.",
  });
  await poster.scrollIntoViewIfNeeded();
  await expect
    .poll(() => poster.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);
  const box = await poster.boundingBox();
  expect(box!.width / box!.height).toBeCloseTo(4 / 5, 1);
});
