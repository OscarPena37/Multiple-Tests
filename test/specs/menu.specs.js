const loginPage = require('../pageobjects/login.page')
const MenuPage = require('../pageobjects/menu.page')

describe('HAMBURGERRRR test', () => {
    beforeEach (async () => {
        await loginPage.open ()
        await loginPage.login('standard_user', 'secret_sauce')
    })

    it('should open menu', async () => {
        await MenuPage.openMenu()
    })

    it('should close menu', async () => {
        await MenuPage.openMenu()
        await MenuPage.closeMenu()
    })

    it('should logout from menu', async () => {
        await MenuPage.openMenu()
        await MenuPage.clickLogout()
    })
    it('should open about menu', async () => {
        await MenuPage.openMenu()
        await MenuPage.clickAbout()
    })
})
 