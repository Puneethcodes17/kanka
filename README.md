<div align="center">

# 🎓 Kanaka Institute of Technology — Student Information Portal

**A modern full-stack MERN Student Login & College Information System organized into cleanly separated `frontend/` and `backend/` applications.**

![React](https://img.shields.io/badge/Frontend-React_18_+_Vite-61DAFB?style=for-the-badge&logo=react&logoColor=0c1631)
![Node.js](https://img.shields.io/badge/Backend-Node.js_+_Express-339933?style=for-the-badge&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/Database-MongoDB_+_Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT_+_Bcrypt-0c1631?style=for-the-badge&logo=jsonwebtokens&logoColor=e0a82e)

</div>

---

## ✨ Key Features

- **🎨 Split-Screen Collegiate Login & Registration UI**
  - Sign in using either **Student Roll Number / ID** (e.g., `KNK2024CS042`) or **College Email**.
  - Instant **New Student Registration** tab with department & semester selection.
  - One-click **Demo Credentials Auto-Fill** card for immediate testing.
  - Password visibility toggle, responsive layout, and clear validation feedback.
- **📊 Authenticated Student College Dashboard**
  - **Academic KPIs**: Cumulative GPA (CGPA), Overall Attendance %, Credits Earned, and Fee Status.
  - **Enrolled Semester Courses**: Interactive table showing course codes, instructors, credits, progress-bar attendance, and grades.
  - **Live Profile Editing**: Students can update phone number, guardian name, accommodation status, and residential address directly into MongoDB.
  - **Campus Notices**: Official examination schedules, event circulars, and facility announcements.
- **🔐 Security & Data Persistence**
  - Password hashing with `bcryptjs` and stateless session authentication using `jsonwebtoken` (JWT).
  - Automatic seeding of demo student accounts when the database is empty.

---

## 🏗️ Tech Stack & Architecture

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** (`frontend/`) | React.js 18, Vite, Lucide Icons, Custom CSS | Responsive split-screen auth & student dashboard |
| **Backend** (`backend/`) | Node.js, Express.js | REST API, JWT authentication & validation |
| **Database** | MongoDB, Mongoose ODM | Persistent student profiles, courses & academic metrics |
| **Security** | `bcryptjs`, `jsonwebtoken`, `cors`, `dotenv` | Password hashing, route protection & environment config |

---

## 📁 Project Structure

Both `frontend/` and `backend/` are completely self-contained with their own dependencies, environment files, and READMEs:

```text
kanaka/
├── frontend/                       # React.js (Vite) Frontend Application
│   ├── src/
│   │   ├── components/
│   │   │   ├── AuthPage.jsx        # Split-screen Login & Student Registration
│   │   │   └── StudentDashboard.jsx# Authenticated College Data & Info Portal
│   │   ├── services/
│   │   │   └── api.js              # Fetch API wrapper with JWT Bearer injection
│   │   ├── App.jsx                 # Session bootstrap & route state
│   │   ├── index.css               # Collegiate theme & responsive styles
│   │   └── main.jsx
│   ├── .env                        # Frontend environment config
│   ├── .env.example
│   ├── .gitignore
│   ├── README.md
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/                        # Node.js + Express + MongoDB Backend API
│   ├── config/
│   │   └── db.js                   # Mongoose MongoDB connection helper
│   ├── controllers/
│   │   ├── authController.js       # Register & Login logic
│   │   └── studentController.js    # Protected student profile read & update
│   ├── middleware/
│   │   └── authMiddleware.js       # JWT Bearer verification guard
│   ├── models/
│   │   └── Student.js              # Mongoose Student & Course schema
│   ├── routes/
│   │   ├── authRoutes.js           # /api/auth/*
│   │   └── studentRoutes.js        # /api/student/*
│   ├── utils/
│   │   └── defaultCourses.js       # Department courses & campus notices
│   ├── .env                        # Backend environment config
│   ├── .env.example
│   ├── .gitignore
│   ├── README.md
│   ├── package.json
│   ├── seed.js                     # Demo student database seeder
│   └── server.js                   # Express app entry point
│
├── .gitignore
└── README.md
```

---

## ⚙️ Environment Variables

Pre-generated `.env` files are already included in `backend/.env` and `frontend/.env`. Update `MONGO_URI` and `JWT_SECRET` before deploying to production.

### Backend (`backend/.env`)

| Variable | Default Value | Description |
| :--- | :--- | :--- |
| `PORT` | `5000` | Express server port |
| `NODE_ENV` | `development` | Runtime environment mode |
| `MONGO_URI` | `mongodb://127.0.0.1:27017/kanaka_student_portal` | Local MongoDB or MongoDB Atlas URI |
| `JWT_SECRET` | `kanaka_student_portal_super_secret_key_change_in_prod` | Secret key used to sign JWT tokens |
| `JWT_EXPIRES_IN` | `7d` | Token expiration duration |
| `CLIENT_URL` | `http://localhost:5173` | Allowed frontend origin for CORS |

### Frontend (`frontend/.env`)

| Variable | Default Value | Description |
| :--- | :--- | :--- |
| `VITE_API_URL` | `http://localhost:5000/api` | Backend REST API base URL |

---

## 🚀 Quick Start Guide

### Prerequisites

- **Node.js** `v18+` and **npm** `v9+`
- **MongoDB** running locally (`mongodb://127.0.0.1:27017`) or a **MongoDB Atlas** connection string

### 1️⃣ Install Dependencies

```bash
# Install backend packages
cd backend
npm install

# Install frontend packages
cd ../frontend
npm install
```

### 2️⃣ Start the Backend Server (`backend/`)

```bash
cd backend
npm run dev
```

> **Note:** On startup, the server automatically seeds two demo student records into MongoDB if the `students` collection is empty. You can also run `npm run seed` manually anytime.

### 3️⃣ Start the Frontend App (`frontend/`)

```bash
cd frontend
npm run dev
```

Visit **`http://localhost:5173`** in your browser!

---

## 🔑 Demo Student Accounts

Use the **Auto-fill** button on the login screen or sign in manually with:

| Student ID | College Email | Password | Department |
| :--- | :--- | :--- | :--- |
| `KNK2024CS042` | `aarav.sharma@kanaka.edu.in` | `Student@123` | Computer Science & Engineering |
| `KNK2024EC019` | `diya.nair@kanaka.edu.in` | `Student@123` | Electronics & Communication |

---

## 📡 API Reference

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | API and MongoDB connection health check |
| `POST` | `/api/auth/register` | Public | Register a new student & receive JWT |
| `POST` | `/api/auth/login` | Public | Sign in using Student ID or Email + Password |
| `GET` | `/api/student/me` | Protected | Fetch logged-in student college data & notices |
| `PUT` | `/api/student/me` | Protected | Update phone, guardian, hostel & address info |

---

<div align="center">
Built with ❤️ for academic clarity and modern campus workflows.
</div>
