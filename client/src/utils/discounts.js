/**
 * Client-side discount calculation utility
 * 
 * Implements all discount rules for the Smart Cart System:
 * - Rule 1: Bulk discount - 10% off when 3+ identical items
 * - Rule 2: Buy 2 Get 1 Free (same category)
 * - Custom Rule: 5% off orders over ₹5000
 */

/**
 * Calculate total discount for cart items
 */
export const calculateDiscount = (cartItems) => {
  if (!cartItems || cartItems.length === 0) return 0;
  
  let totalDiscount = 0;
  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.price * item.quantity), 0
  );
  
  totalDiscount += calculateBuy2Get1Free(cartItems);
  
  if (subtotal > 5000) {
    totalDiscount += subtotal * 0.05;
  }
  
  return Math.round(totalDiscount * 100) / 100;
};

/**
 * Calculate Buy 2 Get 1 Free discount within same category
 */
export const calculateBuy2Get1Free = (cartItems) => {
  if (!cartItems || cartItems.length === 0) return 0;
  
  let discount = 0;
  const categoryGroups = {};
  
  cartItems.forEach(item => {
    const category = item.category || 'Other';
    if (!categoryGroups[category]) {
      categoryGroups[category] = [];
    }
    categoryGroups[category].push(item);
  });
  
  Object.values(categoryGroups).forEach(items => {
    const totalQty = items.reduce((sum, item) => sum + item.quantity, 0);
    const freeItems = Math.floor(totalQty / 3);
    
    if (freeItems > 0) {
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
 * Calculate bulk discount for 3+ identical items
 */
export const calculateBulkDiscount = (cartItems) => {
  if (!cartItems || cartItems.length === 0) return 0;
  
  let discount = 0;
  
  cartItems.forEach(item => {
    if (item.quantity >= 3) {
      discount += item.price * item.quantity * 0.10;
    }
  });
  
  return Math.round(discount * 100) / 100;
};

/**
 * Get complete cart totals breakdown
 */
export const calculateCartTotals = (cartItems) => {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.price * item.quantity), 0
  );
  
  const rule1Discount = calculateBulkDiscount(cartItems);
  const customDiscount = calculateBuy2Get1Free(cartItems);
  const rule2Discount = subtotal > 5000 ? subtotal * 0.05 : 0;
  
  const totalDiscount = rule1Discount + customDiscount + rule2Discount;
  const finalAmount = Math.max(0, subtotal - totalDiscount);
  
  return {
    subtotal: Math.round(subtotal * 100) / 100,
    rule1Discount: Math.round(rule1Discount * 100) / 100,
    customDiscount: Math.round(customDiscount * 100) / 100,
    rule2Discount: Math.round(rule2Discount * 100) / 100,
    totalDiscount: Math.round(totalDiscount * 100) / 100,
    finalAmount: Math.round(finalAmount * 100) / 100
  };
};

/**
 * Format currency
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR'
  }).format(amount);
};