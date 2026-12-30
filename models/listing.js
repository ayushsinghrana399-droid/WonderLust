const mongoose = require("mongoose");
const listingSchema = mongoose.Schema({
    title:{
        type:String,
        required : true,
    },
    description: String,
    image: {
        filename: {
            type: String,
            default: "listingimage"
        },
        url: {
            type: String,
            default: "https://example.com/default-image.jpg"
        }
    },
    price:Number,
    location:String,
    country:String,
})

const Listing = mongoose.model("Listing",listingSchema);
module.exports = Listing;

