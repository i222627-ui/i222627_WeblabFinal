const { body } = require('express-validator');

const borrowValidation = [
  body('bookId').notEmpty().withMessage('Book ID is required'),
];

module.exports = { borrowValidation };
