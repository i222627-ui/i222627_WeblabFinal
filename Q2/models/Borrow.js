const mongoose = require('mongoose');

const BORROW_PERIOD_DAYS = 14;
const RENEWAL_PERIOD_DAYS = 7;
const MAX_RENEWALS = 2;

const borrowSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Book',
      required: true,
    },
    borrowDate: {
      type: Date,
      default: Date.now,
    },
    dueDate: {
      type: Date,
      required: true,
    },
    returnDate: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      enum: ['active', 'returned', 'overdue'],
      default: 'active',
    },
    renewalCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

borrowSchema.statics.calculateDueDate = function (days = BORROW_PERIOD_DAYS) {
  const due = new Date();
  due.setDate(due.getDate() + days);
  return due;
};

borrowSchema.statics.BORROW_PERIOD_DAYS = BORROW_PERIOD_DAYS;
borrowSchema.statics.RENEWAL_PERIOD_DAYS = RENEWAL_PERIOD_DAYS;
borrowSchema.statics.MAX_RENEWALS = MAX_RENEWALS;

module.exports = mongoose.model('Borrow', borrowSchema);
