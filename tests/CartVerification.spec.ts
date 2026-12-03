import {expect} from "@playwright/test"
//import { LoginPage } from "../pages/LoginPage"
//import { InventoryPage } from "../pages/InventoryPage";
//import { log } from "node:console";
import {test} from '../fixtures/pom-fixtures'

/*test("Verification of cart",async({page}) =>{
    //Login into the application
    const loginPageObj = new LoginPage(page);
    await loginPageObj.openApplication()
    await loginPageObj.doLogin("standard_user","secret_sauce")

    //Added assertion
    const inventoryPageObj = new InventoryPage(page);
    await expect(inventoryPageObj.inventoryPageTitle).toHaveText('Products')

    await expect(inventoryPageObj.AddToCartButton).toBeVisible()
    await inventoryPageObj.backPackAddToCart()

    await expect(inventoryPageObj.cartIcon).toHaveText("1")
    await expect(inventoryPageObj.RemoveButton).toBeVisible()

    await inventoryPageObj.goToCart()


})*/

test("Verification of cart",async({page,loginPage}) =>{
    //console.log(process.env.BASE_URL);
    //console.log(process.env.USER_NAME);
    //console.log(process.env.PASSWORD);
    await loginPage.openApplication()
    await loginPage.doLogin(process.env.USER_NAME!,process.env.PASSWORD!)
})

//test("Buying of the product")