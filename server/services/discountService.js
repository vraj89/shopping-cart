/**
 * Server-side discount calculation service
 * Implements all discount rules for the Smart Cart System
 * 
 * Rule 1: 10% off when cart total > $100
 * Rule 2: Buy 2 Get 1 Free (same category)
 * Custom Rule: Can be configured via environment
 */

/**
 * Calculate total discount for cart items
 * @param {Array} cartItems - Array of cart items with product and quantity
 * @returns {Number} Total discount amount
 */
const calculateDiscount = (cartItems) => {
  if (!cartItems || cartItems.length === 0) return 0;
  
  let totalDiscount = 0;
  
  // Calculate subtotal from items
  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.price * item.quantity), 0
  );
  
  // Rule 1: 10% off when cart total > $100
  if (subtotal > 100) {
    totalDiscount += subtotal * 0.10;
  }
  
  // Rule 2: Buy 2 Get 1 Free (same category)
  totalDiscount += calculateBuy2Get1Free(cartItems);
  
  // Custom Rule: Additional discount based on environment config
  const customRule = process.env.CUSTOM_DISCOUNT_RULE;
  if (customRule === 'bulk') {
    totalDiscount += calculateBulkDiscount(cartItems);
  } else if (customRule === 'loyalty') {
    totalDiscount += calculateLoyaltyDiscount(cartItems);
  }
  
  return Math.round(totalDiscount * 100) / 100;
};

/**
 * Rule 2: Buy 2 Get 1 Free within same category
 * For every 3 items of same category, 1 is free (cheapest one)
 */
const calculateBuy2Get1Free = (cartItems) => {
  if (!cartItems || cartItems.length === 0) return 0;
  
  let discount = 0;
  
  // Group items by category
  const categoryGroups = {};
  
  cartItems.forEach(item => {
    const category = item.product?.category || 'Other';
    if (!categoryGroups[category]) {
      categoryGroups[category] = [];
    }
    categoryGroups[category].push(item);
  });
  
  // Calculate Buy 2 Get 1 for each category
  Object.values(categoryGroups).forEach(items => {
    // Get total quantity in this category
    const totalQty = items.reduce((sum, item) => sum + item.quantity, 0);
    
    // For every 3 items, 1 is free
    const freeItems = Math.floor(totalQty / 3);
    
    if (freeItems > 0) {
      // Get prices and find cheapest items to make free
      const sortedByPrice = [...items].sort((a, b) => a.price - b.price);
      
      let remainingFree = freeItems;
      for (const item of sortedByPrice) {
        if (remainingFree <= 0) break;
        const freeQty = Math.min(item.quantity, remainingFree);
        discount += item.price * freeQty;
        remainingFree -= freeQty;
      }
    }
  });
  
  return discount;
};

/**
 * Bulk discount: Extra 5% off for 5+ items
 */
const calculateBulkDiscount = (cartItems) => {
  const totalQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  if (totalQty >= 5) {
    return subtotal * 0.05;
  }
  return 0;
};

/**
 * Loyalty discount: Extra 5% off for returning customers
 */
const calculateLoyaltyDiscount = (cartItems) => {
  // This would check user loyalty status from database
  // For now, returns 0
  return 0;
};

/**
 * Get breakdown of applied discounts
 */
const getDiscountBreakdown = (cartItems) => {
  if (!cartItems || cartItems.length === 0) {
    return { rule1: 0, rule2: 0, custom: 0, total: 0 };
  }
  
  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.price * item.quantity), 0
  );
  
  const rule1 = subtotal > 100 ? subtotal * 0.10 : 0;
  const rule2 = calculateBuy2Get1Free(cartItems);
  
  let custom = 0;
  const customRule = process.env.CUSTOM_DISCOUNT_RULE;
  if (customRule === 'bulk') {
    custom = calculateBulkDiscount(cartItems);
  }
  
  return {
    rule1: Math.round(rule1 * 100) / 100,
    rule2: Math.round(rule2 * 100) / 100,
    custom: Math.round(custom * 100) / 100,
    total: Math.round((rule1 + rule2 + custom) * 100) / 100
  };
};

module.exports = {
  calculateDiscount,
  calculateBuy2Get1Free,
  getDiscountBreakdown
};