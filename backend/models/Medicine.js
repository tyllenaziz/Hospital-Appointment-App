const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  category: { type: String }, // e.g., "Painkillers", "Antibiotics"
  image: { type: String }, // URL to image
  inStock: { type: Boolean, default: true }
});

module.exports = mongoose.model('Medicine', medicineSchema);