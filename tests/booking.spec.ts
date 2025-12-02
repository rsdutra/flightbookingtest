import { test } from '@playwright/test';
import { HomePageObject } from '../PageObject/HomePageObject';

test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status === 'failed') {
        await page.pause();
    }
});

test('should search for flights with 2 adults from CGH to POA', async ({ page }) => {
    const homePage = new HomePageObject(page);

    // 1. Navigate to the site
    await homePage.goto();

    // 2. Set Passengers: 2 Adults
    await homePage.selectPassengers("2");

    // 3. Fill From: CGH - São Paulo, Brazil
    await homePage.enterFromDestination('CGH');

    // 4. Fill To: POA - Porto Alegre, Brazil
    await homePage.enterToDestination('POA');

    // 5. Fill Depart Date: Today + 3 days
    const today = new Date();
    const futureDate = new Date(today);
    futureDate.setDate(today.getDate() + 3);

    // Format date as MM/DD/YYYY
    const formattedDate = futureDate.toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric'
    });

    await homePage.selectDepartDate(formattedDate);

    // 6. Click Search Flights
    await homePage.searchFlights();

    // 7. Verify Results
    await homePage.verifyResultsVisible();
});
