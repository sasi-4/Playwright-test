

class salefor{

constructor(page)
{
this.page=page
this.username='#username'
this.password='#password'
}

async link(){
await this.page.goto("https://practicetestautomation.com/practice-test-login/")
}


async Login (username,password)
{
await this.page.fill(this.username, username)
await this.page.fill(this.password, password)
}

}

module.exports =  {salefor}
