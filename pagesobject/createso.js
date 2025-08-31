 
 export class createso{



    constructor(page){
        this.page=page
       
  }

  async AddSO(){
    
    await this.page.locator('[href="/inspection_orders/search"]').click()//createSO
    await this.page.locator('[role="combobox"]',{ timeout: 5000 }).click()
    

  
    //customer
    await this.page.locator('[class="selection"]',{ timeout: 5000 }).click()
    

    await this.page.locator('//input[@type="search"]',{ timeout: 5000 }).fill("legal display")

    await this.page.keyboard.press('Enter');//customer
    


    await this.page.locator('#file_number').fill("fileno162025")//filenumber
    await this.page.locator('[placeholder="Search or enter file number"]').press('Enter');
    await this.page.selectOption('[name="inspection_order[corporate_client_id]"]',{value:"602"})
    await this.page.selectOption('[name="inspection_order[customer_office_id]"]',{value:"307"})
    await this.page.selectOption('[name="inspection_order[customer_id]"]',{value:'1159'})
    await this.page.locator('[placeholder="Enter first name here"]').fill("sana")
    await this.page.locator('[placeholder="Enter street address"]').nth(1).fill("big street")
    await this.page.locator('[placeholder="Enter city"]').fill("Frisco")
    await this.page.selectOption('[name="inspection_order[inspections_attributes][0][address_attributes][region_id]"]',{value:"44"})
    await this.page.locator('[placeholder="Enter zip / postal code"]').fill("75034")//zipcode


    const SOT=await this.page.locator('.select2 inspection_type inspection_type_id select2-hidden-accessible')
    await SOT.click()
    const SOTDD=await this.page.locator('select2-search__field')
    await SOTDD.fill("AZN GENERAL")
    await this.page.keyboard.press('Enter');
    await SOT.click()
    await SOTDD.fill("AZN WINTERIZATION")
    await this.page.keyboard.press('Enter');













    




    
  }
 }