import { Page, expect } from "@playwright/test";

export class LoginPage {
    readonly page: Page;

    constructor(page: Page) {
    this.page = page;
    }

    // Locators
    readonly usernameInput = '[data-test="username"]';
    readonly passwordInput = '[data-test="password"]';   
    readonly loginButton = '[data-test="login-button"]';
    readonly errorMessage = '[data-test="error"]';
    readonly sidebarMenu = 'button:has-text("Open Menu")';
    readonly logoutButton = '[data-test="logout-sidebar-link"]';

    async navigateWeb() {
        await this.page.goto("/");
    }

    async login(username: string, password: string) {
        await this.page.fill(this.usernameInput, username);
        await this.page.fill(this.passwordInput, password);
        await this.page.click(this.loginButton);
    }

    async assertLoginSuccess() {
        await expect(this.page).toHaveURL(/inventory.html/);
    }

    async assertLoginFailed(expectedText: string) {
        await expect(this.page.locator(this.errorMessage)).toBeVisible();
        await expect(this.page.locator(this.errorMessage)).toContainText(expectedText);
    }

    async logout() {
        await this.page.click(this.sidebarMenu);
        await this.page.click(this.logoutButton);
        await expect(this.page.locator(this.usernameInput)).toBeVisible();
    }
}
