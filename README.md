# shopping-cart

# Smart Cart System

## Project Overview
This is a small e-commerce application built using React (Vite) that allows users to browse products, manage a shopping cart, and complete a checkout process with custom discount rules.

## Features Implemented
- [x] React Project Scaffolding
- [x] Product Listing Page with category filtering
- [x] Cart Page with quantity management
- [x] Checkout Page with order summary
- [x] Special Discount Rules:
  - 10% bulk discount on 3+ identical items
  - Buy 2 Get 1 Free within same category
  - 5% cart discount on orders over ₹5000

## How the App Works

### Flow
1. **Product Listing** (`/`) - Users can browse products organized by categories. Each product shows price, stock status, and an "Add to Cart" button.
2. **Shopping Cart** (`/cart`) - Displays added items with quantity controls. Users can increment/decrement quantities (1-10) or remove items. Shows subtotal, discounts, and final total.
3. **Checkout** (`/checkout`) - Final review of order with itemized list. Users can confirm and pay. Shows success message after checkout.

### Discount Rules
- **Bulk Discount**: When adding 3+ of the same item, get 10% off those items
- **Buy 2 Get 1 Free**: For every 3 items in the same category, the cheapest one is free
- **Cart Discount**: 5% off the entire order when subtotal exceeds ₹5000

### State Management
The app uses React Context (CartContext) to manage cart state globally, allowing any component to access or modify the cart.

### Data Flow
- Frontend fetches products from `/api/products` endpoint
- If MongoDB is unavailable, mock data is automatically used (both client and server fallback)
- No authentication required - works as a demo shopping cart

## Tech Stack
- **Frontend**: React 19 + Vite
- **Backend**: Node.js + Express + MongoDB
- **UI**: Glassmorphism design with gradient accents

## Running the Project

### Frontend (Client)
```bash
cd client
npm run dev
```
Access at: http://localhost:5174

### Backend (Server)
```bash
cd server
npm run dev
```
Access at: http://localhost:5000

## Note
If MongoDB connection fails, the client falls back to mock data automatically.