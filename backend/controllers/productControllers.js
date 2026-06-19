const productmodel = require("../models/productModels.js");

//get product API- /api/v1/product
exports.getProducts= async (req, res, next) => {

const products=await productmodel.find({});

    res.json({
        success:true,
        products
    });
};
//get product API- /api/v1/product/:ID
exports.getSingleProduct= async(req, res, next) => {
    try{
        const product=await productmodel.findById(req.params.id);
        //res.status(200).json(product);
        res.json({
            success:true,
            product
        });
    }catch(error)
    {
        res.status(404).json({
            success:false,
            message:'unable to get product!!!'
        })
    }
   
};