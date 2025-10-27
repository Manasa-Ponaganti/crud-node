const express = require('express')
const mongoose = require('mongoose')
const productRoute = require('./routes/product.route')
const app = express();


//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }))

//routes
app.use('/api/product', productRoute)

// test get api 
app.get('/', (req, res) => {
    res.send("Hello from Node js")
})

//connection to db
mongoose.connect("mongodb://localhost:27017")
    .then(() => {
        console.log("Database is connected");;
        app.listen(3000, () => {
            console.log("Server running on 3000 port")
        })
    })
    .catch(() => {
        console.log("Database connection got failed")
    })