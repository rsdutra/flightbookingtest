// navigation.spec.ts

import { test, expect, type Page } from '@playwright/test';

// Define the base URL for navigation
const BASE_URL = 'https://dummyticket247.com';

// 1. Define the list of unique href attributes (relative paths)
const navigationPaths = [
    '/',
    '/contact-us/',
];

// Define a group of tests for the primary navigation links
test.describe('Primary Navigation Links Presence Check', () => {

    // Navigate to the base page once before all tests in this block
    test.beforeEach(async ({ page }) => {
        await page.goto(BASE_URL);
        // Optional: Wait for the main menu to be visible
        await expect(page.locator('#primary-site-navigation-desktop')).toBeVisible({ timeout: 15000 });
    });

    // 2. Use a loop to run the same test for every path in the list
    for (const path of navigationPaths) {
        const url = BASE_URL + path;
        test(`should verify the presence of navigation link with href="${url}"`, async ({ page }) => {

            // 3. Construct the CSS selector using the href attribute
            // The selector finds an <a> element that has the specific href attribute
            const selector = `ul#ast-hf-menu-1 > li > a[href="${url}"]`;

            // 4. Find the element using the selector
            const linkElement = page.locator(selector);

            // 5. Assertion: Expect the element to be visible on the page
            // We use a longer timeout just in case of slow loading
            await expect(linkElement).toBeVisible({ timeout: 10000 });
        });
    }
});