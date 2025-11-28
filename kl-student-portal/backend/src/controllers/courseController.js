const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

// Get All Courses
exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get Course by ID
exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.status(200).json(course);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create Course (Admin)
exports.createCourse = async (req, res) => {
  try {
    const { courseCode, courseName, credits, instructor, department, semester, capacity, schedule } = req.body;

    const course = new Course({
      courseCode,
      courseName,
      credits,
      instructor,
      department,
      semester,
      capacity,
      schedule
    });

    await course.save();
    res.status(201).json({ message: 'Course created successfully', course });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Enroll in Course
exports.enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.body;
    const studentId = req.user.studentId;

    // Check if already enrolled
    const existingEnrollment = await Enrollment.findOne({ student: studentId, course: courseId });
    if (existingEnrollment) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }

    // Check course capacity
    const course = await Course.findById(courseId);
    if (course.enrolled >= course.capacity) {
      return res.status(400).json({ message: 'Course is full' });
    }

    const enrollment = new Enrollment({
      student: studentId,
      course: courseId
    });

    await enrollment.save();
    course.enrolled += 1;
    await course.save();

    res.status(201).json({ message: 'Enrolled successfully', enrollment });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get Student Enrollments
exports.getStudentCourses = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user.studentId })
      .populate('course');
    res.status(200).json(enrollments);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
