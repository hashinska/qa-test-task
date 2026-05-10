import Page from './page.js';

class CheckoutPage extends Page {
    get inputFirstName () { return $('[data-test="firstName"]'); }
    get inputLastName () { return $('[data-test="lastName"]'); }
    get inputPostalCode () { return $('[data-test="postalCode"]'); }
    get btnContinue () { return $('[data-test="continue"]'); }
    get btnFinish () { return $('[data-test="finish"]'); }
    get completeHeader () { return $('.complete-header'); }
    get cancelButton () { return $('[data-test="cancel"]'); }

    async fillForm (firstName, lastName, postalCode) {
        await this.inputFirstName.setValue(firstName);
        await this.inputLastName.setValue(lastName);
        await this.inputPostalCode.setValue(postalCode);
        await this.btnContinue.click();
    }

    async finish () {
        await this.btnFinish.waitForClickable();
        await this.btnFinish.click();
    }
}
export default new CheckoutPage();
