# Smart Cart System - Complete MERN Stack Architecture Guide

> **Purpose**: A production-ready blueprint for building the Smart Cart System with proper separation of concerns, scalable folder structure, and clean code principles.

---

## 1. Architectural Overview

### Project Directory Structure

```
Smart_cart_system/
├── client/                          # React Frontend (Vite)
│   ├── public/                       # Static assets
│   ├── src/
│   │   ├── assets/                  # Images, fonts, icons
│   │   ├── components/              # Reusable UI components
│   │   │   ├── cart/               # Cart-specific components
│   │   │   │   ├── CartItem.jsx    # Individual cart item display
│   │   │   │   ├── CartSummary.jsx # Order summary with discounts
│   │   │   │   └── QuantityControls.jsx +/- buttons
│   │   │   ├── common/             # Shared components
│   │   │   │   ├── Button.jsx      # Reusable button component
│   │   │   │   ├── Loader.jsx     # Loading spinner
│   │   │   │   ├── Modal.jsx      # Reusable modal
│   │   │   │   └── Navbar.jsx    # Navigation header
│   │   │   └── product/           # Product display components
│   │   │       ├── ProductCard.jsx # Product thumbnail
│   │   │       └── ProductList.jsx  # Grid of products
│   │   ├── context/               # React Context (State Management)
│   │   │   ├── CartContext.jsx   # Cart state & actions
│   │   │   └── AuthContext.jsx  # User authentication state
│   │   ├── hooks/                 # Custom React Hooks
│   │   │   ├── useCart.js        # Cart operations hook
│   │   │   ├── useDiscount.js   # Discount calculation hook
│   │   │   └── useProducts.js   # Product fetching hook
│   │   ├── pages/                # Route pages
│   │   │   ├── Products/        # Product listing page
│   │   │   │   └── ProductsPage.jsx
│   │   │   ├── Cart/           # Shopping cart page
│   │   │   │   └── CartPage.jsx
│   │   │   └── Checkout/       # Checkout page
│   │   │       └── CheckoutPage.jsx
│   │   ├── services/            # API & business logic
│   │   │   ├── api.js         # Axios/fetch configuration
│   │   │   └── productService.js # Product API calls
│   │   ├── store/             # State management (if using Redux/Zustand)
│   │   │   └── cartStore.js  # Cart store configuration
│   │   ├── utils/             # Helper functions
│   │   │   ├── discounts.js  # Discount calculation logic ⭐
│   │   │   ├── validation.js # Form validation helpers
│   │   │   └── format.js     # Currency/date formatters
│   │   ├── App.jsx            # Main app with Router
│   │   ├── main.jsx           # Entry point with Suspense
│   │   └── index.css          # Global styles
│   ├── .env                  # Client environment variables
│   ├── package.json
│   └── vite.config.js
│
├── server/                      # Node/Express Backend
│   ├── config/
│   │   └── db.js             # MongoDB connection
│   ├── controllers/           # Request handlers
│   │   ├── productController.js
│   │   ├── cartController.js
│   │   └── orderController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorHandler.js
│   ├── models/               # Mongoose schemas
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/               # Express routes
│   │   ├── productRoutes.js
│   │   ├── cartRoutes.js
│   │   └── orderRoutes.js
│   ├── services/             # Business logic (server-side)
│   │   └── discountService.js # Discount rules implementation
│   ├── utils/                # Server utilities
│   │   └── logger.js
│   ├── .env                 # Server environment variables
│   ├── server.js            # Express app entry
│   └── package.json
│
└── README.md
```

---

## 2. Detailed File Breakdown

### Client-Side (React)

| File/Folder | Purpose | Context in Smart Cart |
|------------|---------|---------------------|
| `context/CartContext.jsx` | Global cart state using React Context API | Manages cart items, quantities (1-10), and calculates totals. Provides addToCart(), removeFromCart(), updateQuantity() actions. |
| `hooks/useCart.js` | Custom hook wrapping CartContext | Simplifies component code. Usage: `const { items, addItem } = useCart()` |
| `utils/discounts.js` | **CRITICAL** - Discount calculation logic | Contains all discount rules (Rule 1, Rule 2, Custom Rule). Pure functions for testability. |
| `store/cartStore.js` | Zustand/Redux store (optional alternative) | If using Zustand instead of Context, houses cart slice here. |
| `pages/Products/ProductsPage.jsx` | Product listing with lazy loading | Uses React.lazy() + Suspense. Fetches products on mount. |
| `pages/Cart/CartPage.jsx` | Cart management page | Displays cart items, applies discounts, shows final total. |
| `pages/Checkout/CheckoutPage.jsx` | Checkout with discount validation | Final order review, applies all discount rules before payment. |
| `main.jsx` | App entry with lazy loading | Wraps App in Suspense with fallback loader. |

### Server-Side (Node/Express)

| File/Folder | Purpose | Context in Smart Cart |
|------------|---------|---------------------|
| `models/Product.js` | Product schema | name, price, category, stock, image fields |
| `models/Cart.js` | Cart schema | userId, items array, total calculations |
| `models/Order.js` | Order schema | order history, applied discounts, status |
| `controllers/productController.js` | GET /products, GET /products/:id | Fetch product listings |
| `controllers/cartController.js` | Cart CRUD operations | Add/update/remove cart items |
| `services/discountService.js` | Server-side discount validation | Validates discount rules before checkout |
| `routes/*.js` | API route definitions | `/api/products`, `/api/cart`, `/api/orders` |

---

## 3. Implementation Strategy

### Where to Implement Discount Logic

> **Key Principle**: Keep business logic DECOUPLED from UI for testability.

#### Option A: Client-Side Discounts (Recommended for Learning)

```
File: client/src/utils/discounts.js
```

```javascript
/**
 * Rule 1: 10% off when cart total > $100
 * Rule 2: Buy 2 Get 1 Free (same category)
 * Custom Rule: [Your assigned rule]
 */

// Pure function - easily testable
export const calculateDiscount = (cartItems, rules) => {
  let totalDiscount = 0;
  
  // Rule 1: 10% off orders over $100
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  if (subtotal > 100) totalDiscount += subtotal * 0.10;
  
  // Rule 2: Buy 2 Get 1 Free (same category)
  totalDiscount += calculateBuy2Get1Free(cartItems);
  
  // Custom Rule: Apply your rule here
  if (rules?.customRule) totalDiscount += applyCustomRule(cartItems, rules.customRule);
  
  return totalDiscount;
};
```

#### Option B: Server-Side Discounts (Production-Ready)

```
File: server/services/discountService.js
```

> **Why Server-Side?** Prevents client manipulation. Still testable with unit tests.

### State Management Location

| Approach | File Location | Use Case |
|----------|--------------|----------|
| **React Context** | `client/src/context/CartContext.jsx` | Simple, built-in, no extra deps |
| **Zustand** | `client/src/store/cartStore.js` | Lighter, simpler API than Redux |
| **Redux Toolkit** | `client/src/store/` | Enterprise, scalable |

> **Recommendation**: Use React Context for this project. It's built-in, sufficient for cart complexity, and demonstrates core React knowledge.

### Lazy Loading Implementation

```javascript
// client/src/main.jsx
import { Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

// Lazy load pages - loads only when visited
const ProductsPage = lazy(() => import('./pages/Products/ProductsPage'));
const CartPage = lazy(() => import('./pages/Cart/CartPage'));
const CheckoutPage = lazy(() => import('./pages/Checkout/CheckoutPage'));

function App() {
  return (
    <Router>
      <Suspense fallback={<div className="loader">Loading...</div>}>
        <Routes>
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
        </Routes>
      </Suspense>
    </Router>
  );
}
```

---

## 4. Best Practices & Standards

### Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `CartItem.jsx`, `ProductCard.jsx` |
| Hooks | camelCase with "use" prefix | `useCart.js`, `useDiscount.js` |
| Utilities | camelCase | `discounts.js`, `validation.js` |
| Context | PascalCase with "Context" | `CartContext.jsx` |
| Pages/Routes | PascalCase | `ProductsPage.jsx` |
| Services (server) | camelCase | `discountService.js` |
| Controllers | camelCase | `productController.js` |
| Models | PascalCase | `Product.js`, `Order.js` |

### Scalability Features

1. **Modular Discount Rules**: Add new discount types in `utils/discounts.js` without touching UI
2. **Context Separation**: Cart logic in context, not in components
3. **Service Layer**: API calls isolated in `services/` folder
4. **Component Composability**: Small, reusable components in `components/common/`

### Code Organization Principles

- **Single Responsibility**: Each file does one thing well
- **Separation of Concerns**: UI in components, logic in hooks/utils, state in context
- **Testability**: Pure functions in `utils/` are easily unit-testable
- **DRY (Don't Repeat Yourself)**: Reuse common components

---

## 5. Environment Setup

### Step-by-Step Initial Setup

#### 1. Client Setup (React + Vite)

```bash
cd Smart_cart_system/client
npm install
npm install react-router-dom zustand
```

Create `.env`:
```
VITE_API_URL=http://localhost:5000/api
```

#### 2. Server Setup (Node + Express)

```bash
cd Smart_cart_system/server
npm install express mongoose cors dotenv
```

Create `.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smartcart
NODE_ENV=development
```

#### 3. Run Both Simultaneously

```bash
# Terminal 1 - Server
cd server && npm start

# Terminal 2 - Client  
cd client && npm run dev
```

#### 4. Verify Setup

- Client: Visit `http://localhost:5173`
- Server: Test `http://localhost:5000/api/health`

---

## Summary Checklist

- [ ] Set up React Context for cart state
- [ ] Implement discount calculation in `utils/discounts.js`
- [ ] Create product, cart, checkout pages with React Router
- [ ] Add lazy loading with Suspense in `main.jsx`
- [ ] Configure server routes and controllers
- [ ] Test discount rules with unit tests
- [ ] Verify full cart flow (add → cart → checkout)

> **Remember**: Clean code is about making decisions that help future-you and other developers understand the code easily. This structure supports that goal.