const jwt = require('jsonwebtoken');
const Student = require('../models/Student');
const { getDefaultCourses } = require('../utils/defaultCourses');

function signToken(studentId) {
  return jwt.sign({ id: studentId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

/**
 * POST /api/auth/register
 * Register a new student in MongoDB and return a signed JWT.
 */
const register = async (req, res) => {
  try {
    const {
      studentId,
      fullName,
      email,
      password,
      department,
      program,
      semester,
      batch,
      phone,
      hostelStatus,
    } = req.body;

    if (!studentId || !fullName || !email || !password || !department) {
      return res.status(400).json({
        success: false,
        message: 'Please provide Student ID, Full Name, College Email, Department, and Password.',
      });
    }

    if (String(password).length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.',
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const normalizedStudentId = String(studentId).trim().toUpperCase();

    const existing = await Student.findOne({
      $or: [{ email: normalizedEmail }, { studentId: normalizedStudentId }],
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message:
          existing.email === normalizedEmail
            ? 'An account with this college email already exists.'
            : 'An account with this Student ID already exists.',
      });
    }

    const parsedSemester = Number(semester) || 1;
    const student = await Student.create({
      studentId: normalizedStudentId,
      fullName: String(fullName).trim(),
      email: normalizedEmail,
      password,
      department: String(department).trim(),
      program: program ? String(program).trim() : 'B.Tech',
      semester: parsedSemester,
      batch: batch ? String(batch).trim() : '2024 - 2028',
      phone: phone ? String(phone).trim() : '',
      hostelStatus: hostelStatus ? String(hostelStatus).trim() : 'Day Scholar',
      creditsEarned: parsedSemester * 20,
      courses: getDefaultCourses(department),
      lastLoginAt: new Date(),
    });

    const token = signToken(student._id);

    return res.status(201).json({
      success: true,
      message: 'Student account registered successfully.',
      token,
      student: student.toSafeObject(),
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const firstError = Object.values(error.errors)[0]?.message || 'Invalid student input.';
      return res.status(400).json({ success: false, message: firstError });
    }
    console.error('Register error:', error);
    return res.status(500).json({
      success: false,
      message: 'Unable to register student right now. Please try again.',
    });
  }
};

/**
 * POST /api/auth/login
 * Authenticate a student by college email OR Student ID / Roll Number.
 */
const login = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please enter your Student ID or College Email and Password.',
      });
    }

    const trimmed = String(identifier).trim();
    const student = await Student.findOne({
      $or: [
        { email: trimmed.toLowerCase() },
        { studentId: trimmed.toUpperCase() },
      ],
    }).select('+password');

    if (!student) {
      return res.status(401).json({
        success: false,
        message: 'Invalid Student ID / Email or Password.',
      });
    }

    const isMatch = await student.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid Student ID / Email or Password.',
      });
    }

    student.lastLoginAt = new Date();
    await student.save();

    const token = signToken(student._id);

    return res.status(200).json({
      success: true,
      message: 'Welcome back to Kanaka Student Portal.',
      token,
      student: student.toSafeObject(),
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({
      success: false,
      message: 'Sign in failed due to a server error.',
    });
  }
};

module.exports = { register, login };
