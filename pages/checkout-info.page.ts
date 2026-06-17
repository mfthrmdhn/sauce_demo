import {expect, Page} from '@playwright/test';
import {HomePage} from './home.page';

export class CheckoutInfoPage extends HomePage{
    constructor(page: Page) {
        super(page);
    }

    async inputFirstName(firstName: string) {
        await this.page.getByTestId('firstName').fill(firstName);
    }

    async inputLastName(lastName: string) {
        await this.page.getByTestId('lastName').fill(lastName);
    }

    async inputPostalCode(postalCode: string) {
        await this.page.getByTestId('postalCode').fill(postalCode);
    }

    async clickContinueButton() {
        await this.page.getByTestId('continue').click();
    }

    async clickCancelButton() {
        await this.page.getByTestId('cancel').click();
    }

    async assertUserInCheckoutInfoPage() {
        await expect(this.page).toHaveURL(/checkout-step-one/);
        await expect(this.page.getByTestId('title')).toHaveText('Checkout: Your Information');
    }
}