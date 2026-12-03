import {Locator, Page} from "@playwright/test"

export class LoginPage {

    readonly page: Page
    readonly usernameInputBox : Locator
    readonly passwordInputBox : Locator
    readonly loginButton : Locator

    constructor(page: Page){
        this.page = page
        this.usernameInputBox = page.locator("id=user-name")
        this.passwordInputBox = page.locator("id=password")
        this.loginButton = page.locator("id=login-button")
    }

    async openApplication(){
        await this.page.goto("https://www.saucedemo.com/")
    }

    async doLogin(usernameVal: string, passwordVal: string){
        await this.usernameInputBox.fill(usernameVal) //30 second delay by defaults - auto wait functionality
        await this.passwordInputBox.fill(passwordVal)
        await this.loginButton.click()
    }
}

