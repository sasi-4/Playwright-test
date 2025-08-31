import {test,expect} from '@playwright/test'
import { reloology } from '../pagesobject/pagelogin.js'
import { createso } from '../pagesobject/createso.js'


test.beforeEach("loginnewpage",async({page})=>{


const union=new reloology(page)
await union.method1()
await union.method2("master@reloology.com","Password@12345")

//await expect(this.page.locator("notices")).toHaveText("Invalid email or password.")

})


test("createSO",async({page})=>{
const SO=new createso(page)
await SO.AddSO()
})
