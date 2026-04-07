const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  originalPrice: {
    type: Number,
    required: true,
  },
  discount: {
    type: Number,
    default: 0,
  },
  category: {
    type: String,
    required: true,
    enum: [
      'Fruits & Vegetables',
      'Dairy & Breakfast',
      'Munchies',
      'Cold Drinks & Juices',
      'Instant & Frozen Food',
      'Tea & Coffee',
      'Bakery & Biscuits',
      'Sweet Tooth',
      'Atta, Rice & Dal',
      'Dry Fruits & Cereals',
      'Sauces & Spreads',
      'Personal Care',
    ],
  },
  weight: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    default: '',
  },
  emoji: {
    type: String,
    default: '',
  },
  stock: {
    type: Number,
    default: 100,
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);