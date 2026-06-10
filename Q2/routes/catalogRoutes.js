const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roles');
const validate = require('../middleware/validate');
const {
  addBookValidation,
  updateBookValidation,
} = require('../validators/catalogValidators');
const {
  addBook,
  updateBook,
  deleteBook,
} = require('../controllers/catalogController');

router.post(
  '/',
  protect,
  authorize('librarian', 'admin'),
  addBookValidation,
  validate,
  addBook
);

router.patch(
  '/:id',
  protect,
  authorize('librarian', 'admin'),
  updateBookValidation,
  validate,
  updateBook
);

router.delete('/:id', protect, authorize('admin'), deleteBook);

module.exports = router;
