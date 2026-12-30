const Order = require('../models/Order');
const Food = require('../models/Food');
const Cart = require('../models/Cart');
const httpError = require('../middleware/httpError');

// Put stock back if an order cannot be completed.
const restoreStock = (items) =>
  Promise.all(
    items.map((i) => Food.updateOne({ _id: i.foodId }, { $inc: { availableQuantity: i.quantity } }))
  );

exports.placeOrder = async (req, res) => {
  const { userName, deliveryAddress, items } = req.body || {};
  if (!userName || !deliveryAddress) {
    throw httpError(400, 'userName and deliveryAddress are required');
  }

  // Use the items sent in the request; otherwise order everything in the user's cart.
  const fromCart = items === undefined;
  const requested = fromCart ? await Cart.find({ userName }) : items;
  if (!Array.isArray(requested) || requested.length === 0) {
    throw httpError(400, 'There are no items to order');
  }

  const reserved = [];
  try {
    for (const { foodId, quantity } of requested) {
      if (!foodId || !Number.isInteger(quantity) || quantity <= 0) {
        throw httpError(400, 'Each item needs a foodId and a quantity greater than zero');
      }
      // Check and reduce stock in one atomic step, so it can never go negative.
      const food = await Food.findOneAndUpdate(
        { _id: foodId, availableQuantity: { $gte: quantity } },
        { $inc: { availableQuantity: -quantity } },
        { returnDocument: 'after' }
      );
      if (!food) {
        const exists = await Food.findById(foodId);
        throw exists
          ? httpError(400, `Insufficient stock for ${exists.itemName}`)
          : httpError(404, 'Food item not found');
      }
      reserved.push({ foodId: food._id, itemName: food.itemName, price: food.price, quantity });
    }

    const totalAmount = reserved.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const order = await Order.create({
      userName,
      deliveryAddress,
      items: reserved,
      totalAmount: Math.round(totalAmount * 100) / 100,
    });
    if (fromCart) await Cart.deleteMany({ userName });
    res.status(201).json(order);
  } catch (err) {
    await restoreStock(reserved);
    throw err;
  }
};

exports.getOrders = async (req, res) => {
  res.status(200).json(await Order.find());
};

exports.getOrder = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) throw httpError(404, 'Order not found');
  res.status(200).json(order);
};

exports.updateStatus = async (req, res) => {
  const { orderStatus } = req.body || {};
  if (!['Out for Delivery', 'Delivered'].includes(orderStatus)) {
    throw httpError(400, "orderStatus must be 'Out for Delivery' or 'Delivered'");
  }
  const order = await Order.findById(req.params.id);
  if (!order) throw httpError(404, 'Order not found');
  order.orderStatus = orderStatus;
  res.status(200).json(await order.save());
};
