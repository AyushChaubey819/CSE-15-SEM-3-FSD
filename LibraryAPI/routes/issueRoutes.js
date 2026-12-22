const router = require('express').Router();
const c = require('../controllers/issueController');

router.route('/').post(c.issueBook).get(c.getIssues);
router.put('/:id/return', c.returnBook);

module.exports = router;
