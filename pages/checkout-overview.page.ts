import {expect, Page} from '@playwright/test';
import {CheckoutInfoPage} from "./checkout-info.page";

export class CheckoutOverviewPage extends CheckoutInfoPage{
    constructor(page: Page) {
        super(page);
    }

    async clickFinishButton() {
        await this.page.getByTestId('finish').click();
    }

    async getItemsName() {
        return await this.page.getByTestId('inventory-item-name').innerText();
    }

    async getItemsPrice() {
        const price = await this.page.getByTestId('inventory-item-price').innerText();
        return parseFloat(price.replace('$', ''));
    }

    async getPaymentInfoValue() {
        return await this.page.getByTestId('payment-info-value').innerText();
    }

    async getShippingInfoValue() {
        return await this.page.getByTestId('shipping-info-value').innerText();
    }

    async getSubTotalValue() {
        const subTotal = await this.page.getByTestId('subtotal-label').innerText();
        return parseFloat(subTotal.replace('Item total: $', ''));
    }

    async getTaxValue() {
        const tax = await this.page.getByTestId('tax-label').innerText();
        return parseFloat(tax.replace('Tax: $', ''));
    }

    async getGrandTotalValue() {
        const grandTotal = await this.page.getByTestId('total-label').innerText();
        return parseFloat(grandTotal.replace('Total: $', ''));
    }

    async assertUserInCheckoutOverviewPage() {
        await expect(this.page).toHaveURL(/checkout-step-two/);
        await expect(this.page.getByTestId('title')).toHaveText('Checkout: Overview');
    }

    async assertCheckoutItemsOverview(itemsName: string, itemsPrice: number) {
        expect(await this.getItemsName()).toEqual(itemsName);
        expect(await this.getItemsPrice()).toEqual(itemsPrice);
        expect(await this.getPaymentInfoValue()).toMatch(/SauceCard/);
        expect(await this.getShippingInfoValue()).toEqual('Free Pony Express Delivery!');
        expect(await this.getSubTotalValue()).toEqual(itemsPrice);
        const tax = await this.getTaxValue();
        expect(await this.getGrandTotalValue()).toEqual(itemsPrice + tax);
    }
}