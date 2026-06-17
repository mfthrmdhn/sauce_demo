import {expect, Locator, Page} from '@playwright/test';

export class LoginPage {
    private page: Page;
    private readonly url: string;
    private loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.url = `${process.env.BASE_URL}`;
        this.loginButton = this.page.getByTestId('login-button');

    }

    async navigateToLoginPage() {
        await this.page.goto(this.url);
        await expect(this.page).toHaveURL(this.url);
        await expect(this.loginButton).toBeVisible({ timeout: 10000});
    }

    async inputUsername(username: string) {
        await this.page.getByTestId('username').fill(username);
    }

    async inputPassword(password: string) {
        await this.page.getByTestId('password').fill(password);
    }

    async clickLoginButton() {
        await this.loginButton.click();
    }

    async assertUserInLoginPage() {
        await expect(this.loginButton).toBeVisible();
    }
}