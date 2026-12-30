const router = require('express').Router();
const c = require('../controllers/cartController');

router.post('/', c.addToCart);
router.get('/:userName', c.getCart);
router.route('/:id').put(c.updateCartItem).delete(c.removeCartItem);

module.exports = router;
