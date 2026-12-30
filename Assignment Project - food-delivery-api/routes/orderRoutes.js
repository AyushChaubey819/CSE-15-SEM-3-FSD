const router = require('express').Router();
const c = require('../controllers/orderController');

router.route('/').post(c.placeOrder).get(c.getOrders);
router.get('/:id', c.getOrder);
router.put('/:id/status', c.updateStatus);

module.exports = router;
