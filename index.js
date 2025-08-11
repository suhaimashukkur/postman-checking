const express=require('express')
const mongoose=require('mongoose')
const productRouter=require('../product/routes/productRoute')
const port=3000;
const app=express()
app.use(express.json())






app.use('/',productRouter)
app.listen(port,() =>{
    console.log(`server running on port ${port} `)
})