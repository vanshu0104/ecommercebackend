const express = require('express')
const { requireSignIn, isAdmin } = require('../middlewares/authMiddlewares')
const { createCategoryController, getAllCategoriesController, getSingleCategoryController, updateCategoryController, deleteCategoryControllers } = require('../controllers/categoryControllers')
const router = express.Router()

router.post("/create-category",requireSignIn,isAdmin,createCategoryController)
router.get("/all-categories",getAllCategoriesController)
router.get("/single-category/:slug",getSingleCategoryController)
router.put("/update-category/:id",requireSignIn,isAdmin,updateCategoryController)
router.delete("/delete-category/:id",requireSignIn,isAdmin,deleteCategoryControllers)
module.exports = router