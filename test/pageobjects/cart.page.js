const { $ } = require('@wdio/globals')
const Page = require('./page')

class CartPage extends Page {

    get cartIcon() { return $('.shopping_cart_link') }
    get cartBadge() { return $('.shopping_cart_badge') }
    get addButton() { return $('button[id*="add-to-cart"]') }
    get removeButton() { return $('button[id*="remove"]') }
    get cartItem() { return $('.cart_item') }
    get continueShoppingBtn() { return $('#continue-shopping') }

    async addItem() {
        await this.addButton.click()
        await expect(browser).toHaveUrl(expect.stringContaining('/inventory'))
    }

    async removeItem() {
        await this.removeButton.click()
        await expect(browser).toHaveUrl(expect.stringContaining('/inventory'))
    }

    async openCart() {
        await this.cartIcon.click()
        await expect(browser).toHaveUrl(expect.stringContaining('/cart'))
    }

    async verifyItemInCart() {
        await expect(this.cartItem).toBeDisplayed()
    }

    async continueShopping() {
        await this.continueShoppingBtn.click()
        await expect(browser).toHaveUrl(expect.stringContaining('/inventory'))
    }

    open() {
        return super.open('')
    }
}

module.exports = new CartPage()
