import loginPage from '../pageobjects/login.page.js'

describe('Authentication Tests', () => {
    
    beforeEach(async () => {
        await loginPage.open()
        await browser.execute('window.localStorage.clear()')
        await browser.refresh()
    })

    it('TC1: should login with valid credentials', async () => {
        await loginPage.login('standard_user', 'secret_sauce')
        await expect(browser).toHaveUrl(expect.stringContaining('/inventory.html'))
    })

    it('TC2: should show error for invalid password', async () => {
        await loginPage.login('standard_user', 'wrong_password')
        await expect(loginPage.errorContainer).toBeDisplayed()
    })

    it('TC3: should show error for locked out user', async () => {
        await loginPage.login('locked_out_user', 'secret_sauce')
        await expect(loginPage.errorContainer).toHaveText(expect.stringContaining('locked out'))
    })
})