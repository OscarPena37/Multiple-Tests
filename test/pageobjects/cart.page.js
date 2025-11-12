const { $ } = require('@wdio/globals')
const Page = require('./page')

class CartPage extends Page {

    get cartIcon() { return $('.shopping_cart_link') }
    get cartBadge() { return $('.shopping_cart_badge') }
    get addButton() { return $('#add-to-cart-sauce-labs-backpack') }
    get removeButton() { return $('#remove-sauce-labs-backpack') }
    get cartItem() { return $('.cart_item') }
    get continueShoppingBtn() { return $('#continue-shopping') }

    async addItem() {
        await this.addButton.click()
        await expect(this.removeButton).toBeDisplayed()
    }

    async removeItem() {
        await this.removeButton.click()
        await expect(this.removeButton).not.toBeDisplayed()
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

    async addBackpackItemTest() {
        await this.removeButton.click()
        await this.addButton.click()
        await this.cartIcon.click()
        await expect(this.cartItem).toBeDisplayed()
    }
    
    async removeItemTest() {
        await this.removeButton.click()
        await this.addButton.click()
        await this.removeButton.click()
    }
    open() {
        return super.open('')
    }
}

module.exports = new CartPage()
