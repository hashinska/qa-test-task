import loginPage from '../pageobjects/login.page.js'
import inventoryPage from '../pageobjects/inventory.page.js'

describe('Inventory Tests', () => {
    
    beforeEach(async () => {
        await loginPage.open()
        await loginPage.login('standard_user', 'secret_sauce')
    })

    it('TC4: should logout successfully', async () => {
        await inventoryPage.logout()
        await expect(browser).toHaveUrl('https://www.saucedemo.com/')
        await expect(loginPage.btnSubmit).toBeDisplayed()
    })

    it('TC5: should save the cart after logout', async () => {
        await inventoryPage.addBackpackToCart()
        await inventoryPage.logout()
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
            await inventoryPage.sortBy(option.value)
            
            if (option.type === 'price') {
                const prices = await inventoryPage.getPricesArray()
                const sortedPrices = [...prices].sort((a, b) => option.value === 'lohi' ? a - b : b - a)
                expect(prices).toEqual(sortedPrices)
            } else {
                const names = await inventoryPage.getNamesArray()
                const sortedNames = [...names].sort()
                if (option.value === 'za') sortedNames.reverse()
                expect(names).toEqual(sortedNames)
            }
        }
    })

    it('TC7: Twitter link opens in a new tab', async () => {
        const originalWindow = await browser.getWindowHandle()

        await inventoryPage.clickTwitterLink()
        await browser.pause(1500)

        // перевіряємо що нова вкладка відкрилась
        const allWindows = await browser.getWindowHandles()
        expect(allWindows.length).toBe(2)

        // перемикаємось і одразу читаємо URL (Twitter може автоматично закрити вкладку)
        const newWindow = allWindows.find(w => w !== originalWindow)
        await browser.switchToWindow(newWindow)
        // Twitter редіректить на x.com після зміни назви, тому висталений фільтр twitter або xcom
        const currentUrl = await browser.getUrl()
        expect(currentUrl).toMatch(/x\.com|twitter\.com/)

        await browser.switchToWindow(originalWindow)
    })
})