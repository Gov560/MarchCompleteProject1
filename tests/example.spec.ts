import {expect} from '@playwright/test';
import {test} from '../fixtures/pom-fixtures'

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwsright/);
});

test.skip('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
})

test.skip("Buying of the product",async({page,loginPage})=>{
    await loginPage.openApplication()
    await loginPage.doLogin("standard_user","secret_sauce")
})
