const express = require('express');
const router = express.Router();
const booksController = require('../controllers/booksController');

// Public routes
router.get('/', booksController.getAllBooks);
router.get('/isbn/:isbn', booksController.getBookByISBN);
router.get('/author/:author', booksController.getBooksByAuthor);
router.get('/title/:title', booksController.getBooksByTitle);
router.get('/:isbn/reviews', booksController.getBookReviews);

module.exports = router;