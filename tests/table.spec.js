import {test,expect} from '@playwright/test'



test('table',async({page})=>
{
await page.goto('https://testautomationpractice.blogspot.com/')
const tableid=await page.locator('//table[@name="BookTable"]')


const row=await tableid.locator('tbody tr')
console.log("number of row",await row.count())
expect(await row.count()).toBe(7)


const column=await tableid.locator('tbody tr th')
console.log("no of column",await column.count())
//expect(await column.count()).toBe(4)
})