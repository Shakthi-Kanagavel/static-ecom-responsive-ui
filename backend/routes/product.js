const express=require("express");
const { getProducts, getSingleProduct } = require("../controllers/productControllers");
const router= express.Router();
router.get("/products",getProducts) 
router.get("/products/:id",getSingleProduct)

module.exports = router;
