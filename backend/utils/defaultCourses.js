const DEPARTMENT_COURSES = {
  'Computer Science & Engineering': [
    { code: 'CS301', title: 'Data Structures & Algorithms', credits: 4, instructor: 'Dr. R. Subramanian', attendance: 94, grade: 'A+' },
    { code: 'CS302', title: 'Database Management Systems', credits: 4, instructor: 'Prof. Meera Nair', attendance: 91, grade: 'A' },
    { code: 'CS305', title: 'Operating Systems', credits: 3, instructor: 'Dr. Vikram Patel', attendance: 89, grade: 'A' },
    { code: 'MA301', title: 'Discrete Mathematics & Graph Theory', credits: 3, instructor: 'Dr. Kavita Rao', attendance: 95, grade: 'A+' },
    { code: 'CS309', title: 'Full-Stack Web Engineering Lab', credits: 2, instructor: 'Prof. Arjun Menon', attendance: 96, grade: 'O' },
  ],
  'Electronics & Communication': [
    { code: 'EC301', title: 'Digital Signal Processing', credits: 4, instructor: 'Dr. S. Kulkarni', attendance: 92, grade: 'A' },
    { code: 'EC302', title: 'Microcontrollers & Embedded Systems', credits: 4, instructor: 'Prof. Neha Verma', attendance: 90, grade: 'A+' },
    { code: 'EC304', title: 'Analog & VLSI Circuits', credits: 3, instructor: 'Dr. Harish Iyer', attendance: 88, grade: 'B+' },
    { code: 'EC308', title: 'Communication Networks Lab', credits: 2, instructor: 'Prof. Deepa Krishnan', attendance: 95, grade: 'O' },
  ],
  'Mechanical Engineering': [
    { code: 'ME301', title: 'Applied Thermodynamics', credits: 4, instructor: 'Dr. Ashok Deshmukh', attendance: 91, grade: 'A' },
    { code: 'ME303', title: 'Fluid Mechanics & Machinery', credits: 4, instructor: 'Prof. Priya Bansal', attendance: 89, grade: 'A' },
    { code: 'ME306', title: 'CAD/CAM & Robotics', credits: 3, instructor: 'Dr. Sanjay Mishra', attendance: 93, grade: 'A+' },
  ],
};

const FALLBACK_COURSES = [
  { code: 'GN301', title: 'Engineering Mathematics & Modeling', credits: 4, instructor: 'Dr. Kavita Rao', attendance: 92, grade: 'A' },
  { code: 'GN302', title: 'Applied Computing & Data Analytics', credits: 3, instructor: 'Prof. Arjun Menon', attendance: 94, grade: 'A+' },
  { code: 'GN305', title: 'Technical Communication & Ethics', credits: 2, instructor: 'Dr. Sunita Joshi', attendance: 96, grade: 'O' },
  { code: 'GN308', title: 'Capstone Design Studio', credits: 3, instructor: 'Prof. R. Narayanan', attendance: 90, grade: 'A' },
];

const CAMPUS_NOTICES = [
  {
    id: 'N-101',
    title: 'End-Semester Examination Schedule Released',
    date: 'Dec 18, 2026',
    category: 'Academics',
    summary: 'Hall tickets will be available for download from the Examination Cell starting Dec 10.',
  },
  {
    id: 'N-102',
    title: 'Annual Tech Symposium — Kanaka Innovate',
    date: 'Dec 22, 2026',
    category: 'Campus Event',
    summary: 'Project showcase & hackathon registrations close this Friday at 5:00 PM.',
  },
  {
    id: 'N-103',
    title: 'Central Library Extended Study Hours',
    date: 'Active Now',
    category: 'Facility',
    summary: 'Main reading hall remains open until 11:30 PM during examination preparation weeks.',
  },
];

function getDefaultCourses(department) {
  return DEPARTMENT_COURSES[department] || FALLBACK_COURSES;
}

module.exports = {
  getDefaultCourses,
  CAMPUS_NOTICES,
};
