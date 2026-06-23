const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    imageUrl: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    rating: {
      type: Number,
      default: 4.5,
      min: 0,
      max: 5,
    },
    sold: {
      type: Number,
      default: 0,
      min: 0,
    },
    stock: {
      type: Number,
      default: 99,
      min: 0,
    },
    discount: {
      type: Number,
      default: 0,
      min: 0,
    },
    location: {
      type: String,
      default: 'Metro Manila',
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Product', productSchema);
