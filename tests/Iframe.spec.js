const framess=await page.frame('name or url') //name or url
await frames.fill('field locator','given the input')



const frames1=await page.framelocator('frame locator only id,class').locator('field locator')
await frames1.fill('')