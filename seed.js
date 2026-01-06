const mongoose = require('mongoose');
const Product = require('./product');

mongoose.connect("mongodb+srv://shahzaibalisandilo4_db_user:CloudMart2026@cluster0.de4culu.mongodb.net/CloudMart")
.then(async () => {
    console.log("Cleaning database...");
    await Product.deleteMany({}); 

    const itemTypes = [
        { name: "Super Fast Charger", cat: "Electronics", img: "https://images.unsplash.com/photo-1583394838336-acd977736f90" },
        { name: "Gaming Laptop", cat: "Electronics", img: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed" },
        { name: "Luxury Perfume", cat: "Accessories", img: "https://images.unsplash.com/photo-1583467875263-d50dec37a88c" },
        { name: "Sun Glasses", cat: "Accessories", img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f" },
        { name: "Leather Jacket", cat: "Fashion", img: "https://images.unsplash.com/photo-1551028719-00167b16eac5" },
        { name: "Gaming Chair", cat: "Furniture", img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7" },
        { name: "Fantasy Novel", cat: "Books", img: "https://images.unsplash.com/photo-1544947950-fa07a98d237f" }
    ];

    const bulkProducts = [];
    for (let i = 1; i <= 500; i++) {
        const type = itemTypes[i % itemTypes.length];
        bulkProducts.push({
            name: `${type.name} Series ${i}`,
            price: Math.floor(Math.random() * 900) + 10,
            category: type.cat,
            // Har image unique karne ke liye signature
            image: `${type.img}?w=500&sig=${i}`
        });
    }

    await Product.insertMany(bulkProducts);
    console.log("✅ SUCCESS: 500 Unique products loaded into MongoDB!");
    process.exit();
}).catch(err => {
    console.error("❌ MongoDB Error:", err);
    process.exit(1);
});