const express=require('express')
const Product=require('../model/productModel')
const router=express.Router();

router.post('/add-products', async(req,res) =>{
   
        const products=new Product({
            name:req.body.name,
            price:req.body.price
        })
         try{
        const savedProducts= await products.save()
        res.status(201).json({status:true,data:savedProducts})
    }
    catch(err){
        res.status(404).json({ message:err.message})
    }

})

router.get('/get-product',async(req,res) =>{
    try{

        const  product =await Product.find()
        if(product){
            res.status(201).json({status:true,data:product})
        }
    }catch(err){
        res.status(404).json({ message:err.message})


    }
})
router.get('/get-product/:id',async(req,res) =>{
    try{

        const  product =await Product.findById(req.params.id)
        if(product){
            res.status(201).json({status:true,data:product})
        }
    }catch(err){
        res.status(404).json({ message:err.message})


    }
})

router.put('/update-product/:id',async(req,res) =>{
    try{

        const  product =await Product.findByIdAndUpdate(req.params.id, req.body,        
            { new: true }   )
        if(product){
            res.status(201).json({status:true,data:product})
        }
    }catch(err){
        res.status(404).json({ message:err.message})


    }
})

router.delete('/delete-product/:id',async(req,res) =>{
    try{

        const  product =await Product.findByIdAndDelete(req.params.id)
        if(product){
            res.status(201).json({status:true,data:product})
        }
    }catch(err){
        res.status(404).json({ message:err.message})


    }
})



module.exports =router;
