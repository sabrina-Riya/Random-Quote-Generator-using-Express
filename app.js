const express=require("express");
const app=express();  //is used to .get,.post,.listen capabilities
//opened the shop
//to open the shutter we listen 

app.listen(3000);

const quote=["Do the hardest work first thing in the morning","Take care of your hearts","Make your future self proud","Plant the seeds today to get the fruits tomorrow"];
app.get("/",(req,res)=>{
  res.send(quote[Math.floor(Math.random()*quote.length)]);
});


//math.random gives number between 0 to 1 . so to generate huge index we multiply math.randome with the length 
//and then floor it with math.floor