import { test, expect } from '@playwright/test';
import {LoginPage} from "../pages/login.page";
import {HomePage} from "../pages/home.page";
import {ProductPage} from "../pages/product.page";
import {CartPage} from "../pages/cart.page";
import {CheckoutOverviewPage} from "../pages/checkout-overview.page";
import {CheckoutInfoPage} from "../pages/checkout-info.page";
import {CheckoutFinishPage} from "../pages/checkout-finish.page";

const credentials = {
    firstName: 'standard',
    lastName: 'user',
    postalCode: '12345',
    username: 'standard_user',
    password: 'secret_sauce'
}

test.describe('E2E checkout products', () => {
    let productPrice: number;
    let productName: string;

    test('E2E checkout products', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const cartPage = new CartPage(page);
        const checkoutInfoPage = new CheckoutInfoPage(page);
        const checkoutOverviewPage = new CheckoutOverviewPage(page);
        const checkoutFinishPage = new CheckoutFinishPage(page);

        await test.step('Login', async () => {
            await loginPage.navigateToLoginPage();
            await loginPage.inputUsername(credentials.username);
            await loginPage.inputPassword(credentials.password);
            await loginPage.clickLoginButton();
            await homePage.assertUserLoggedIn();
        });

        await test.step('Choose products', async () => {
            await homePage.chooseRandomProduct();
        })

        await test.step('Add product to Cart via Product Details', async () => {
            await productPage.assertUsersInProductPage();
            //store product price and name to be used in the next steps
            productPrice = await productPage.getTextPrice();
            productName = await productPage.getTextProductName();
            await productPage.addToCart();
            await productPage.assertAddToCartButtonClicked();
            await productPage.assertProductInCart(1);
        });

        await test.step('Go to Cart and assert items', async () => {
            await productPage.clickShoppingCartButton();
            await cartPage.assertUsersInCartPage();
            await cartPage.assertItemsNameInCart(productName);
            await cartPage.assertItemsPriceInCart(productPrice);
        });

        await test.step('Checkout items', async () => {
            await cartPage.clickCheckoutButton();
            await checkoutInfoPage.assertUserInCheckoutInfoPage();

            await checkoutInfoPage.inputFirstName(credentials.firstName);
            await checkoutInfoPage.inputLastName(credentials.lastName);
            await checkoutInfoPage.inputPostalCode(credentials.postalCode);
            await checkoutInfoPage.clickContinueButton();
            await checkoutOverviewPage.assertUserInCheckoutOverviewPage();
            await checkoutOverviewPage.assertCheckoutItemsOverview(productName, productPrice);
        });

        await test.step('Finish Checkout', async () => {
            await checkoutOverviewPage.clickFinishButton();
            await checkoutFinishPage.assertUserInCheckoutFinishPage();
            await checkoutFinishPage.clickBackToHomeButton();
            await homePage.assertUserLoggedIn();
        })
    })
})
