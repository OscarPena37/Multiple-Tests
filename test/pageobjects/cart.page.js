const { $ } = require('@wdio/globals')
const Page = require('./page')

class CartPage extends Page {

    get cartIcon() { return $('.shopping_cart_link') }
    get cartBadge() { return $('.shopping_cart_badge') }
    get addBackpack() { return $('#add-to-cart-sauce-labs-backpack') }
    get removeBackpack() { return $('#remove-sauce-labs-backpack') }
    get removeBikelamp() {return $('#remove-sauce-labs-bike-light')}
    get cartItem() { return $('.cart_item') }
    get continueShoppingBtn() { return $('#continue-shopping') }
    get CartRemoveButton() { return $('btn btn_secondary btn_small cart_button') }
    get addBikeLamp() { return $('#add-to-cart-sauce-labs-bike-light') }
    get checkout() {return $('#checkout')}
    get backpackName() {return $('#item_4_title_link')}

    async addItem() {
        await this.addBackpack.click()
        await expect(this.removeBackpack).toBeDisplayed()
    }

    async removeItem() {
        await this.removeBackpack.click()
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
        await this.removeBackpack.click()
        await this.addBackpack.click()
        await this.cartIcon.click()
        await expect(this.cartItem).toBeDisplayed()
    }

    async removeMultipleItems() {
        await this.addBackpack.click()
        await this.addBikeLamp.click()
        await this.cartIcon.click()
        await this.removeBackpack.click()
        await this.removeBikelamp.click()
        await expect(this.CartRemoveButton).not.toBeDisplayed()
    }

        async checkoutTest() {
        await this.cartIcon.click()
        await this.checkout.click()
        await expect(browser).toHaveUrl(expect.stringContaining('/checkout'))
    }

        async correctItemTest() {
        await this.addBackpack.click()
        await this.cartIcon.click()
        await this.backpackName.click()
        await expect(browser).toHaveUrl(expect.stringContaining('/inventory-item.html?id=4'))
    }
    
    async removeItemTest() {
        await this.removeBackpack.click()
        await this.addBackpack.click()
        await this.removeBackpack.click()
    }
    open() {
        return super.open('')
    }
}

module.exports = new CartPage()
