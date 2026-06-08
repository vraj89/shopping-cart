const express = require('express');
const router = express.Router();
const { getProducts } = require('../controllers/productController');

// Route: GET /api/products
router.route('/').get(getProducts);

module.exports = router;