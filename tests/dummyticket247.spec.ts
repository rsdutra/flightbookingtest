import { test, expect } from "@playwright/test";

test('dummyticket247.com should not return a 500 error', async ({ page }) => {
  const response = await page.goto('https://dummyticket247.com/');
  if (response != null) expect(response.status()).not.toBe(500);
});
