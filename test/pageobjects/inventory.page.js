import Page from './page.js';

class InventoryPage extends Page {
    get btnMenu () { return $('#react-burger-menu-btn'); }
    get btnLogout () { return $('#logout_sidebar_link'); }
    get cartIcon () { return $('.shopping_cart_link'); }
    get cartBadge () { return $('.shopping_cart_badge'); }
    get btnAddToCartBackpack () { return $('[data-test="add-to-cart-sauce-labs-backpack"]'); }
    get sortDropdown () { return $('[data-test="product-sort-container"]'); }
    get itemPrices () { return $$('.inventory_item_price'); }
    get itemNames () { return $$('.inventory_item_name'); }
    get linkTwitter () { return $('a[href="https://twitter.com/saucelabs"]'); }
    get linkFacebook () { return $('a[href="https://www.facebook.com/saucelabs"]'); }
    get linkLinkedIn () { return $('a[href="https://www.linkedin.com/company/sauce-labs/"]'); }

    async logout () {
        await this.btnMenu.click();
        await this.btnLogout.waitForClickable();
        await this.btnLogout.click();
    }

    async addBackpackToCart () {
        await this.btnAddToCartBackpack.click();
    }

    async openCart () {
        await this.cartIcon.click();
    }

    async getCartBadgeText () {
        return await this.cartBadge.getText();
    }

    async sortBy (value) {
        await this.sortDropdown.selectByAttribute('value', value);
    }

    async getPricesArray () {
        const prices = await Promise.all(
            await this.itemPrices.map(async (el) => parseFloat((await el.getText()).replace('$', '')))
        );
        return prices;
    }

    async getNamesArray () {
        const names = await Promise.all(
            await this.itemNames.map(async (el) => await el.getText())
        );
        return names;
    }

    async clickTwitterLink () {
        await this.linkTwitter.click();
    }
}
export default new InventoryPage();