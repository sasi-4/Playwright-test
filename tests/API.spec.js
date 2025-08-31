import {test, expect} from '@playwright/test'

test('apigetlist',async({request})=>{


               const apigetlist=await request.get('https://reqres.in/api/users?page=2')
               console.log(await apigetlist.json())
})


let userid;
test.only('postapi',async({request})=>{

              const postapi=await request.post('https://reqres.in/api/users',
              {             
              data:{name:"kumar",job:"trainer"},
              headers:{"Accept":"application/json"}
              })
              
console.log(await postapi.json())
const res=await postapi.json()
userid=res.id
})












