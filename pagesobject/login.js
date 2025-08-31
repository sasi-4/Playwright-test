
exports.person=

class person{
    constructor(page){

    this.page=page;
    this.user='[type="email"]'
    this.pass='[type="password"]'

    }

    
    async loginpage(){

        await this.page.goto("https://azqa.reloology.com/");
    }
    

    async logindata(username,password){

        await this.page.locator(this.user).fill(username)
        await this.page.locator(this.pass).fill(password)
        
        
    }
    

    
}










