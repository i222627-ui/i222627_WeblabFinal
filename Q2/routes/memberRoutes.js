const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roles');
const {
  getAllMembers,
  updateMemberStatus,
} = require('../controllers/memberController');

router.get('/', protect, authorize('librarian', 'admin'), getAllMembers);
router.patch('/:id/status', protect, authorize('admin'), updateMemberStatus);

module.exports = router;
