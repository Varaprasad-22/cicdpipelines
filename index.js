const express=require('express');
const app=express();
const port=3000;

app.get('/',(req,res)=>{
    res.send("Hello from Docker");
})

app.get("/api",(req,res)=>{
    res.json({ message: "Simple  backend running!" });
})
app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
})
