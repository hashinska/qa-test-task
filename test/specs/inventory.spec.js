import loginPage from '../pageobjects/login.page.js'
import inventoryPage from '../pageobjects/inventory.page.js'

describe('Inventory Tests', () => {
    
    beforeEach(async () => {
        await loginPage.open()
        await browser.execute('window.localStorage.clear()')
        await browser.refresh()
        await loginPage.login('standard_user', 'secret_sauce')
    })

    it('TC4: should logout successfully', async () => {
        await inventoryPage.btnMenu.click()
        await inventoryPage.btnLogout.waitForClickable()
        await inventoryPage.btnLogout.click()
        await expect(browser).toHaveUrl('https://www.saucedemo.com/')
        await expect(loginPage.btnSubmit).toBeDisplayed()
    })

    it('TC5: should save the cart after logout', async () => {
        await inventoryPage.btnAddToCartBackpack.click()
        await inventoryPage.btnMenu.click()
        await inventoryPage.btnLogout.waitForClickable()
        await inventoryPage.btnLogout.click()
        await loginPage.login('standard_user', 'secret_sauce')
        await expect(inventoryPage.cartBadge).toHaveText('1')
    })

    it('TC6: should sort products by all options', async () => {
        const sortOptions = [
            { value: 'lohi', type: 'price' },
            { value: 'hilo', type: 'price' },
            { value: 'az', type: 'name' },
            { value: 'za', type: 'name' }
        ]

        for (const option of sortOptions) {
            await inventoryPage.sortDropdown.selectByAttribute('value', option.value)
            
            if (option.type === 'price') {
                const prices = await Promise.all(await inventoryPage.itemPrices.map(async (el) => parseFloat((await el.getText()).replace('$', ''))))
                const sortedPrices = [...prices].sort((a, b) => option.value === 'lohi' ? a - b : b - a)
                expect(prices).toEqual(sortedPrices)
            } else {
                const names = await Promise.all(await inventoryPage.itemNames.map(async (el) => await el.getText()))
                const sortedNames = [...names].sort()
                if (option.value === 'za') sortedNames.reverse()
                expect(names).toEqual(sortedNames)
            }
        }
    })

    it('TC7: should verify footer social links exist', async () => {
        await expect(inventoryPage.linkTwitter).toBeDisplayed()
        await expect(inventoryPage.linkFacebook).toBeDisplayed()
        await expect(inventoryPage.linkLinkedIn).toBeDisplayed()
    })
})