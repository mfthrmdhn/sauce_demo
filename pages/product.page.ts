import {expect, Locator, Page} from '@playwright/test';
import {HomePage} from "./home.page";

export class ProductPage extends HomePage{
    private addToCartProductPageButton: Locator;
    private backToProductsButton: Locator;
    private removeFromCartProductPageButton: Locator;

    constructor(page: Page) {
        super(page);
        this.addToCartProductPageButton = this.page.getByTestId('add-to-cart');
        this.removeFromCartProductPageButton = this.page.getByTestId('remove');
        this.backToProductsButton = this.page.getByTestId('back-to-products');
    }

    async addToCart() {
        await this.addToCartProductPageButton.click();
    }

    async assertAddToCartButtonClicked() {
        await expect(this.removeFromCartProductPageButton).toBeVisible();
    }

    async getTextPrice() {
        const price = await this.page.getByTestId('inventory-item-price').innerText();
        return parseFloat(price.replace('$', ''));
    }

    getTextProductName() {
        return this.page.getByTestId('inventory-item-name').innerText();
    }

    async assertUsersInProductPage() {
        await expect(this.backToProductsButton).toBeVisible({timeout: 10000});
    }
}