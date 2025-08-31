//const {test, expect}=require ('@playwright/test')

import {test, expect} from '@playwright/test'


test('alllocator',async({page})=>{


await page.goto('https://www.demoblaze.com/index.html')

const links=await page.$$('a')


for(const link of links)
{
const tc=await link.textContent()
console.log(tc)
}


})

