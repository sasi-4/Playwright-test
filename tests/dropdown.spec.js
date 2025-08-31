const {test, expect}=require('@playwright/test')

test('dropdown',async({page})=>{

await page.goto('https://azqa.reloology.com/')
await expect(page).toHaveURL('https://azqa.reloology.com/')

const username=await page.locator('[type="email"]')
username.fill('master@reloology.com')
await expect(username).toHaveValue('master@reloology.com')

const password=await page.locator('[type="password"]')
password.fill('Password@12345')
await expect(password).toHaveValue('Password@12345')

await page.click('[type="submit"]')

await page.locator('text=200186').click()
//dropdown1
await page.locator('#inspection_owner_id').selectOption('Aezion Reloology')//visible text
//dropdown2
//await page.locator('#inspection_owner_id').selectOption({label: ''Aezion Reloology''}) //using label & visible text
//dropdown3
//await page.locator('#inspection_owner_id').selectOption({value: 'Aezion Reloology'}) //using value
//dropdown4
//await page.locator('#inspection_owner_id').selectOption({index: 1})




//await page.locator('#inspection_owner_id').selectOption({label:'Aezion Reloology'})//using label & visible text
//First assertion for dropdown
const dropdown=await page.locator('#inspection_owner_id option')
await expect(dropdown).toHaveCount(35) //34

//second assertion for dropdown
const dropdown2=await page.$$('#inspection_owner_id option')
await expect(dropdown2.length).toBe(35)



/*const dropdown=await page.$$('#inspection_owner_id')

let status=false
for(const dd of dropdown )
    {
let value=await dd.textContent()
if (value.includes('Aezion Reloology'))

    {
        status=true
        break;
    }



}*/











})