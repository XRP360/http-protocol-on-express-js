import express from "express";
const app = express() ;
const port = process.env.PORT || 3000 ;

app.get("/" , (req , res) => {
  res.send("Hello ali world!");
  console.log(req.rawHeader);
})
app.get("/about" , (req , res) => {
  res.send("I am engineer!")
})

app.get("/contact" , (req , res) => {
  res.send("09196398650!")
})
app.listen(port , ()=> {
  console.log(`Server is running on ${port}`)
});