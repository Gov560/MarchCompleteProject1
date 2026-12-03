import {Locator, Page} from "@playwright/test"

export class InventoryPage {
      readonly page: Page;
      readonly AddToCartButton : Locator;
      readonly RemoveButton : Locator;
      readonly cartIcon : Locator;
      readonly inventoryPageTitle : Locator;

      constructor(page: Page){
        this.page = page;
        this.inventoryPageTitle = page.locator('[data-test="title"]')
        this.AddToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')
        this.RemoveButton = page.locator('[data-test="remove-sauce-labs-backpack"]')
        this.cartIcon = page.locator('[data-test="shopping-cart-link"]')
      }
      
      async backPackAddToCart(){
        await this.AddToCartButton.click()
      }

      async goToCart(){
        await this.cartIcon.click()
      }
}