import {test} from '../fixtures/common-fixtures'

test("Verification of cart2",async({loginPage,commonUtils}) =>{
    
    //CommonUtilObj.encryptData('secret_saurce')
    const decryptedUserName = commonUtils.decryptData(process.env.USER_NAME!)
    const decryptedPassword = commonUtils.decryptData(process.env.PASSWORD!)


    await loginPage.openApplication()
    await loginPage.doLogin(decryptedUserName,decryptedPassword)

})