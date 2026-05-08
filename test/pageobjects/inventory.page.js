import { $, $$ } from '@wdio/globals'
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
}
export default new InventoryPage();