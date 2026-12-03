import {test as baseTest} from "@playwright/test"
import {LoginPage} from "../pages/LoginPage"
import {InventoryPage} from "../pages/InventoryPage"

type PomFixtureType = {
    loginPage : LoginPage;
    inventoryPage : InventoryPage;
}

export const test = baseTest.extend<PomFixtureType>({
    loginPage : async({page},use) =>{
        const loginPageObj = new LoginPage(page);
        use(loginPageObj)
    },

    inventoryPage : async({page},use) =>{
        const inventoryPageObj = new InventoryPage(page);
        use(inventoryPageObj)
    }
})