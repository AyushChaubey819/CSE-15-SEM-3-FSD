const Cart = require('../models/Cart');
const Food = require('../models/Food');
const httpError = require('../middleware/httpError');

const checkQuantity = (quantity) => {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw httpError(400, 'Quantity must be a whole number greater than zero');
  }
};

const checkStock = async (foodId, quantity) => {
  const food = await Food.findById(foodId);
  if (!food) throw httpError(404, 'Food item not found');
  if (quantity > food.availableQuantity) {
    throw httpError(400, `Only ${food.availableQuantity} unit(s) available`);
  }
};

exports.addToCart = async (req, res) => {
  const { userName, foodId, quantity } = req.body || {};
  if (!userName || !foodId) throw httpError(400, 'userName and foodId are required');
  checkQuantity(quantity);

  // If the item is already in the cart, increase its quantity.
  const existing = await Cart.findOne({ userName, foodId });
  const total = quantity + (existing ? existing.quantity : 0);
  await checkStock(foodId, total);

  if (existing) {
    existing.quantity = total;
    return res.status(200).json(await existing.save());
  }
  res.status(201).json(await Cart.create({ userName, foodId, quantity }));
};

exports.getCart = async (req, res) => {
  const items = await Cart.find({ userName: req.params.userName }).populate('foodId');
  res.status(200).json(items);
};

exports.updateCartItem = async (req, res) => {
  const { quantity } = req.body || {};
  checkQuantity(quantity);

  const item = await Cart.findById(req.params.id);
  if (!item) throw httpError(404, 'Cart item not found');
  await checkStock(item.foodId, quantity);

  item.quantity = quantity;
  res.status(200).json(await item.save());
};

exports.removeCartItem = async (req, res) => {
  const item = await Cart.findByIdAndDelete(req.params.id);
  if (!item) throw httpError(404, 'Cart item not found');
  res.status(200).json({ message: 'Item removed from cart' });
};
