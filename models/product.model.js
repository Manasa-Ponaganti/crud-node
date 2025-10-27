const mongoose = require('mongoose')

//schema of product
const ProductSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Please enter valid name"]
        },

        quantity: {
            type: Number,
            required: true,
            default: 0
        },

        price: {
            type: Number,
            required: true,
            default: 0
        },
        image: {
            type: String,
            required: false
        }
    }, {
    timestamps: true
}

);

const product = mongoose.model("Product", ProductSchema);

module.exports = product;