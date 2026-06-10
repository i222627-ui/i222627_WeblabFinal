const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { getBooks } = require('../controllers/bookController');

router.get('/', protect, getBooks);

module.exports = router;
