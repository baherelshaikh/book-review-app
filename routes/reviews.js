const express = require('express');
const router = express.Router();
const reviewsController = require('../controllers/reviewsController');
const authenticate = require('../middleware/authenticate');

router.use(authenticate)

// Protected routes for logged-in users
router.post('/:isbn', reviewsController.addReview);
router.put('/:isbn', reviewsController.modifyReview);
router.delete('/:isbn', reviewsController.deleteReview);

module.exports = router;