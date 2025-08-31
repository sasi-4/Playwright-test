const {test, expect}=require('playwright/test')


test('all locator',async({page})=>{

await page.goto('https://azqa.reloology.com/')
//using placeholder locator
await page.getByPlaceholder('Email').type('master@reloology.com')
await page.getByPlaceholder('Password').type('Password@12345')


//using role locator
await page.locator('[type="submit"]').click()

//using text locator
await expect(await page.getByText('Signed in successfully.')).toBeVisible()
})