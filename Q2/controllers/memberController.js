const User = require('../models/User');

// GET /api/members
const getAllMembers = async (req, res, next) => {
  try {
    const members = await User.find({ role: 'member' })
      .select('-password')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: members.length,
      members,
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/members/:id/status
const updateMemberStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!['active', 'suspended'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be 'active' or 'suspended'.",
      });
    }

    const member = await User.findOne({
      _id: req.params.id,
      role: 'member',
    });

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Member not found.',
      });
    }

    member.status = status;
    await member.save();

    res.status(200).json({
      success: true,
      message: `Member ${status === 'active' ? 'activated' : 'suspended'} successfully.`,
      member: {
        id: member._id,
        name: member.name,
        email: member.email,
        role: member.role,
        status: member.status,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllMembers, updateMemberStatus };
