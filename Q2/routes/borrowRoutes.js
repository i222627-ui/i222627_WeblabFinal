const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roles');
const validate = require('../middleware/validate');
const { borrowValidation } = require('../validators/borrowValidators');
const {
  borrowBook,
  getBorrowHistory,
  returnBook,
  renewBorrow,
  getOverdueBorrowings,
} = require('../controllers/borrowController');

// Overdue route must be registered before /:id routes
router.get(
  '/overdue',
  protect,
  authorize('librarian', 'admin'),
  getOverdueBorrowings
);

router.post('/', protect, authorize('member'), borrowValidation, validate, borrowBook);
router.get('/', protect, authorize('member', 'librarian'), getBorrowHistory);
router.patch('/:id/return', protect, authorize('member', 'librarian'), returnBook);
router.patch('/:id/renew', protect, authorize('member'), renewBorrow);

module.exports = router;
