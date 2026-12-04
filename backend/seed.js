require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Student = require('./models/Student');
const { getDefaultCourses } = require('./utils/defaultCourses');

const DEMO_STUDENTS = [
  {
    studentId: 'KNK2024CS042',
    fullName: 'Aarav Sharma',
    email: 'aarav.sharma@kanaka.edu.in',
    password: 'Student@123',
    department: 'Computer Science & Engineering',
    program: 'B.Tech Honours',
    semester: 5,
    batch: '2024 - 2028',
    section: 'A',
    cgpa: 9.14,
    attendancePercentage: 93,
    creditsEarned: 104,
    phone: '+91 98765 43210',
    address: 'Block C, Vidya Nagar Campus Road, Bengaluru - 560064',
    guardianName: 'Rajesh Sharma',
    hostelStatus: 'Hostel — Ramanujan Bhavan (Room 312)',
    advisor: 'Dr. R. Subramanian',
    feeStatus: 'Paid',
    courses: getDefaultCourses('Computer Science & Engineering'),
  },
  {
    studentId: 'KNK2024EC019',
    fullName: 'Diya Nair',
    email: 'diya.nair@kanaka.edu.in',
    password: 'Student@123',
    department: 'Electronics & Communication',
    program: 'B.Tech',
    semester: 5,
    batch: '2024 - 2028',
    section: 'B',
    cgpa: 8.87,
    attendancePercentage: 91,
    creditsEarned: 102,
    phone: '+91 91234 56789',
    address: '42 Indiranagar 2nd Stage, Bengaluru - 560038',
    guardianName: 'Suresh Nair',
    hostelStatus: 'Day Scholar',
    advisor: 'Dr. S. Kulkarni',
    feeStatus: 'Scholarship',
    courses: getDefaultCourses('Electronics & Communication'),
  },
];

async function seedDemoStudentsIfEmpty() {
  const count = await Student.countDocuments();
  if (count > 0) {
    return { inserted: 0 };
  }

  for (const data of DEMO_STUDENTS) {
    await Student.create(data);
  }
  console.log(`Seeded ${DEMO_STUDENTS.length} demo student accounts.`);
  return { inserted: DEMO_STUDENTS.length };
}

if (require.main === module) {
  (async () => {
    try {
      await connectDB();
      for (const data of DEMO_STUDENTS) {
        const exists = await Student.findOne({ studentId: data.studentId });
        if (!exists) {
          await Student.create(data);
          console.log(`Created demo student: ${data.studentId} (${data.email})`);
        } else {
          console.log(`Skipped existing student: ${data.studentId}`);
        }
      }
      await mongoose.disconnect();
      process.exit(0);
    } catch (error) {
      console.error('Seed failed:', error.message);
      process.exit(1);
    }
  })();
}

module.exports = { seedDemoStudentsIfEmpty, DEMO_STUDENTS };
