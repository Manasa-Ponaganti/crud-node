const express = require('express');
const router = express.Router();
const { getAllProducts, getProduct, createProduct, updateProduct, deleteProduct } = require('../controllers/product.controller')


//get all products
router.get('/all', getAllProducts)

//get single product
router.get('/:id', getProduct)

//create a product
router.post('/', createProduct)

//update a product
router.put('/:id', updateProduct)

//delete a product
router.delete("/:id", deleteProduct)


module.exports = router;