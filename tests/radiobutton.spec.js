const {test, expect}=require('playwright/test')

test('radiobutton',async({page})=>{

await page.goto('https://azqa.reloology.com/')
//assertion for URL
await expect(page).toHaveURL('https://azqa.reloology.com/')

//Assertion for username
const username=await page.locator('#user_email')
await username.fill('master@reloology.com')
await expect(username).toHaveValue('master@reloology.com')

const password=await page.locator('#user_password')
await password.fill('Password@12345')
await expect(password).toHaveValue('Password@12345')

await page.click('[type="submit"]')
//assertion for successmessage
await expect(await page.getByText('Signed in successfully.')).toBeVisible()


await page.click('[href="/inspection_companies"]')

await page.click('[href="/inspection_companies/25607/edit"]')

await page.click('[href="#equipment"]')
//Radio button code
await page.locator("//label[@for='inspection_company_miscellaneous_setting_attributes_radon_monitoring_equipment_true']").check()
//assertion for radiobutton
await expect(await page.locator("//label[@for='inspection_company_miscellaneous_setting_attributes_radon_monitoring_equipment_true']")).toBeChecked()









})