import { $ } from '@wdio/globals'
import Page from './page.js';

class LoginPage extends Page {
    get inputUsername () { return $('[data-test="username"]'); }
    get inputPassword () { return $('[data-test="password"]'); }
    get btnSubmit () { return $('[data-test="login-button"]'); }
    get errorContainer () { return $('[data-test="error"]'); }

    // Використовуємо метод батьківського класу Page
    open () {
        return super.open('');
    }

    async login (username, password) {
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.btnSubmit.click();
    }
}
export default new LoginPage();