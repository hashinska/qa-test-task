import { faker } from '@faker-js/faker'
import loginPage from '../pageobjects/login.page.js'
import inventoryPage from '../pageobjects/inventory.page.js'
import cartPage from '../pageobjects/cart.page.js'
import checkoutPage from '../pageobjects/checkout.page.js'

describe('Checkout Tests', () => {
    
    beforeEach(async () => {
        await loginPage.open()
        await loginPage.login('standard_user', 'secret_sauce')
    })

    it('TC8: should complete a purchase successfully', async () => {
        const firstName = faker.person.firstName()
        const lastName = faker.person.lastName()
        // постал код - 5 рандомних чисел.
        const postalCode = String(Math.floor(10000 + Math.random() * 90000))

        await inventoryPage.addBackpackToCart()
        await inventoryPage.openCart()
        await cartPage.clickCheckout()

        await checkoutPage.fillForm(firstName, lastName, postalCode)
        await checkoutPage.finish()

        await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!')
    })

    it('TC9: should show error when checkout with empty cart (BUG-001)', async () => {
        await inventoryPage.openCart()
        await cartPage.clickCheckout()

        await expect(loginPage.errorContainer).toBeDisplayed()
        await expect(loginPage.errorContainer).toHaveText(expect.stringContaining('Cart is empty'))
    })
})