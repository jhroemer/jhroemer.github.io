import { test, expect, type Page } from "@playwright/test";
import GET_https_public_api_bsky_app_xrpc_app_bsky_feed_getPo_post_2F3ljphoefymc2l_ZS1KSLN from "./mocks/GET_https_public.api.bsky.app_xrpc_app.bsky.feed.getPo.post%2F3ljphoefymc2l_ZS1KSLN";

export const setupFixtures = async (
  page: Page,
  fixtures: { url: string; response: unknown }[]
) => {
  await Promise.all(
    fixtures.map(async (fixture) => {
      await page.route(fixture.url, async (route) => {
        await route.fulfill({ json: fixture.response });
      });
    })
  );
};

test("Root page", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });

  await page.goto("/", {
    waitUntil: "networkidle",
  });

  await expect(page).toHaveScreenshot("root-light.webp");

  await page.emulateMedia({ colorScheme: "dark" });

  await expect(page).toHaveScreenshot("root-dark.webp");
});

test("About page", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });

  await page.goto("/about", {
    waitUntil: "networkidle",
  });

  await expect(page).toHaveScreenshot("about-light.webp");

  await page.emulateMedia({ colorScheme: "dark" });

  await expect(page).toHaveScreenshot("about-dark.webp");
});

test("Blog/writing page", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });

  await page.goto("/writing", {
    waitUntil: "networkidle",
  });

  await expect(page).toHaveScreenshot("blog-light.webp");

  await page.emulateMedia({ colorScheme: "dark" });

  await expect(page).toHaveScreenshot("blog-dark.webp");
});

test("Projects page", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });

  await page.goto("/projects", {
    waitUntil: "networkidle",
  });

  await expect(page).toHaveScreenshot("projects-light.webp");

  await page.emulateMedia({ colorScheme: "dark" });

  await expect(page).toHaveScreenshot("projects-dark.webp");
});

test("Blog comments", async ({ page }) => {
  setupFixtures(page, [
    GET_https_public_api_bsky_app_xrpc_app_bsky_feed_getPo_post_2F3ljphoefymc2l_ZS1KSLN,
  ]);

  await page.emulateMedia({ colorScheme: "light" });

  await page.goto("/writing/jheys-exploding-layers", {
    waitUntil: "networkidle",
  });

  await page.evaluate(() => {
    window.scrollTo(0, document.body.scrollHeight);
  });

  await expect(page).toHaveScreenshot("blog-comments-light.webp");

  await page.emulateMedia({ colorScheme: "dark" });

  await expect(page).toHaveScreenshot("blog-comments-dark.webp");
});
