const loginPage = require('../pageobjects/login.page')
const menuPage = require('../pageobjects/menu.page')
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

     it('should return to all items', async () => {
        await MenuPage.allItems()
    })
    
    it('should reset app state', async () => {
        await MenuPage.clickReset()
    })

    it('should open about menu', async () => {
        await MenuPage.openMenu()
        await MenuPage.clickAbout()
    })
    
 })
 