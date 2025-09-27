const express = require('express')
const { registerController, loginController, testController, forgotPasswordController, getAllUsersController } = require('../controllers/authControllers')
const { requireSignIn, isAdmin } = require('../middlewares/authMiddlewares')
const router = express.Router()

router.post("/register",registerController)
router.post("/login",loginController)
router.post("/forgotpass",forgotPasswordController)
router.get("/alluser",getAllUsersController)
router.get("/test",requireSignIn,isAdmin,testController)
router.get("/userauth",requireSignIn,(req,res)=>{
    res.status(200).send({ok:true})
})
router.get("/adminauth",requireSignIn,isAdmin,(req,res)=>{
    res.status(200).send({ok:true})
})

module.exports = router