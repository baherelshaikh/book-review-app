const books = require('../data/books.json');

exports.getAllBooks = (req, res) => {
    res.json(books);
};

exports.getBookByISBN = (req, res) => {
    const book = books.find(b => b.isbn === req.params.isbn);
    if (book) {
        res.json(book);
    } else {
        res.status(404).json({ message: 'Book not found' });
    }
};

exports.getBooksByAuthor = (req, res) => {
    const results = books.filter(b => b.author.toLowerCase().includes(req.params.author.toLowerCase()));
    res.json(results);
};

exports.getBooksByTitle = (req, res) => {
    const results = books.filter(b => b.title.toLowerCase().includes(req.params.title.toLowerCase()));
    res.json(results);
};

exports.getBookReviews = (req, res) => {
    const book = books.find(b => b.isbn === req.params.isbn);
    if (book) {
        res.json(book.reviews || []);
    } else {
        res.status(404).json({ message: 'Book not found' });
    }
};