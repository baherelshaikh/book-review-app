const books = require('../data/books.json');

exports.addReview = (req, res) => {
    const book = books.find(b => b.isbn === req.params.isbn);
    if (book) {
        book.reviews = book.reviews || [];
        book.reviews.push({ user: req.user.username, review: req.body.review });
        res.json({ message: 'Review added successfully' });
    } else {
        res.status(404).json({ message: 'Book not found' });
    }
};

exports.modifyReview = (req, res) => {
    const book = books.find(b => b.isbn === req.params.isbn);
    if (book && book.reviews) {
        const review = book.reviews.find(r => r.user === req.user.username);
        if (review) {
            review.review = req.body.review;
            res.json({ message: 'Review updated successfully' });
        } else {
            res.status(403).json({ message: 'You can only modify your own review' });
        }
    } else {
        res.status(404).json({ message: 'Book not found' });
    }
};

exports.deleteReview = (req, res) => {
    const book = books.find(b => b.isbn === req.params.isbn);
    if (book && book.reviews) {
        const initialLength = book.reviews.length;
        book.reviews = book.reviews.filter(r => r.user !== req.user.username);
        if (book.reviews.length < initialLength) {
            res.json({ message: 'Review deleted successfully' });
        } else {
            res.status(403).json({ message: 'You can only delete your own review' });
        }
    } else {
        res.status(404).json({ message: 'Book not found' });
    }
};