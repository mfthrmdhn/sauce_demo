import {expect, Locator, Page} from '@playwright/test';

export class CartPage {
    private page: Page;
    private cartBadge: Locator;
    private itemQuantity: Locator;
    private itemName: Locator;
    private itemPrice: Locator;
    private removeFromCartButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartBadge = this.page.getByTestId('shopping_cart_badge');
        this.itemQuantity = this.page.getByTestId('cart-item-quantity');
        this.itemName = this.page.getByTestId('inventory-item-name');
        this.itemPrice = this.page.getByTestId('inventory-item-price');
        this.removeFromCartButton = this.page.getByRole('button', { name: 'Remove' })
    }

    async clickContinueShoppingButton() {
        await this.page.getByTestId('continue-shopping').click();
    }

    async clickCheckoutButton() {
        await this.page.getByTestId('checkout').click();
    }

    async removeItemsFromCart() {
        await this.removeFromCartButton.click();
    }

    async assertUsersInCartPage() {
        await expect(this.page.getByTestId('title')).toHaveText('Your Cart');
    }

    async assertItemsPriceInCart(price: number) {
        const text = await this.itemPrice.innerText();
        const itemPrices = parseFloat(text.replace('$', ''));
        expect(itemPrices).toEqual(price);
    }

    async assertItemsNameInCart(name: string) {
        expect(await this.itemName.innerText()).toEqual(name);
    }
}