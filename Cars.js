const mongoose =require("mongoose")
const carSchema=new mongoose.Schema( {
    "make": String,
    "model": String,
    "year": Number,
    "price": Number,
    "mileage": Number,
    "fuel_type": String,
    "transmission": String,
    "color": String,
    "image": String
},{
    collection:"carinformation",
    strict:false
})
module.exports= mongoose.model('Car',carSchema)