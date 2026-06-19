const mongoose=require("mongoose");
const Orderschema=new mongoose.Schema({
    cartitem: Array,
    price: String,
    status: String,
    createdAt: Date,

})



const ordermodel=mongoose.model('Order',Orderschema);

module.exports=ordermodel;