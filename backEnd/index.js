//GET = asking the server for information.
//POST = giving the server new information.
const express=require("express");
const app=express();
const port=8080;
app.use(express.urlencoded({extended:true}))
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`)
})
app.get("/login",(req,res)=>{
    let { user,pass}=req.query;
    res.send(`You made a get Recquest ${user}`);
})
app.post("/login", (req, res) => {
    let { user, pass } =req.body;
    res.send(`You made a get Recquest ${user}`);
})