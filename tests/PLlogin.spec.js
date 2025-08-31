const {test, expect}=require('playwright/test')


test("login page",async({page})=>{

    await page.goto('https://azqa.reloology.com/')


    //using below code page.getByAltText "check the images"

    const text=await page.getByAltText('Logo')
    await expect(text).toBeVisible()


    //username and password
       
    await page.click('[type="submit"]')

    await page.click('[title="Users"]')
   

})