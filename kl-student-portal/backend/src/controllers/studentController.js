const Student = require('../models/Student');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register Student
exports.registerStudent = async (req, res) => {
  try {
    const { rollNumber, firstName, lastName, email, password, department, semester, phone } = req.body;

    // Check if student exists
    const existingStudent = await Student.findOne({ $or: [{ email }, { rollNumber }] });
    if (existingStudent) {
      return res.status(400).json({ message: 'Student already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create student
    const student = new Student({
      rollNumber,
      firstName,
      lastName,
      email,
      password: hashedPassword,
      department,
      semester,
      phone
    });

    await student.save();

    res.status(201).json({ message: 'Student registered successfully', student });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Login Student
exports.loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find student
    const student = await Student.findOne({ email });
    if (!student) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, student.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Generate JWT
    const token = jwt.sign(
      { studentId: student._id, email: student.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(200).json({ message: 'Login successful', token, student });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get Student Profile
exports.getProfile = async (req, res) => {
  try {
    const student = await Student.findById(req.user.studentId).select('-password');
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update Student Profile
exports.updateProfile = async (req, res) => {
  try {
    const { firstName, lastName, phone, address, parentName, parentPhone } = req.body;

    const student = await Student.findByIdAndUpdate(
      req.user.studentId,
      {
        firstName,
        lastName,
        phone,
        address,
        parentName,
        parentPhone,
        updatedAt: Date.now()
      },
      { new: true }
    ).select('-password');

    res.status(200).json({ message: 'Profile updated successfully', student });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get All Students (Admin)
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().select('-password');
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
