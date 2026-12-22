const Book = require('../models/Book');

const notFound = (res) => res.status(404).json({ message: 'Book not found' });

exports.addBook = async (req, res) => {
  const { title, author, copies } = req.body || {};
  const book = await Book.create({ title, author, copies });
  res.status(201).json(book);
};

exports.getBooks = async (req, res) => {
  res.status(200).json(await Book.find());
};

exports.getBook = async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return notFound(res);
  res.status(200).json(book);
};

exports.updateBook = async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return notFound(res);

  // Change only the fields that were sent; save() runs all validators
  for (const field of ['title', 'author', 'copies']) {
    if (req.body?.[field] !== undefined) book[field] = req.body[field];
  }
  await book.save();
  res.status(200).json(book);
};

exports.deleteBook = async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) return notFound(res);
  res.status(200).json({ message: 'Book deleted' });
};
