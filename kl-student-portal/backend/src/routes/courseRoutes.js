const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');
const authMiddleware = require('../middleware/auth');

// Public routes
router.get('/', courseController.getAllCourses);
router.get('/:id', courseController.getCourseById);

// Protected routes
router.post('/', authMiddleware, courseController.createCourse);
router.post('/enroll', authMiddleware, courseController.enrollCourse);
router.get('/student/courses', authMiddleware, courseController.getStudentCourses);

module.exports = router;
