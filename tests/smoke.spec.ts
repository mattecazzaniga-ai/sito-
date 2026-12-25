import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/storia",
  "/albo-doro",
  "/eventi-aziendali",
  "/contatti",
  "/privacy-policy",
  "/cookie-policy",
];

for (const route of routes) {
  test(`${route} loads with no console errors or horizontal overflow`, async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (error) => consoleErrors.push(error.message));

    const response = await page.goto(route, { waitUntil: "networkidle" });
    expect(response?.status()).toBe(200);

    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth);

    expect(consoleErrors).toEqual([]);
  });
}

test("navbar links reach their destination", async ({ page, isMobile }) => {
  test.skip(isMobile, "Desktop nav is hidden behind the mobile menu");
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Navigazione principale" })
    .getByRole("link", { name: "Contatti", exact: true })
    .click();
  await expect(page).toHaveURL(/\/contatti$/);
});

test("homepage title mentions the brand name", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Aziende in Campo/);
});
