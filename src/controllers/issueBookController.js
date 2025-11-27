const User = require('../models/User');
const Book = require('../models/Book');
const IssueBook = require('../models/IssueBook');

const issueBook = async (request, response) => {
  try {
    if (request.user.role !== 'LIBRARIAN') {
      return response
        .status(401)
        .json({ message: 'To use this api you must be a librarian' });
    }

    const { bookId, bookName, studentId, studentName, issueDate, returnDate } =
      request.body;

    const book = await Book.findById(bookId);

    if (!book) {
      return response.status(404).json({ message: 'Book not found' });
    }

    const student = await User.findById(studentId);

    if (!student) {
      return response.status(404).json({ message: 'Student not found' });
    }

    if (book.quantity < 1) {
      return response.status(400).json({ message: 'Book is not available' });
    }

    const newIssueBook = {
      bookId,
      bookName,
      studentId,
      studentName,
      issueDate,
      returnDate,
    };

    const issueBook = new IssueBook(newIssueBook);
    issueBook.save();

    book.quantity = book.quantity - 1;
    await book.save();

    response
      .status(201)
      .json({ message: 'Book issued successfully', data: issueBook });
  } catch (error) {
    response.status(500).json(error.message);
  }
};

const returnBook = async (request, response) => {
  try {
    if (request.user.role !== 'LIBRARIAN') {
      return response
        .status(401)
        .json({ message: 'To use this api you must be a librarian' });
    }

    const issueBookData = await IssueBook.findById(request.params.id);

    if (!issueBookData) {
      return response.status(404).json({ message: 'Issue book not found' });
    }

    if (issueBookData.status === 'Returned') {
      return response.status(400).json({ message: 'Book is already returned' });
    }

    issueBookData.status = 'Returned';
    await issueBookData.save();

    const book = await Book.findById(issueBookData.bookId);
    book.quantity = book.quantity + 1;
    await book.save();

    response
      .status(200)
      .json({ message: 'Book returned successfully', data: issueBookData });
  } catch (error) {
    response.status(500).json(error.message);
  }
};

module.exports = {
  issueBook,
  returnBook,
};
