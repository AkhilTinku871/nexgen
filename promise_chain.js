let p1 = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log("resolve after two seconds")
        resolve(58)
    },2000)
})
p1.then((value)=>{
    console.log(value)
    return new Promise((resolve,reject)=>{
       setTimeout(()=>{resolve("Promise 2")},1000) 
    })
}).then((value)=>{
    console.log("we are done")
    return 2
})
let p3 = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        reject("this is an error!")
    },3000)
}).then((value)=>{
       console.log(value)
})