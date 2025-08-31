import {test,expect,chromium} from '@playwright/test'

test('interviewpart',async()=>{
//what is context
   const browser=await chromium.launch()
   const context=await browser.newContext()
   const page=await context.newPage()

   await page.goto("https://jmeter.apache.org/")
   


})