const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const authMiddleware = require('../middleware/auth');

// Public routes
router.post('/register', studentController.registerStudent);
router.post('/login', studentController.loginStudent);

// Protected routes
router.get('/profile', authMiddleware, studentController.getProfile);
router.put('/profile', authMiddleware, studentController.updateProfile);
router.get('/all', authMiddleware, studentController.getAllStudents);

module.exports = router;
