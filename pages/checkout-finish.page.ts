import {expect, Locator, Page} from '@playwright/test';
import {HomePage} from './home.page';

export class CheckoutFinishPage extends HomePage{
    private backToHomeButton: Locator;

    constructor(page: Page) {
        super(page);
        this.backToHomeButton = this.page.getByTestId('back-to-products');
    }

    async assertUserInCheckoutFinishPage() {
        await expect(this.page).toHaveURL(/checkout-complete/);
        await expect(this.page.getByTestId('title')).toHaveText('Checkout: Complete!');
        await expect(this.backToHomeButton).toBeVisible()
    }

    async clickBackToHomeButton() {
        await this.backToHomeButton.click();
    }
}