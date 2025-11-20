// let a=document.getElementsByTagName("div")[0]
// //a.innerHTML="<h1>Hello Js</h1>"
// let d=document.createElement("p")//creating a paragraph tag and stores into an variable for innerHTML
// d.innerHTML="<i>Hi</i>"
//a.appendChild(d)//appending the d into a after the text
//a.prepend(d)//before the text
//a.before(d)
//a.after(d)
//a.replaceWith(d)
// setInterval(async function(){
//     document.querySelector("#light").classList.toggle("light")
// },300)
let colors = ["red", "yellow", "green", "blue"];
  let i = 0;
setInterval(async function(){
    document.querySelector("#light").style.background=colors[i]
    i=(i+1)%colors.length
},300)
