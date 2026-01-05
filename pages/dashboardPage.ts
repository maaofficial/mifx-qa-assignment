import { Page, expect } from "@playwright/test";

export class DashboardPage {
    readonly page: Page;

    constructor(page: Page) {
    this.page = page;
    }

    // Locators
    readonly productCard = ('div.inventory_item_label')
    readonly productName = (':text("Sauce Labs Backpack")')
    readonly descriptionDetailProduct = ('div.inventory_details_desc.large_size')

    async verifyListProductInDashboard() {
        await expect(this.page.locator(this.productCard)).toBeVisible();
    }

    async openProductDetail() {
        await this.page.click(this.productName);
        await expect(this.page.locator(this.descriptionDetailProduct)).toBeVisible();
    }
}