import {test, expect} from '@playwright/test'




test('test1',async({page})=>{
await page.goto('https://chatgpt.com/')
})

test('test2',async({page})=>{
await page.goto('https://platform.testleaf.com/#/')
})