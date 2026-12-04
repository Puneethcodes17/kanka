const { CAMPUS_NOTICES } = require('../utils/defaultCourses');

/**
 * GET /api/student/me
 * Return authenticated student's full college record and campus notices.
 */
const getMyProfile = async (req, res) => {
  return res.status(200).json({
    success: true,
    student: req.student.toSafeObject(),
    notices: CAMPUS_NOTICES,
  });
};

/**
 * PUT /api/student/me
 * Update editable personal contact details for the authenticated student.
 */
const updateMyProfile = async (req, res) => {
  try {
    const allowedFields = ['phone', 'address', 'guardianName', 'hostelStatus'];
    for (const field of allowedFields) {
      if (typeof req.body[field] === 'string') {
        req.student[field] = req.body[field].trim();
      }
    }

    await req.student.save();

    return res.status(200).json({
      success: true,
      message: 'Student contact information updated.',
      student: req.student.toSafeObject(),
    });
  } catch (error) {
    console.error('Update profile error:', error);
    return res.status(500).json({
      success: false,
      message: 'Unable to update student profile.',
    });
  }
};

module.exports = { getMyProfile, updateMyProfile };
