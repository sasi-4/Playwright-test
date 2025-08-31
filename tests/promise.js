
const dup=promiss((resolve,reject)=>{

let i=1+9

if(i==10){
    resolve ("success"+i)
}else{
    reject("failed"+i)
}

console.log(dup)
})