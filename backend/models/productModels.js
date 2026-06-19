const mongoose=require("mongoose");


const productschema=new mongoose.Schema({

    name: String,
    price: Number,
    description: String,
    ratings: String,
    stocks: {
        type: String,
        required: true,
    },
    images:[
        {
            image: String,
            category: String,
            seller: String,
            stock: String,
            numberofreviews: Number,
            createdAt: Date, 
           }
    ]
})


const productmodel=mongoose.model("Product", productschema);

module.exports=productmodel;