const express=require('express')
const mongoose=require('mongoose')
const productRouter=require('../product/routes/productRoute')
const port=3000;
const app=express()
app.use(express.json())
mongoose
  .connect(
    "mongodb+srv://suhaima313:LXLBXAjx80uTR61t@cluster0.f8hrz.mongodb.net/productDB?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => console.log("database connected"))
  .catch(() => console.log("error connection db"));






app.use('/',productRouter)
app.listen(port,() =>{
    console.log(`server running on port ${port} `)
})