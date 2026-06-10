const Borrow = require('../models/Borrow');
const Book = require('../models/Book');

const updateOverdueStatus = async (borrows) => {
  const now = new Date();
  for (const borrow of borrows) {
    if (borrow.status === 'active' && borrow.dueDate < now) {
      borrow.status = 'overdue';
      await borrow.save();
    }
  }
};

// POST /api/borrow
const borrowBook = async (req, res, next) => {
  try {
    const { bookId } = req.body;

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found.',
      });
    }

    if (book.availableCopies < 1) {
      return res.status(400).json({
        success: false,
        message: 'No copies available for borrowing.',
      });
    }

    const activeBorrow = await Borrow.findOne({
      user: req.user._id,
      book: bookId,
      status: { $in: ['active', 'overdue'] },
    });

    if (activeBorrow) {
      return res.status(400).json({
        success: false,
        message: 'You already have an active borrow for this book.',
      });
    }

    const dueDate = Borrow.calculateDueDate();

    const borrow = await Borrow.create({
      user: req.user._id,
      book: bookId,
      dueDate,
    });

    book.availableCopies -= 1;
    await book.save();

    await borrow.populate('book', 'title author isbn');

    res.status(201).json({
      success: true,
      message: 'Book borrowed successfully.',
      borrow,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/borrow
const getBorrowHistory = async (req, res, next) => {
  try {
    const filter =
      req.user.role === 'librarian' ? {} : { user: req.user._id };

    const borrows = await Borrow.find(filter)
      .populate('book', 'title author isbn genre')
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    await updateOverdueStatus(borrows);

    res.status(200).json({
      success: true,
      count: borrows.length,
      borrows,
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/borrow/:id/return
const returnBook = async (req, res, next) => {
  try {
    const borrow = await Borrow.findById(req.params.id).populate(
      'book',
      'title author'
    );

    if (!borrow) {
      return res.status(404).json({
        success: false,
        message: 'Borrow record not found.',
      });
    }

    const isOwner = borrow.user.toString() === req.user._id.toString();
    const isLibrarian = req.user.role === 'librarian';

    if (!isOwner && !isLibrarian) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to return this book.',
      });
    }

    if (borrow.status === 'returned') {
      return res.status(400).json({
        success: false,
        message: 'Book has already been returned.',
      });
    }

    borrow.status = 'returned';
    borrow.returnDate = new Date();
    await borrow.save();

    const book = await Book.findById(borrow.book._id);
    if (book) {
      book.availableCopies = Math.min(book.availableCopies + 1, book.totalCopies);
      await book.save();
    }

    res.status(200).json({
      success: true,
      message: 'Book returned successfully.',
      borrow,
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/borrow/:id/renew
const renewBorrow = async (req, res, next) => {
  try {
    const borrow = await Borrow.findById(req.params.id).populate(
      'book',
      'title author'
    );

    if (!borrow) {
      return res.status(404).json({
        success: false,
        message: 'Borrow record not found.',
      });
    }

    if (borrow.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to renew this borrow.',
      });
    }

    if (borrow.status === 'returned') {
      return res.status(400).json({
        success: false,
        message: 'Cannot renew a returned book.',
      });
    }

    if (borrow.renewalCount >= Borrow.MAX_RENEWALS) {
      return res.status(400).json({
        success: false,
        message: `Maximum renewals (${Borrow.MAX_RENEWALS}) reached.`,
      });
    }

    const newDueDate = new Date(borrow.dueDate);
    newDueDate.setDate(newDueDate.getDate() + Borrow.RENEWAL_PERIOD_DAYS);

    borrow.dueDate = newDueDate;
    borrow.renewalCount += 1;
    borrow.status = 'active';
    await borrow.save();

    res.status(200).json({
      success: true,
      message: 'Borrowing period renewed successfully.',
      borrow,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/borrow/overdue
const getOverdueBorrowings = async (req, res, next) => {
  try {
    const now = new Date();

    await Borrow.updateMany(
      { status: 'active', dueDate: { $lt: now } },
      { status: 'overdue' }
    );

    const overdueBorrows = await Borrow.find({ status: 'overdue' })
      .populate('user', 'name email phone')
      .populate('book', 'title author isbn')
      .sort({ dueDate: 1 });

    res.status(200).json({
      success: true,
      count: overdueBorrows.length,
      borrows: overdueBorrows,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  borrowBook,
  getBorrowHistory,
  returnBook,
  renewBorrow,
  getOverdueBorrowings,
};
