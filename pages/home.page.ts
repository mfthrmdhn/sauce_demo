import {expect, Locator, Page} from '@playwright/test';

export class HomePage {
    protected page: Page;
    private readonly url: string;
    private openMenuButton: Locator;
    private addToCartButton: Locator;
    private shoppingCartButton: Locator;
    private ProductItemsName: Locator;
    protected cartBadge: Locator;

    constructor(page: Page) {
        this.page = page;
        this.url = `${process.env.BASE_URL}/inventory.html`;
        this.openMenuButton = this.page.getByTestId('open-menu');
        this.shoppingCartButton = this.page.getByTestId('shopping-cart-link');
        this.ProductItemsName = this.page.getByTestId('inventory-item-name');
        this.addToCartButton = this.page.getByTestId('shopping-cart-link');
        this.cartBadge = this.page.getByTestId('shopping-cart-badge');
    }

    async navigateToHomePage() {
        await this.page.goto('inventory.html');
        await expect(this.page).toHaveURL(this.url);
    }

    async clickAddToCartButton() {
        await this.addToCartButton.click();
    }

    async chooseRandomProduct() {
        const randomIndex = Math.floor(Math.random() * 5);
        await this.ProductItemsName.nth(randomIndex).click();
    }

    async chooseProductByName(name: string) {
        await this.ProductItemsName.filter({ hasText: /`${name}`/ }).click();
    }

    async clickShoppingCartButton() {
        await this.shoppingCartButton.click();
    }

    async assertProductInCart(numberOfProducts: number) {
        await expect(this.cartBadge).toBeVisible();
        await expect(this.cartBadge).toHaveText(numberOfProducts.toString());
    }

    async assertUserLoggedIn() {
        await expect(this.page).toHaveURL(this.url);
        await expect(this.openMenuButton).toBeVisible();
    }
}