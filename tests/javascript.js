//SCOPE

//global scope, block scope, function scope
const name="Global Scope: I am sasi"//global variable assign pannurathu

function first(){
const name="Block scope: I am jack"
if(true){
    const name="Function scope: I am marvel"
    console.log(name)
}
console.log(name)
}
console.log(name)
first()





//Hoisting, keyword illama enna variable eruko athalam automatic ha var ha aduthukum
function hoisting(){
    a =10
    let b=20
}
hoisting()
console.log("hoisting ="+a) //10
//console.log(b) //refrence error



//const with object

const person={
myname:"sasi",age:30
}
person.myname="dashvanth"
console.log(person)

//const with array  
const personarr=["cars","fruits"]
personarr.push(123)  //push method last la varum
console.log(personarr)

//const with push & unshift
const insert=["red","blue","green"]
insert.unshift("Yellow")  //kudukara value ha first la varum
console.log(insert)
insert.shift()            //first value remove pannum
console.log(insert)
insert.pop()              //Last value remove pannum
console.log(insert)


const kk=["apple","mango","grape"]
const val=kk.indexOf("mango")
console.log(val)

//MAP method()
const product=["banana","root","terminal"]
const productkey=product.map((ele)=>{return "*"+ele})
console.log(productkey)

//FILTER method()
const think=[1,4,5,6,7,11,13]
const ice=think.filter((ele)=>{return ele>7})
console.log(ice)


//how to find string

let len="sasikumar"
console.log(len.length)


//how to use Uppercase & lowercase
let upper="sasikumar"
console.log(upper.toUpperCase())
console.log(upper.toLowerCase())

//how to use charat()
let str="hello"
console.log(str.charAt(3))

//how to use "Includes"
let inc="welcome to java"
console.log(inc.includes("java"))


//how to use "indexof"
let ofi="hawai"
console.log(ofi.indexOf("a"))

//how to use "trim"
let triname = "  John  ";
console.log(name.trim());




