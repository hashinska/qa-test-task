import loginPage from '../pageobjects/login.page.js'
import inventoryPage from '../pageobjects/inventory.page.js'
import cartPage from '../pageobjects/cart.page.js'
import checkoutPage from '../pageobjects/checkout.page.js'

describe('Checkout Tests', () => {
    
    beforeEach(async () => {
        await loginPage.open()
        await browser.execute('window.localStorage.clear()')
        await browser.refresh()
        await loginPage.login('standard_user', 'secret_sauce')
    })

    it('TC8: should complete a purchase successfully', async () => {
        await inventoryPage.btnAddToCartBackpack.click()
        await inventoryPage.cartIcon.click()
        
        await cartPage.btnCheckout.waitForClickable()
        await cartPage.btnCheckout.click()

        await checkoutPage.inputFirstName.setValue('Oleksandr')
        await checkoutPage.inputLastName.setValue('Muchak')
        await checkoutPage.inputPostalCode.setValue('29000')
        await checkoutPage.btnContinue.click()

        await checkoutPage.btnFinish.waitForClickable()
        await checkoutPage.btnFinish.click()
        await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!')
    })

    it('TC9: checkout with empty cart redirects to form', async () => {
        await inventoryPage.cartIcon.click()
        await cartPage.btnCheckout.click()
        await expect(browser).toHaveUrl(expect.stringContaining('/checkout-step-one.html')) 
    })
})