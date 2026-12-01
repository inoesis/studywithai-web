import { test, expect } from "@playwright/test";
import { APP_URL as APP, SITE_URL as SITE } from "../lib/site";

// Public site (STAI-14, moved here in STAI-91): no login, so no auth fixture.
// Origins come from env (playwright.config.ts loads the same .env files as Next).
test.describe("Public pages", () => {
  for (const [path, title] of [
    ["/pricing", /pricing/i],
    ["/about", /about/i],
    ["/blog", /blog/i],
    ["/contact", /contact/i],
  ] as const) {
    test(`${path} loads with its own title and canonical URL`, async ({
      page,
    }) => {
      await page.goto(path);
      await expect(page).toHaveTitle(title);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `${SITE}${path}`,
      );
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    });
  }

  test("home links Log in, Sign up and Marketplace to the app", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(
      page.getByRole("link", { name: /log in/i }).first(),
    ).toHaveAttribute("href", `${APP}/login`);
    await expect(
      page.locator(`a[href="${APP}/signup"]`).first(),
    ).toBeAttached();
    await expect(
      page.locator(`a[href="${APP}/marketplace"]`).first(),
    ).toBeAttached();
  });

  test("pricing shows packages, or says prices are unavailable", async ({
    page,
  }) => {
    await page.goto("/pricing");
    await expect(
      page
        .getByRole("link", { name: /get started/i })
        .first()
        .or(page.getByText(/couldn't load prices/i)),
    ).toBeVisible();
  });

  test("a blog post renders its Markdown as HTML", async ({ page }) => {
    await page.goto("/blog");
    await page.locator("main li h2 a").first().click();
    await expect(page).toHaveURL(/\/blog\/.+/);
    await expect(page.locator("article h2").first()).toBeVisible();
    await expect(page.locator("article")).not.toContainText("## ");
  });

  test("an unknown blog post is a 404", async ({ page }) => {
    const res = await page.goto("/blog/no-such-post");
    expect(res?.status()).toBe(404);
  });

  test("sitemap and robots are served", async ({ request }) => {
    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.ok()).toBeTruthy();
    const xml = await sitemap.text();
    for (const p of ["/pricing", "/about", "/blog", "/contact", "/blog/"]) {
      expect(xml).toContain(`${SITE}${p}`);
    }
    const robots = await request.get("/robots.txt");
    expect(await robots.text()).toContain(
      `Sitemap: ${SITE}/sitemap.xml`,
    );
  });
});
