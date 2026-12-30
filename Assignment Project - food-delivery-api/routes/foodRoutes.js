const router = require('express').Router();
const c = require('../controllers/foodController');

router.route('/').post(c.createFood).get(c.getFoods);
router.route('/:id').get(c.getFood).put(c.updateFood).delete(c.deleteFood);

module.exports = router;
