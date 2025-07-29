const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth'); // Import the authController

router.post('/register',authController.register);

app.post('/auth/login', (req, res) => {
    res.redirect('/src/homepage.html');
});

module.exports = router;