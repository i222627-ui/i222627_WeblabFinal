require('dotenv').config();
const mongoose = require('mongoose');
const mongoOptions = require('./config/mongoOptions');
const User = require('./models/User');
const Book = require('./models/Book');

const uri = process.env.MONGO_URI || process.env.MONGODB_URI;

const connectWithRetry = async (retries = 5) => {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      if (mongoose.connection.readyState !== 0) {
        await mongoose.disconnect();
      }
      await mongoose.connect(uri, mongoOptions);
      console.log('Connected to MongoDB for seeding...');
      return;
    } catch (error) {
      if (attempt === retries) throw error;
      console.log(`Connection attempt ${attempt} failed, retrying...`);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
};

const runWithRetry = async (label, fn, retries = 5) => {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      if (mongoose.connection.readyState !== 1) {
        await connectWithRetry();
      }
      return await fn();
    } catch (error) {
      if (attempt === retries) throw error;
      console.log(`${label} failed (attempt ${attempt}), retrying...`);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
};

const seedData = async () => {
  try {
    await connectWithRetry();

    await runWithRetry('Clear users', () =>
      User.deleteMany({
        email: { $in: ['admin@library.com', 'librarian@library.com'] },
      })
    );

    const admin = await runWithRetry('Create admin', () =>
      User.create({
      name: 'System Admin',
      email: 'admin@library.com',
      password: 'Admin@1234',
      role: 'admin',
      status: 'active',
      })
    );

    const librarian = await runWithRetry('Create librarian', () =>
      User.create({
      name: 'Head Librarian',
      email: 'librarian@library.com',
      password: 'Lib@1234',
      role: 'librarian',
      status: 'active',
      })
    );

    console.log('Seeded users:');
    console.log(`  Admin     - ${admin.email} / Admin@1234`);
    console.log(`  Librarian - ${librarian.email} / Lib@1234`);

    // Seed sample books if catalog is empty
    const bookCount = await runWithRetry('Count books', () =>
      Book.countDocuments()
    );
    if (bookCount === 0) {
      const sampleBooks = [
        {
          title: 'The Great Gatsby',
          author: 'F. Scott Fitzgerald',
          isbn: '978-0-7432-7356-5',
          genre: 'Fiction',
          publishedYear: 1925,
          totalCopies: 5,
          availableCopies: 5,
        },
        {
          title: 'To Kill a Mockingbird',
          author: 'Harper Lee',
          isbn: '978-0-06-112008-4',
          genre: 'Fiction',
          publishedYear: 1960,
          totalCopies: 3,
          availableCopies: 3,
        },
        {
          title: '1984',
          author: 'George Orwell',
          isbn: '978-0-452-28423-4',
          genre: 'Dystopian',
          publishedYear: 1949,
          totalCopies: 4,
          availableCopies: 4,
        },
        {
          title: 'Clean Code',
          author: 'Robert C. Martin',
          isbn: '978-0-13-235088-4',
          genre: 'Technology',
          publishedYear: 2008,
          totalCopies: 2,
          availableCopies: 2,
        },
        {
          title: 'The Pragmatic Programmer',
          author: 'David Thomas',
          isbn: '978-0-201-61622-4',
          genre: 'Technology',
          publishedYear: 1999,
          totalCopies: 3,
          availableCopies: 3,
        },
      ];

      await runWithRetry('Insert books', () => Book.insertMany(sampleBooks));
      console.log(`Seeded ${sampleBooks.length} sample books.`);
    } else {
      console.log(`Catalog already has ${bookCount} books. Skipping book seed.`);
    }

    console.log('\nSeeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error.message);
    console.error(
      '\nTip: University WiFi often blocks Atlas. Install local MongoDB and use:\n' +
        '  MONGO_URI=mongodb://127.0.0.1:27017/library_management\n' +
        'See README.md → "Local MongoDB (no internet required)"'
    );
    process.exit(1);
  }
};

seedData();
