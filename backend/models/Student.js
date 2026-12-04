const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const courseSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    credits: { type: Number, required: true, min: 1, max: 6 },
    instructor: { type: String, required: true, trim: true },
    attendance: { type: Number, default: 90, min: 0, max: 100 },
    grade: { type: String, default: 'A', trim: true },
  },
  { _id: false }
);

const studentSchema = new mongoose.Schema(
  {
    studentId: {
      type: String,
      required: [true, 'Student ID / Roll Number is required'],
      unique: true,
      uppercase: true,
      trim: true,
    },
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Full name must be at least 2 characters'],
    },
    email: {
      type: String,
      required: [true, 'College email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false,
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      trim: true,
    },
    program: {
      type: String,
      default: 'B.Tech',
      trim: true,
    },
    semester: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
      default: 1,
    },
    batch: {
      type: String,
      default: '2023 - 2027',
      trim: true,
    },
    section: {
      type: String,
      default: 'A',
      trim: true,
    },
    cgpa: {
      type: Number,
      default: 8.5,
      min: 0,
      max: 10,
    },
    attendancePercentage: {
      type: Number,
      default: 91,
      min: 0,
      max: 100,
    },
    creditsEarned: {
      type: Number,
      default: 24,
      min: 0,
    },
    phone: {
      type: String,
      default: '',
      trim: true,
    },
    address: {
      type: String,
      default: '',
      trim: true,
    },
    guardianName: {
      type: String,
      default: '',
      trim: true,
    },
    hostelStatus: {
      type: String,
      default: 'Day Scholar',
      trim: true,
    },
    advisor: {
      type: String,
      default: 'Dr. Ananya Sharma',
      trim: true,
    },
    feeStatus: {
      type: String,
      enum: ['Paid', 'Pending', 'Scholarship'],
      default: 'Paid',
    },
    courses: {
      type: [courseSchema],
      default: [],
    },
    lastLoginAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

studentSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  return next();
});

studentSchema.methods.comparePassword = async function comparePassword(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

studentSchema.methods.toSafeObject = function toSafeObject() {
  const obj = this.toObject();
  delete obj.password;
  delete obj.__v;
  return obj;
};

module.exports = mongoose.model('Student', studentSchema);
