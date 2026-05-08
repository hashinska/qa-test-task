import { $ } from '@wdio/globals'
import Page from './page.js';

class CartPage extends Page {
    get btnCheckout () { return $('[data-test="checkout"]'); }
}
export default new CartPage();