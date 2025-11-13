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
  get resetButton(){return $('#reset_sidebar_link')} 
  get addButton() { return $('#add-to-cart-sauce-labs-backpack') }
  get cartIcon() { return $('.shopping_cart_link') }
  get backpackRemoveCartButton() {return $('remove-sauce-labs-backpack')}
  get allItemsButton() { return $('#inventory_sidebar_link') }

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

  async clickReset() {
   await this.menuButton.click()
   await this.addButton.click()
   await this.resetButton.click()
   await this.cartIcon.click()
   await expect(this.backpackRemoveCartButton).not.toBeDisplayed
  } 

  async allItems(){
   await this.cartIcon.click()
   await this.menuButton.click()
   await this.allItemsButton.click()
   await expect(browser).toHaveUrl(expect.stringContaining('/inventory'))
  }

  open(){
     return super.open('')
  }
}
module.exports = new MenuPage() 