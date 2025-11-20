// let a= setTimeout(function(){
// alert("hello people")
// },5000)
// let num=prompt("do you want to clear the timeout")
// if("n"===num){
//     clearTimeout(a)
// }
//console.log(a)
const mul=(a,b)=>{
    console.log("namaste")
   return a+b
}
let res=setInterval(async ()=>{
let result=mul(2,5)
console.log(result)
document.getElementById("hi").classList.toggle(result)},3000)
setTimeout(()=>{clearInterval(res)},5000)
//to add the numbers by using the function
function sum(a,b){
    return a+b
}
console.log(sum(2,2))
//to add the numbers by using the arrow function
let sum=(a,b)=>{
    return a+b
}
console.log(sum(2,2))