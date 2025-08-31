import {test,expect} from '@playwright/test'
import {person} from '../pagesobject/login'

test ('loginwithpageobject',async({page})=>{

const obj=new person(page)

await obj.loginpage()
await obj.logindata("master@reloology.com","Password@12345")

})