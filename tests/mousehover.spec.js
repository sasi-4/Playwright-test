const {test,expect}=require('@playwright/test')

test('mousehover',async({page})=>{

await page.goto('https://www.crio.do/qa-automation-testing/?leadform_open=true&utm_source=bing&utm_medium=qa-automation&utm_campaign=Automation-Generic&utm_term=testing%20automation&msclkid=53f80a8de46c11ccc59962ab6a83c02e')

const mouse=await page.locator('//div[@class="-mr-4 cursor-pointer text-sm "]')
const label=await page.locator('//a[@href="/fellowship-program-system-design/"]')

await mouse.hover()
await label.hover()

await page.waitForSelector('//a[@href="/fellowship-program-system-design/"]')
await page.waitForTimeout(5000)
await page.locator('//a[@href="/fellowship-program-system-design/"]').click()
await expect(page.locator('//button[text()="Get our Placement Stats"]')).toBeVisible()

await page.waitForSelector('//button[text()="Get our Placement Stats"]')

})