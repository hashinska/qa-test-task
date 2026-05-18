describe('Eviltester Input Form', () => {

    it('should submit form with valid data', async () => {
        await browser.url('https://testpages.eviltester.com/apps/client-server-form-validation/submit')

        await $('#firstname').setValue('OlenaTestUser')
        await $('#surname').setValue('HashinskaTester')
        await $('#age').setValue('26')

        // submit button перекритий footer, тому скролимо до нього перед кліком
        const submitBtn = await $('input[type="submit"]')
        await submitBtn.scrollIntoView({ block: 'center' })
        await submitBtn.click()

        // після успішного submit на сторінці з'являється текст "You submitted"
        await expect($('body')).toHaveText(expect.stringContaining('You submitted'))
    })
})