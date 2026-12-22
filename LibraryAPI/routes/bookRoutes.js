const router = require('express').Router();
const c = require('../controllers/bookController');

router.route('/').post(c.addBook).get(c.getBooks);
router.route('/:id').get(c.getBook).put(c.updateBook).delete(c.deleteBook);

module.exports = router;
