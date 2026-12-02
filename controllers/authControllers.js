const { hashPassword, comparePassword } = require('../helper/authHelper')
const userModel = require('../models/userModel')
const jwt = require('jsonwebtoken')

const registerController = async (req, res) => {
  try {
    const { name, email, password, phone, address, answer } = req.body;
    if (!name || !email || !password || !phone || !address || !answer) {
      return res.status(400).send({ success: false, message: "All fields are required" });
    }
    const cleanEmail = email.trim().toLowerCase();
    const existingUser = await userModel.findOne({ email: cleanEmail });
    if (existingUser) {
      return res.status(409).send({ success: false, message: "User already exists, please login" });
    }
    const hashedPassword = await hashPassword(password);
    const user = await new userModel({
      name, email: cleanEmail, password: hashedPassword, phone, address, answer,
    }).save();
    return res.status(201).send({
      success: true,
      message: "User registered successfully",
      user: { _id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({ success: false, message: "Error while registering user" });
  }
};
       
const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).send({ success: false, message: "Email and password are required" });
    }
    const user = await userModel.findOne({ email: email.trim().toLowerCase() });
    if (!user) {
      return res.status(401).send({ success: false, message: "Invalid email or password" });
    }
    const match = await comparePassword(password, user.password);
    if (!match) {
      return res.status(401).send({ success: false, message: "Invalid email or password" });
    }
    const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    return res.status(200).send({
      success: true,
      message: "Logged in successfully",
      user: { _id: user._id, name: user.name, email: user.email, phone: user.phone, address: user.address, role: user.role },
      token,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({ success: false, message: "Error while login" });
  }
};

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
