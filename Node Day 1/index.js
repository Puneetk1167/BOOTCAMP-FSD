// console.log("Backend logic")
// console.log("Backend logic")

// const math = require("./math")
// console.log(math,"math");
// console.log(math.add(3,4));
// console.log(math.subtract(4,3));




const express = require("express")
// console.log(express)
const app = express()
// console.log(app);
app.get("/home",(req,res)=>{
    // console.log(req,"request")
    // console.log(res,"response")
    res.send("Home Page")
})
app.get("/about",(req,res)=>{
    res.send("About Page")
})
app.get("/contact",(req,res)=>{
    res.send("Contact Page")
})


app.listen(3000,()=>{    //syntax
console.log("server is running in 3000")
})