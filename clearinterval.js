let a=0
let again = setInterval(()=>{
a++
console.log(a)
    if(a==10){
        clearInterval(again)
    }
},5000)
