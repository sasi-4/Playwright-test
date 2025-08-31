const {test, expect}=require('playwright/test')


test ('multiple dropdown',async({page})=>{


await page.goto('https://azqa.reloology.com')
await expect(page).toHaveURL('https://azqa.reloology.com')

const username=await page.locator('[type="email"]')
username.fill('master@reloology.com')
await expect(username).toHaveValue('master@reloology.com')


const password=await page.locator('[type="password"]')
password.fill('Password@12345')
await expect(password).toHaveValue('Password@12345')


await page.click('[type="submit"]')


await page.click('//button[@class="btn btn-info btn-block btn-primary form-control form-control-sm"]')


await page.click("//ul[@class='select2-selection__rendered']")


const drop=await page.$$("//ul[@class='select2-selection__rendered']")


for(const ddd of drop)
{
const value=ddd.innerText()
if((await value).includes('aes')||(await value).includes('aers'))
{
    await ddd.click()
    await page.click('#advance_search_submit')
}
await page.waitForTimeout(5000)
 }







})