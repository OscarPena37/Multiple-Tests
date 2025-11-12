const { $ } = require('@wdio/globals')
const page  = require('./page')

class MenuPage extends page {
  get menuButton() {return $('#react-burger-menu-btn')}
  get closeButton() {return $('#react-burger-cross-btn')}
  get allItems() {return $('#inventory_sidebar_link')}
  get about() {return $('#about_sidebar_link')}
  get logout() {return $('#logout_sidebar_link')}
  get menu() {return $('.bm-menu-wrap')}
  get about() {return $('#about_sidebar_link')}
  get sauceLabs() {return $('#__next')}
 
  async openMenu() {
     await this.menuButton.click()
     await expect(this.menu).toBeDisplayed()
  }

  async closeMenu() {
     await this.closeButton.click()
     await expect(this.menu).not.toBeDisplayed()
  }

  async clickLogout() {
     await this.logout.click()
     await expect(browser).toHaveUrl(expect.stringContaining('saucedemo'))
  }
  async clickAbout(){
   await this.about.click()
   expect(this.sauceLabs).toBeDisplayed()
  }

  open(){
     return super.open('')
  }
}
module.exports = new MenuPage() 