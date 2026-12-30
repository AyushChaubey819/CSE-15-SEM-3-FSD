const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
  itemName: { type: String, required: true, trim: true },
  category: { type: String, required: true, trim: true },
  price: {
    type: Number,
    required: true,
    validate: { validator: (v) => v > 0, message: 'Price must be greater than zero' },
  },
  availableQuantity: { type: Number, required: true, min: [0, 'Available quantity cannot be negative'] },
  description: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Food', foodSchema);
