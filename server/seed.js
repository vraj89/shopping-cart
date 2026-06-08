require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const MOCK_PRODUCTS = [
  {
    name: "Premium Wireless Headphones",
    price: 3500,
    stock: 15,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
    description: "High-quality noise-canceling wireless headphones."
  },
  {
    name: "Mechanical Gaming Keyboard",
    price: 4500,
    stock: 8,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80",
    description: "RGB backlit mechanical keyboard with tactile switches."
  },
  {
    name: "Ergonomic Mouse",
    price: 1200,
    stock: 0,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80",
    description: "Comfortable ergonomic mouse for long working hours."
  },
  {
    name: "Smart Watch Series X",
    price: 5500,
    stock: 5,
    category: "Wearables",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80",
    description: "Next-gen smartwatch with health tracking."
  },
  {
    name: "Bluetooth Speaker Pro",
    price: 2500,
    stock: 20,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80",
    description: "Portable bluetooth speaker with 24hr battery life."
  },
  {
    name: "Laptop Stand Aluminum",
    price: 800,
    stock: 50,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80",
    description: "Adjustable aluminum laptop stand for better posture."
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for Seeding...');

    // Clear existing products to prevent duplicates on multiple runs
    await Product.deleteMany({});
    console.log('Existing products cleared.');

    // Insert new products
    await Product.insertMany(MOCK_PRODUCTS);
    console.log('Mock products seeded successfully!');

    process.exit();
  } catch (error) {
    console.error(`Error with data import: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();
