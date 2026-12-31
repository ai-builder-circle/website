import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("builders section lists the three locked items", async ({ page }) => {
  const items = page
    .getByRole("region", { name: "What our builders do" })
    .getByRole("listitem");
  await expect(items).toHaveText([
    "01Weekly commitments.Every member commits to one thing a week and shows it the next.",
    "02Electives.Every builder picks a track: Data Engineering, Cloud, System Integration or Quality Assurance.",
    "03Community sessions.We run hands-on sessions for other communities, like DevFest.",
  ]);
});

test("how people get in is honest about closed applications", async ({
  page,
}) => {
  const getIn = page.getByRole("region", { name: "How people get in" });
  await expect(getIn).toContainText(
    "You get in by what you’ve built, not by signing up, and applications are closed for now.",
  );
  await expect(getIn).toContainText(
    "build something, finish it, and put it where people can see it.",
  );
  await expect(getIn.getByRole("link")).toHaveCount(0);
});

test("contact section repeats the CTA and shows the address", async ({
  page,
}) => {
  const contact = page.getByRole("region", { name: "Contact" });
  await expect(contact).toContainText(
    "Running an event, hiring builders, or want to work with us?",
  );
  const mailto = "mailto:kananelomofokeng@forgecommunity.dev";
  await expect(
    contact.getByRole("link", { name: "Email us" }),
  ).toHaveAttribute("href", mailto);
  await expect(
    contact.getByRole("link", { name: "kananelomofokeng@forgecommunity.dev" }),
  ).toHaveAttribute("href", mailto);
});

test("footer has the wordmark, tagline, location and links", async ({
  page,
}) => {
  const footer = page.locator("footer");
  await expect(footer.getByRole("img", { name: "FORGE" })).toBeVisible();
  await expect(footer).toContainText("A community of builders · Johannesburg");
  await expect(footer.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/company/forgecommunity",
  );
  await expect(footer.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/ai-builder-circle",
  );
});

test("no dead ends: a contact link is on screen at every scroll position", async ({
  page,
}) => {
  const height = await page.evaluate(() => document.body.scrollHeight);
  const step = await page.evaluate(() => Math.floor(window.innerHeight / 2));
  for (let y = 0; y <= height; y += step) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
    await expect(
      page.locator('a[href^="mailto:"]').filter({ visible: true }).first(),
      `no visible contact link at scrollY=${y}`,
    ).toBeInViewport();
  }
});

test("the header stays out of the way on the hero", async ({ page }) => {
  const header = page.locator("header");
  await expect(header).toBeHidden();
  await page.evaluate(() =>
    window.scrollTo({ top: window.innerHeight * 1.2, behavior: "instant" }),
  );
  await expect(header).toBeVisible();
  await expect(header.getByRole("link", { name: "Get in touch" })).toBeInViewport();
});
