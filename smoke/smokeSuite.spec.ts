import test from "@playwright/test";

test("First automation testcase", async ({ page }) => {
  await page.goto("https://google.com");
  await page.locator("//textarea[@title='Search']").fill("playwright");
  await page.keyboard.press("Enter");

  await page.waitForTimeout(5000);
});

test("Second automation testcase", async ({ page }) => {
  await page.goto("https://google.com");
  await page.locator("//textarea[@title='Search']").fill("playwright");
  await page.keyboard.press("Enter");

  await page.waitForTimeout(5000);
});
