const LoginPage = require('../pageobjects/login.page')
const CartPage = require('../pageobjects/cart.page')

describe('Cart Page Testssss', () => {

    beforeEach(async () => {
        await LoginPage.open()
        await LoginPage.login('standard_user', 'secret_sauce')
    })

    it('should add item to cart', async () => {
        await CartPage.addItem()
    })

    it('should open cart and verify item', async () => {
        await CartPage.addItem()
        await CartPage.openCart()
        await CartPage.verifyItemInCart()
    })

    it('should remove item', async () => {
        await CartPage.addItem()
        await CartPage.removeItem()
    })

    it('should continue shopping from cart', async () => {
        await CartPage.openCart()
        await CartPage.continueShopping()
    })

})
