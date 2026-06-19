const ordermodel=require('../models/orderModel.js');
const productmodel=require("../models/productModels.js");
//create order-/api/v1/order
exports.orderController= async(req, res, next) => {
 try{
 const cartitems=req.body;


 const price=Number(cartitems.reduce((acc,item)=>(acc+item.product.price*item.qty),0)).toFixed(2);
  console.log("TOTAL AMOUNT",price);
 const status='pending';
 
 
const order=await ordermodel.create({cartitem:cartitems,status:status,price:price});


    res.json
      ( {
        success:true,
        order
        });}catch(err)
        {
console.error (err);
res.status(300).json({success:false,message:"server error!!!"});

        }
    };