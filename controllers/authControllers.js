const { hashPassword, comparePassword } = require('../helper/authHelper')
const userModel = require('../models/userModel')
const jwt = require('jsonwebtoken')

const registerController = async (req,res)=>{
    try{
        const {name,email,password,phone,address,answer} = req.body
        if(!name)
        {
            res.status(400).send({Error:"Name is required"})
        }
         if(!email)
        {
            res.status(400).send({Error:"Email is required"})
        }
         if(!password)
        {
            res.status(400).send({Error:"Password is required"})
        }
         if(!phone)
        {
            res.status(400).send({Error:"Phone is required"})
        }
         if(!address)
        {
            res.status(400).send({Error:"Address is required"})
        }
         if(!answer)
        {
            res.status(400).send({Error:"Answer is required"})
        }
        let existinguser = await userModel.findOne({email})
        if(existinguser)
        {
            res.status(200).send({
                success:true,
                message:"User already exists"
            })
        }
        let hashedPassword = await hashPassword(password)
        let user = await new userModel({name,email,password:hashedPassword,phone,address,answer}).save()
        res.status(201).send({
            success:true,
            message:"User Create Successfully....",
            user
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while creating new user"
        })
    }
}

const loginController = async (req,res)=>{
    try{
        const {email,password} = req.body
        if(!email || !password)
        {
            res.status(404).send({Error:"Invalid Email or Password"})
        }
        let user = await userModel.findOne({email})
        if(!user)
        {
            res.status(400).send({Error:"Email is not registerred"})
        }
        let match = await comparePassword(password,user.password)
        if(!match)
        {
            res.status(400).send({Error:"Invalid Password"})
        }
        let token = jwt.sign({_id:user._id},process.env.JWT_SECRET,{expiresIn:"7d"})
        res.status(200).send({
            success:true,
            message:"User logged in Successfully...",
            user:{
                name:user.name,
                email:user.email,
                password:user.password,
                phone:user.phone,
                address:user.address,
                answer:user.answer,
                role:user.role
            },
            token
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while login user"
        })
    }
}

const forgotPasswordController = async (req,res)=>{
    try{
        const {email,answer,newPassword} = req.body
        if(!email)
        {
            res.status(400).send({Error:"Email is required"})
        }
         if(!newPassword)
        {
            res.status(400).send({Error:"Password is required"})
        }
         if(!answer)
        {
            res.status(400).send({Error:"Answer is required"})
        }
        let user = await userModel.findOne({email,answer})
        if(!user)
        {
            res.status(404).send({
                success:false,
                message:"Wrong email or answer"
            })
        }
        let hashed = await hashPassword(newPassword)
        await userModel.findByIdAndUpdate(user._id,{password:hashed})
        res.status(200).send({
            success:true,
            message:"Password Reset Successfully..."
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error While change the password"
        })
    }
}

const getAllUsersController = async (req,res)=>{
    try{
        let allusers = await userModel.find()
        res.status(200).send({
            success:true,
            message:"Got all users",
            allusers
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error While getting all users"
        })
    }
}

const testController = async (req,res)=>{
    res.send("Test Page")
}

module.exports = {registerController,loginController,testController,forgotPasswordController,getAllUsersController}