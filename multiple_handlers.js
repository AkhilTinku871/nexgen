let p1 = new Promise((resolve,reject)=>{
    setTimeout(() => {
        alert("hello i am resoved")
        resolve(1)
    }, 2000);
})
p1.then(()=>{
    console.log("congratulations this promise is resolved")
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            resolve(4)
        }, 6000);
    }).then((add)=>{
        let a = add*2
    console.log(a)
    })
})
p1.then(()=>{
    alert("akhil")
})

