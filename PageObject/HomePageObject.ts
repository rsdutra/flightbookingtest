import { type Page, type Locator, expect } from '@playwright/test';

export class HomePageObject {
    readonly page: Page;
    readonly passengerDropdown: Locator;
    readonly adultInput: Locator;
    readonly fromInput: Locator;
    readonly toInput: Locator;
    readonly departDateInput: Locator;
    readonly searchButton: Locator;
    readonly resultsContainer: Locator;

    constructor(page: Page) {
        this.page = page;
        this.passengerDropdown = page.locator('.omg-custom-passenger-val');
        this.adultInput = page.locator('#passenger-adult-no');
        this.fromInput = page.locator('#input_1_4');
        this.toInput = page.locator('#input_1_3');
        this.departDateInput = page.locator('#input_1_5');
        this.searchButton = page.locator('#omg-btn-search-flights');
        this.resultsContainer = page.locator('.flights.omg-api-flights');
    }

    async goto() {
        await this.page.goto('https://dummyticket247.com/');
    }

    async selectPassengers(adults: string) {
        await this.passengerDropdown.click();
        await this.adultInput.fill(adults);
    }

    async enterFromDestination(from: string) {
        await this.fromInput.click();
        await this.fromInput.pressSequentially(from);
        await this.page.waitForSelector('#eac-container-input_1_4 > ul[style*="display: block"]', { timeout: 10000 });
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');
    }

    async enterToDestination(to: string) {
        await this.toInput.click();
        await this.toInput.pressSequentially(to);
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');
    }

    async selectDepartDate(date: string) {
        await this.departDateInput.pressSequentially(date);
        await this.departDateInput.press('Enter');
    }

    async searchFlights() {
        await this.searchButton.click();
    }

    async verifyResultsVisible() {
        await expect(this.resultsContainer).toBeVisible({ timeout: 60000 });
    }
}
