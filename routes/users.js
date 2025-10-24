const express = require('express');
const router = express.Router();
const usersController = require('../controllers/usersController');

// Authentication routes
router.post('/register', usersController.registerUser);
router.post('/login', usersController.loginUser);

module.exports = router;