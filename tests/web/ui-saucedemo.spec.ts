import { test } from "@playwright/test";
import { LoginPage } from "../../pages/loginPage.ts";
import { DashboardPage } from "../../pages/dashboardPage.ts"
import { CheckoutPage } from "../../pages/checkoutPage.ts";
import * as testData from "../../data-test-web/user-data.json";

test.describe("Saucedemo UI Automation", () => {
    let loginPage: LoginPage;
    let dashboardPage: DashboardPage;
    let checkoutPage: CheckoutPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigateWeb();
    });

    test("TC-001 - As a user, able to Login with valid credentials", async () => {
    const { username, password } = testData.validUser;

        await loginPage.login(username, password);
        await loginPage.assertLoginSuccess;
    });

    test('TC-003 - As a user, verify product list display', async ({ page }) => {
        dashboardPage = new DashboardPage(page);

        const { username, password } = testData.validUser;

        await loginPage.login(username, password);
        await loginPage.assertLoginSuccess;
        await dashboardPage.verifyListProductInDashboard;
    });

    test('TC-004 - As a user, able to open product detail', async ({ page }) => {
        dashboardPage = new DashboardPage(page);

        const { username, password } = testData.validUser;

        await loginPage.login(username, password);
        await loginPage.assertLoginSuccess;
        await dashboardPage.openProductDetail();
    });

    test('TC-008 - As a user, able to checkout product', async ({ page }) => {
        checkoutPage = new CheckoutPage(page);

        const { username, password } = testData.validUser;
        const { first_name } = testData.firstName;
        const { last_name } = testData.lastName;
        const { postal_code } = testData.postalCode;


        await loginPage.login(username, password);
        await loginPage.assertLoginSuccess;
        
        await checkoutPage.addProductToCart();
        await checkoutPage.openCartPage();
        await checkoutPage.clickCheckoutButton();
        await checkoutPage.inputFirstName(first_name);
        await checkoutPage.inputLastName(last_name);
        await checkoutPage.inputPostalCode(postal_code);
        await checkoutPage.clickContinueButton();
        await checkoutPage.clickFinishButton();
        await checkoutPage.assertSuccessOrder("Thank you for your order!");
    });

    test("TC-015 - As a user, able to logout", async () => {
    const { username, password } = testData.validUser;

        await loginPage.login(username, password);
        await loginPage.logout();
    });

    test("TC-017 - As a user, not able to login with incorrect password", async () => {
        const { username, password } = testData.invalidPassword;

        await loginPage.login(username, password);
        await loginPage.assertLoginFailed("Epic sadface: Username and password do not match any user in this service");
    });

    test("TC-018 - As a user, not able to login with incorrect username", async () => {
        const { username, password } = testData.invalidUsername;

        await loginPage.login(username, password);
        await loginPage.assertLoginFailed("Epic sadface: Username and password do not match any user in this service");
    });

    test("TC-021 - As a user, not able to login with 'locked_out_user'", async () => {
        const { username, password } = testData.lockedUser;

        await loginPage.login(username, password);
        await loginPage.assertLoginFailed("Epic sadface: Sorry, this user has been locked out.");
    });

    test('TC-0023 - As a user, not able to checkout with empty information', async ({ page }) => {
        checkoutPage = new CheckoutPage(page);
        const { username, password } = testData.validUser;


        await loginPage.login(username, password);
        await loginPage.assertLoginSuccess;
        
        await checkoutPage.addProductToCart();
        await checkoutPage.openCartPage();
        await checkoutPage.clickCheckoutButton();
        await checkoutPage.clickContinueButton();
        await checkoutPage.assertCustomerInformationRequired("Error: First Name is required")
    });

    test('TC-0024 - As a user, not able to checkout with only First Name', async ({ page }) => {
        checkoutPage = new CheckoutPage(page);
        const { username, password } = testData.validUser;
        const { first_name } = testData.firstName;

        await loginPage.login(username, password);
        await loginPage.assertLoginSuccess;
        
        await checkoutPage.addProductToCart();
        await checkoutPage.openCartPage();
        await checkoutPage.clickCheckoutButton();
        await checkoutPage.inputFirstName(first_name);
        await checkoutPage.clickContinueButton();
        await checkoutPage.assertCustomerInformationRequired("Error: Last Name is required")
    });
});