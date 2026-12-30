const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userName: { type: String, required: true, trim: true },
  items: [
    {
      foodId: { type: mongoose.Schema.Types.ObjectId, ref: 'Food', required: true },
      itemName: String,
      price: Number,
      quantity: { type: Number, required: true, min: 1 },
    },
  ],
  deliveryAddress: { type: String, required: true, trim: true },
  totalAmount: { type: Number, required: true },
  orderStatus: { type: String, enum: ['Placed', 'Out for Delivery', 'Delivered'], default: 'Placed' },
  orderDate: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Order', orderSchema);
