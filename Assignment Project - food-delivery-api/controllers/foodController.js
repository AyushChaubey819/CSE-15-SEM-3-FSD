const Food = require('../models/Food');
const httpError = require('../middleware/httpError');

const FIELDS = ['itemName', 'category', 'price', 'availableQuantity', 'description'];
const pick = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

const findFood = async (id) => {
  const food = await Food.findById(id);
  if (!food) throw httpError(404, 'Food item not found');
  return food;
};

exports.createFood = async (req, res) => {
  res.status(201).json(await Food.create(pick(req.body)));
};

exports.getFoods = async (req, res) => {
  res.status(200).json(await Food.find());
};

exports.getFood = async (req, res) => {
  res.status(200).json(await findFood(req.params.id));
};

exports.updateFood = async (req, res) => {
  const food = await findFood(req.params.id);
  food.set(pick(req.body));
  res.status(200).json(await food.save());
};

exports.deleteFood = async (req, res) => {
  const food = await findFood(req.params.id);
  await food.deleteOne();
  res.status(200).json({ message: 'Food item deleted' });
};
