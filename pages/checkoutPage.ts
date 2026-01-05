import { Page, expect } from "@playwright/test";

export class CheckoutPage {
    readonly page: Page;

    constructor(page: Page) {
    this.page = page;
    }

    // Locators
    readonly cartBadge = '[data-test="shopping-cart-link"]';
    readonly checkoutButton = '[data-test="checkout"]';
    readonly addToCartButtonProduct = '[data-test="add-to-cart-sauce-labs-backpack"]';
    readonly numberProductInCart= ('.shopping_cart_badge');    
    readonly customerFirstName = '[data-test="firstName"]';
    readonly customerLastName = '[data-test="lastName"]';
    readonly customerPostalCode = '[data-test="postalCode"]';
    readonly continueButton = '[data-test="continue"]';
    readonly errorCustomerInformationRequired = '[data-test="error"]';
    readonly finishButton = ('#finish')
    readonly successCheckout = ('.complete-header')

    async addProductToCart() {
        await this.page.click(this.addToCartButtonProduct);
        await expect(this.page.locator(this.numberProductInCart)).toBeVisible();
    }

    async openCartPage() {
        await this.page.click(this.cartBadge);
        await expect(this.page.locator(this.checkoutButton)).toBeVisible();
    }

    async clickCheckoutButton() {
        await this.page.click(this.checkoutButton);
        await expect(this.page.locator(this.customerFirstName)).toBeVisible();
    }

    async inputFirstName(first_name: string) {
        await this.page.fill(this.customerFirstName, first_name)
    }

    async inputLastName(last_name: string) {
        await this.page.fill(this.customerLastName, last_name)
    }

    async inputPostalCode(postal_code: string) {
        await this.page.fill(this.customerPostalCode, postal_code)
    }

    async clickContinueButton() {
        await this.page.click(this.continueButton);
    }

    async clickFinishButton() {
        await this.page.click(this.finishButton);
    }

    async assertSuccessOrder(expectedText: string) {
        await expect(this.page.locator(this.successCheckout)).toBeVisible();
        await expect(this.page.locator(this.successCheckout)).toContainText(expectedText);
    }

    async assertCustomerInformationRequired(expectedText: string) {
        await expect(this.page.locator(this.errorCustomerInformationRequired)).toBeVisible();
        await expect(this.page.locator(this.errorCustomerInformationRequired)).toContainText(expectedText);
    }
}