# 🟢 Kanaka Student Portal — Backend (Node.js + Express + MongoDB)

This directory contains the standalone **Node.js + Express + MongoDB** REST API server for the Student College Data & Information Portal.

## 📁 Contents

- `config/db.js` — MongoDB connection helper via Mongoose
- `models/Student.js` — Student & Course Mongoose schema with `bcryptjs` password hashing
- `controllers/authController.js` — Student registration & login with JWT token generation
- `controllers/studentController.js` — Protected endpoints to fetch & update student records
- `middleware/authMiddleware.js` — JWT Bearer authentication middleware
- `routes/authRoutes.js` — `/api/auth/register`, `/api/auth/login`
- `routes/studentRoutes.js` — `/api/student/me`
- `utils/defaultCourses.js` — Department curriculum & campus notices
- `seed.js` — Demo student database seeder (`npm run seed`)
- `server.js` — Express application entry point
- `.env` / `.env.example` — Server port, MongoDB URI, JWT secret & CORS origin

## 🚀 Run Backend

```bash
npm install
npm run dev
```

Runs at `http://localhost:5000`.
