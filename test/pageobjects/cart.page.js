import Page from './page.js';

class CartPage extends Page {
    get btnCheckout () { return $('[data-test="checkout"]'); }

    async clickCheckout () {
        await this.btnCheckout.click();
    }
}
export default new CartPage();
