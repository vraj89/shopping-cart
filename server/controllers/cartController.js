const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { calculateDiscount } = require('../services/discountService');

// @desc    Get user cart
// @route   GET /api/cart
// @access  Public
const getCart = async (req, res) => {
  try {
    const userId = req.query.userId || 'guest';
    let cart = await Cart.findOne({ userId }).populate('items.product');
    
    if (!cart) {
      cart = new Cart({ userId, items: [], subtotal: 0, discount: 0, total: 0 });
      await cart.save();
    }
    
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Public
const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1, userId = 'guest' } = req.body;
    
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    let cart = await Cart.findOne({ userId });
    
    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }
    
    const existingItemIndex = cart.items.findIndex(
      item => item.product.toString() === productId
    );
    
    if (existingItemIndex > -1) {
      const newQty = cart.items[existingItemIndex].quantity + quantity;
      cart.items[existingItemIndex].quantity = Math.min(newQty, 10);
    } else {
      cart.items.push({
        product: productId,
        quantity: Math.min(quantity, 10),
        price: product.price
      });
    }
    
    // Apply discount rules
    cart.subtotal = cart.items.reduce(
      (sum, item) => sum + (item.price * item.quantity), 0
    );
    cart.discount = calculateDiscount(cart.items);
    cart.total = cart.subtotal - cart.discount;
    
    await cart.save();
    await cart.populate('items.product');
    
    res.json(cart);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/:productId
// @access  Public
const updateCartItem = async (req, res) => {
  try {
    const { quantity, userId = 'guest' } = req.body;
    const { productId } = req.params;
    
    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }
    
    const itemIndex = cart.items.findIndex(
      item => item.product.toString() === productId
    );
    
    if (itemIndex > -1) {
      if (quantity <= 0) {
        cart.items.splice(itemIndex, 1);
      } else {
        cart.items[itemIndex].quantity = Math.min(quantity, 10);
      }
      
      cart.subtotal = cart.items.reduce(
        (sum, item) => sum + (item.price * item.quantity), 0
      );
      cart.discount = calculateDiscount(cart.items);
      cart.total = cart.subtotal - cart.discount;
      
      await cart.save();
      await cart.populate('items.product');
      
      res.json(cart);
    } else {
      res.status(404).json({ message: 'Item not found in cart' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:productId
// @access  Public
const removeFromCart = async (req, res) => {
  try {
    const { userId = 'guest' } = req.query;
    const { productId } = req.params;
    
    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }
    
    cart.items = cart.items.filter(
      item => item.product.toString() !== productId
    );
    
    cart.subtotal = cart.items.reduce(
      (sum, item) => sum + (item.price * item.quantity), 0
    );
    cart.discount = calculateDiscount(cart.items);
    cart.total = cart.subtotal - cart.discount;
    
    await cart.save();
    await cart.populate('items.product');
    
    res.json(cart);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Clear cart
// @route   DELETE /api/cart
// @access  Public
const clearCart = async (req, res) => {
  try {
    const userId = req.query.userId || 'guest';
    
    const cart = await Cart.findOne({ userId });
    if (cart) {
      cart.items = [];
      cart.subtotal = 0;
      cart.discount = 0;
      cart.total = 0;
      await cart.save();
    }
    
    res.json({ message: 'Cart cleared' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
};