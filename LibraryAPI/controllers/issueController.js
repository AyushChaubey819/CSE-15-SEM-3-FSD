const Book = require('../models/Book');
const Issue = require('../models/Issue');

exports.issueBook = async (req, res) => {
  const { studentName, bookId } = req.body || {};

  // Validate the input before touching the stock
  await new Issue({ studentName, bookId }).validate();

  // Check and decrement in one step, so two requests cannot take the last copy
  const book = await Book.findOneAndUpdate(
    { _id: bookId, copies: { $gte: 1 } },
    { $inc: { copies: -1 } }
  );
  if (!book) {
    const exists = await Book.exists({ _id: bookId });
    return exists
      ? res.status(400).json({ message: 'No copies available' })
      : res.status(404).json({ message: 'Book not found' });
  }

  const issue = await Issue.create({ studentName, bookId });
  res.status(201).json(issue);
};

exports.getIssues = async (req, res) => {
  res.status(200).json(await Issue.find().populate('bookId'));
};

exports.returnBook = async (req, res) => {
  // Matches only if still Issued, so a book cannot be returned twice
  const issue = await Issue.findOneAndUpdate(
    { _id: req.params.id, status: 'Issued' },
    { status: 'Returned' },
    { returnDocument: 'after' }
  );
  if (!issue) {
    const exists = await Issue.exists({ _id: req.params.id });
    return exists
      ? res.status(400).json({ message: 'Book already returned' })
      : res.status(404).json({ message: 'Issue record not found' });
  }

  await Book.findByIdAndUpdate(issue.bookId, { $inc: { copies: 1 } });
  res.status(200).json(issue);
};
