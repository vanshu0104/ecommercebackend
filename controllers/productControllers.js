const productModel=require('../models/productModel')
const slugify=require('slugify')
const fs=require('fs')

const createProductController = async(req,res)=>{
    try{
        const {name,price,quantity,description,category}=req.fields
        const {photo}=req.files
        if(!name)
        {
            res.status(404).send({Error:"Name is required"})
        }
        if(!price)
        {
            res.status(404).send({Error:"Price is required"})
        }
        if(!quantity)
        {
            res.status(404).send({Error:"Quantity is required"})
        }
        if(!description)
        {
            res.status(404).send({Error:"Description is required"})
        }
        if(!category)
        {
            res.status(404).send({Error:"Category is required"})
        }
        if(!photo && photo.size>100000)
        {
            res.status(404).send({Error:"Photo is required and it should be less than 1MB"})
        }
        let product=new productModel({...req.fields,slug:slugify(name)})
        if(photo)
        {
            product.photo.data=fs.readFileSync(photo.path)
            product.photo.contentType=photo.type
        }
        await product.save()
        res.status(200).send({
            success:true,
            message:"Product Created Successfully",
            product
        })

    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error in Creating the Product"
        })
    }
}

const getAllProductsController = async(req,res)=>{
    try{
        let products = await productModel.find({}).select("-photo").limit(10).sort({createdAt:-1}).populate("category")
        res.status(200).send({
            success:true,
            message:"Got all Products",
            products
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error in Getting All Products"
        })
    }
}

const getSingleProductController = async (req,res) =>{
    try{
        let product = await productModel.findOne({slug:req.params.slug}).select("-photo").limit(10).sort({createdAt:-1}).populate("category")
        res.status(200).send({
            success:true,
            message:"Got Single Product",
            product
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error in Getting Single Products"
        })
    }
}

const getProductPhotoController = async(req,res)=>{
    try{
        let prodphoto = await productModel.findById(req.params.pid).select("photo")
        if(prodphoto.photo.data)
        {
            res.set("Content-type",prodphoto.photo.contentType)
            return res.status(200).send(prodphoto.photo.data)
        }
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error in Getting Product Photo"
        })
    }
}

const updateProductController = async(req,res)=>{
    try{
        const {name,price,quantity,description,category}=req.fields
        const {photo}=req.files
        if(!name)
        {
            res.status(404).send({Error:"Name is required"})
        }
        if(!price)
        {
            res.status(404).send({Error:"Price is required"})
        }
        if(!quantity)
        {
            res.status(404).send({Error:"Quantity is required"})
        }
        if(!description)
        {
            res.status(404).send({Error:"Description is required"})
        }
        if(!category)
        {
            res.status(404).send({Error:"Category is required"})
        }
        if(!photo && photo.size>100000)
        {
            res.status(404).send({Error:"Photo is required and it should be less than 1MB"})
        }
        let product=await productModel.findByIdAndUpdate(req.params.pid,{...req.fields,slug:slugify(name)},{new:true})
        if(photo)
        {
            product.photo.data=fs.readFileSync(photo.path)
            product.photo.contentType=photo.type
        }
        await product.save()
        res.status(200).send({
            success:true,
            message:"Product Updated Successfully",
            product
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error in Update Product"
        })
    }
}

const deleteProductController = async (req,res)=>{
    try{
        await productModel.findByIdAndDelete(req.params.pid)
        res.status(200).send({
            success:true,
            message:"Product Deleted successfully...."
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error in Deleting Product"
        })
    }
}

const searchProductController = async(req,res)=>{
    try{
        let result = await productModel.find({
            $or:[
                {name:{$regex:req.params.key}},
                {description:{$regex:req.params.key}}
            ]
        })
        res.json(result)
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error in Searching the Product"
        })
    }
}

const filterProductController=async (req,res)=>{
    try{
        const {checked}=req.body
        let args={}
        if(checked.length>0)
            args.category=checked
        let products=await productModel.find(args)
        res.status(200).send({
            success:true,
            message:"Products filtered successfully",
            products
        })

    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error in filtering the product"
        })
    }
}

module.exports = {createProductController,getAllProductsController,getSingleProductController,getProductPhotoController,updateProductController,deleteProductController,searchProductController,filterProductController}