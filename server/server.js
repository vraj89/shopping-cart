require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection - Don't crash on connection failure
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB Connected to Atlas!'))
.catch(err => {
  console.error('MongoDB Connection Error:', err.message);
  console.log('Server will continue without database. Mock data will be used.');
});

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Smart Cart System Backend is running.' });
});

app.use('/api/products', productRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});