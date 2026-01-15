const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const { verifyToken } = require('../middleware/authMiddleware');
const { isAdmin } = require('../middleware/roleMiddleware');

// @route   GET /api/products
// @desc    Get all products
// @access  Private (User & Admin)
router.get('/', verifyToken, getAllProducts);

// @route   GET /api/products/:id
// @desc    Get single product by ID
// @access  Private (User & Admin)
router.get('/:id', verifyToken, getProductById);

// @route   POST /api/products
// @desc    Create a new product
// @access  Private (Admin only)
router.post('/', verifyToken, isAdmin, createProduct);

// @route   PUT /api/products/:id
// @desc    Update a product
// @access  Private (Admin only)
router.put('/:id', verifyToken, isAdmin, updateProduct);

// @route   DELETE /api/products/:id
// @desc    Delete a product
// @access  Private (Admin only)
router.delete('/:id', verifyToken, isAdmin, deleteProduct);

module.exports = router;