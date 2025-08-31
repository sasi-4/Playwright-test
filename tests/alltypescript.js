// import { arrayBuffer } from "stream/consumers";
// let i:number=1;
// while(i<=10)
//     {console.log("whileloop 1to10"+i)
//         i++
//     }
//     for(let i=0;i<=10;i++){
//         console.log(i)
//     }
// //single dimensional array
// var x:string="sana"
// console.log(x)
// let y:[string,number]=["sana",23]
// console.log(y)
// let fruits:string[]=["apple","banana","orange"]
// for(let j in fruits){
//     console.log(fruits[j])
// }
// for(let k=0;k<fruits.length;k++)
// {
//     console.log(fruits[k])
// }
// //two dimensional array
// var myarray:(string|number)[][]=[["abc",23],['xyz',99]]
// console.log(myarray)
// //Named Function with parameters
// function add(x:number,y:number):number{
// return x+y
// }
// console.log("output in function: "+add(100,200))
// //Anonymous Function
// var greeting=function(x:string,y:string):string{
//     return x+y
// }
// console.log("anonymous function:  "+greeting('sasi','kumar'))
// //Optional Function
// function sum(greeting:string,  name?:string):string{
// return greeting+" "+name
// }
// console.log("optional function  "+sum('Sasi','Dv'))
// console.log("optional function  "+sum('Dv'))
// // var x:number=2;
// // while(x=10)
// //     {
// //         console.log("even number"+x)
// //         x++
// //     }
// // var y:number=10
// // while(y>1){
// //     console.log("dec"+y)
// //     y--
// // }
var x = "jack";
console.log(x);
var rd = 123;
console.log(rd);
var bd = true;
console.log(bd);
var a = 1;
var b = 2;
console.log(a + b);
var c = 21;
c = "sana";
c = 123;
console.log(c);
// SINGLE ARRAY
var lin = ["sasi", "kumar", "g"];
console.log(lin);
//MULTI ARRAY
var line = ["sasi", "kumar", "g", 123, true];
console.log(line);
//MULTI ARRAY WITH INDEX
var lineS = ["sasi", "kumar", "g", 123, true];
console.log(lineS[2]);
//FOR LOOP
for (var i = 0; i < lineS.length; i++) {
    console.log(lineS[i]);
}
//FOR LOOP in
for (var j in lineS) {
    console.log(lineS[j]);
}
