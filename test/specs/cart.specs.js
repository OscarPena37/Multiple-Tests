const LoginPage = require('../pageobjects/login.page')
const CartPage = require('../pageobjects/cart.page')
const cartPage = require('../pageobjects/cart.page')

describe('Cart Page Testssss', () => {

    beforeEach(async () => {
        await LoginPage.open()
        await LoginPage.login('standard_user', 'secret_sauce')
    })

    it('should add item to cart', async () => {
        await CartPage.addItem()
    })

    it('should open cart and verify item', async () => {
        await CartPage.addBackpackItemTest()
    })

    it('should remove item', async () => {
        await CartPage.removeItemTest()
    })

    it('should remove multiple items', async () => {
        await CartPage.removeMultipleItems()
    })

    it('should go to checkout', async () => {
        await CartPage.checkoutTest()
    })

    it('should go to correct item', async () => {
        await CartPage.correctItemTest()
    })

    it('should continue shopping from cart', async () => {
        await CartPage.openCart()
        await CartPage.continueShopping()
    }) 
})
 