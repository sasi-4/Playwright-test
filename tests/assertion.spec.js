const {test, expect}=require('playwright/test')


test ('assertion',async({page})=>{
    
    await page.goto('https://azqa.reloology.com/')

    //assertion for URL
    await expect(page).toHaveURL('https://azqa.reloology.com/')

    //assertion for title
    await expect(page).toHaveTitle('ReloOlogy')

    //assertion for inside text input
    const username= await page.locator('#user_email')
    await username.fill('master@reloology.com')
    await expect(username).toHaveValue('master@reloology.com')
    

    

    

})