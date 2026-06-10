const Book = require('../models/Book');

// POST /api/catalog
const addBook = async (req, res, next) => {
  try {
    const { title, author, isbn, genre, publishedYear, totalCopies, description } =
      req.body;

    const book = await Book.create({
      title,
      author,
      isbn,
      genre: genre || 'General',
      publishedYear,
      totalCopies,
      availableCopies: totalCopies,
      description: description || '',
    });

    res.status(201).json({
      success: true,
      message: 'Book added to catalog successfully.',
      book,
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/catalog/:id
const updateBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found.',
      });
    }

    const allowedFields = [
      'title',
      'author',
      'isbn',
      'genre',
      'publishedYear',
      'totalCopies',
      'description',
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        book[field] = req.body[field];
      }
    });

    // Keep available copies in sync when total copies changes
    if (req.body.totalCopies !== undefined) {
      const borrowed = book.totalCopies - book.availableCopies;
      book.availableCopies = Math.max(0, req.body.totalCopies - borrowed);
    }

    await book.save();

    res.status(200).json({
      success: true,
      message: 'Book updated successfully.',
      book,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/catalog/:id
const deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Book deleted from catalog successfully.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { addBook, updateBook, deleteBook };
