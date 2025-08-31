const {test,expect}=require('playwright/test')

test('alertwindow',async({page})=>{

await page.goto("https://azqa.reloology.com")
await expect(page).toHaveURL("https://azqa.reloology.com")


const username=await page.locator('[type="email"]')
username.fill('master@reloology.com')
await expect(username).toHaveValue('master@reloology.com')


const password=await page.locator('[type="password"]')
password.fill('Password@12345')
await expect(password).toHaveValue('Password@12345')


await page.click('[type="submit"]')

//alert code
page.on('dialog',async ({dialog})=>{

expect(dialog.type()).tocontains('Alerts')
await dialog.dismiss()   //await dialog.accept()

})












})