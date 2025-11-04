const express = require('express');
const router = express.Router();
const authController = require('./controllers/authController');
const authenticate = require('./middleware/authenticate');

router.post('/signup', authController.signup);
router.post('/signin', authController.signin);
router.post('/signin/new_token', authController.refreshToken);
router.get('/info', authenticate, authController.info);
router.get('/logout', authController.logout);

module.exports = router;