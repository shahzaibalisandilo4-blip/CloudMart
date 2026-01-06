const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Product = require('./product'); 

const app = express();
app.use(cors()); // Cross-Origin Resource Sharing enable karein
app.use(express.json());

// MongoDB connection
const mongoURI = "mongodb+srv://shahzaibalisandilo4_db_user:CloudMart2026@cluster0.de4culu.mongodb.net/CloudMart";
mongoose.connect(mongoURI)
.then(() => console.log("MongoDB Connected Successfully"))
.catch(err => console.log("MongoDB Connection Error:", err));

// Products API
app.get('/api/products', async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Render ka dynamic port use karein
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));