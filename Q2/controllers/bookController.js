const Book = require('../models/Book');

// GET /api/books
const getBooks = async (req, res, next) => {
  try {
    const { search, genre, author, page = 1, limit = 10 } = req.query;
    const filter = {};

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } },
        { isbn: { $regex: search, $options: 'i' } },
      ];
    }

    if (genre) filter.genre = { $regex: genre, $options: 'i' };
    if (author) filter.author = { $regex: author, $options: 'i' };

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Book.countDocuments(filter);
    const books = await Book.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      count: books.length,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / parseInt(limit)),
      books,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getBooks };
