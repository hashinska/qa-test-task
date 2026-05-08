import { $ } from '@wdio/globals'
import Page from './page.js';

class CheckoutPage extends Page {
    get inputFirstName () { return $('[data-test="firstName"]'); }
    get inputLastName () { return $('[data-test="lastName"]'); }
    get inputPostalCode () { return $('[data-test="postalCode"]'); }
    get btnContinue () { return $('[data-test="continue"]'); }
    get btnFinish () { return $('[data-test="finish"]'); }
    get completeHeader () { return $('.complete-header'); }
}
export default new CheckoutPage();