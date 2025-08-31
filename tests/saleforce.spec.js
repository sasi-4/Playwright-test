const {test, expect} =require('@playwright/test')
const {salefor }=require('../pagesobject/saleforceclass')
import salelogin from '../data/salelogin.json';



test.describe('Login Functionality - Data Driven', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new salefor(page);
    await loginPage.link();  // ✅ ஒரு முறை மட்டுமே
  });



  for (const data of salelogin) {
    test(`login with ${data.username}/${data.password}`, async ({ page }) => {
      const loginPage = new salefor(page);
      await loginPage.Login(data.username, data.password);
      // 💬 இங்க assertions சேர்க்கலாம்
    });
  }
});









// await page.locator('[type="email"]').fill('vidyar@testleaf.com')
// test.setTimeout(60000)
// await page.locator('#password').fill('Sales@123')
// await page.click('#Login')


// await page.locator('[title="App Launcher"]').click()














