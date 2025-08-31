
import {test,expect} from '@playwright/test'
export class reloology{

constructor(page){
this.page=page
this.userfield='[type="email"]'
this.passfield='[type="password"]'
//this.success='#notices'
//this.errormessage="//div[@id='notices']"
}

async method1()
{
  await this.page.goto("https://azqa.reloology.com/", {
    waitUntil: 'domcontentloaded', // faster and more reliable
    timeout: 30000 // optional: increase timeout to 30s if needed
  });
}

async method2(username,password){
await this.page.locator(this.userfield).fill(username)
await this.page.locator(this.passfield).fill(password)
await this.page.locator('[type="submit"]').click() 

if(username=="master@reloology.com" && password=="Password@12345"){

await expect(this.page.locator('#notices')).toHaveText("Signed in successfully.",{ timeout: 5000 }) 
}
else{
await expect(this.page.locator("#notices")).toHaveText("Invalid email or password.", { timeout: 5000 })

}

}

}