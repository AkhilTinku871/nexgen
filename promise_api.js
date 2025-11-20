let p1=new Promise((resolve,reject)=>{
    setTimeout(() => {
        //resolve("resolved 1")
        reject(new Error("hello guys"))
    }, 1000);
})
let p2=new Promise((resolve,reject)=>{
    setTimeout(() => {
         resolve("resolved 2")
        //  reject(new Error("Error"))
    }, 2000);
})
let p3=new Promise((resolve,reject)=>{
    setTimeout(() => {
        resolve("resolved 3")
    }, 3000);
})
// let p= Promise.all([p1,p2,p3]) //all promises runs in an array
//let p = Promise.allSettled([p1,p2,p3])//returns the all promises even if one i=of it returns an error
//let p=Promise.race([p1,p2,p3])
// let p=Promise.any([p1,p2,p3])
//let p=Promise.resolve(58)
let p=Promise.reject(new Error("Error"))
p.then((value)=>{
    console.log(value)
})
// p1.then((value)=>{
//     console.log(value)
// })
// p2.then((value)=>{
//     console.log(value)
// })
// p3.then((value)=>{
//     console.log(value)
// })