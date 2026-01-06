const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  image: String, // Yahan image ka link aayega
});

module.exports = mongoose.model('Product', productSchema);