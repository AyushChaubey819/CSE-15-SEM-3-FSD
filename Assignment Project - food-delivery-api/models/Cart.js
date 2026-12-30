const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
  userName: { type: String, required: true, trim: true },
  foodId: { type: mongoose.Schema.Types.ObjectId, ref: 'Food', required: true },
  quantity: { type: Number, required: true, min: [1, 'Quantity must be greater than zero'] },
  addedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Cart', cartSchema);
