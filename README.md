# 🎯 PlacementAce - Full-Stack Placement Aptitude Practice Platform

A full-stack, proctored mock test and aptitude preparation platform engineered for campus recruitment drives (**TCS, Infosys, Wipro, Accenture, Cognizant**, etc.).

---

## 🌟 Key Features

### 🖥️ Frontend (React 18 + Tailwind CSS + Lucide Icons + Recharts)
- **Timed Mock Test Runner**: Real-time visual countdown timer with urgency alerts, auto-submission upon timeout, dynamic progress indicator.
- **Interactive Question Palette**: Status indicators (Answered 🟢, Marked for Review 🟣, Marked & Solved 🟡, Skipped ⚪) with instant jumping.
- **Instant Auto-Graded Results**: Detailed performance scorecard, category-wise accuracy bars, celebratory confetti animation, and full step-by-step mathematical explanations.
- **Performance Analytics & Trends**: Interactive **Recharts** accuracy trendline chart, sectional mastery gauges, recruiter readiness scores, and complete test attempt history.
- **Custom Practice Arena**: Configure custom mocks filtered by company pattern, category (Quant/Logical/Verbal), difficulty, question count, and time limits.
- **1-Click Demo Login**: Instant guest authentication for frictionless evaluation without manual signup.
- **Question Bank Explorer**: Search, filter, and study all 36+ placement questions with revealed step-by-step solutions.

### ⚙️ Backend (Node.js + Express + MongoDB / Mongoose)
- **RESTful API**: Endpoints for authentication, random test generation, auto-grading, and performance analytics.
- **JWT Authentication & Bcrypt**: Password hashing and token-based protected routes.
- **Dual Database Resilience**: Native Mongoose integration when MongoDB is running + automatic zero-latency persistent document store fallback for turnkey zero-config execution anywhere.
- **Rich Seed Dataset**: 36 realistic aptitude questions across Quantitative Aptitude, Logical Reasoning, and Verbal Ability with verified mathematical solutions and company tags.

---

## 📁 Project Structure

```
Placement_Project/
├── backend/
│   ├── config/
│   │   └── db.js                 # DB connection with zero-config fallback
│   ├── controllers/
│   │   ├── authController.js     # Register, Login, 1-Click Demo, Profile
│   │   ├── questionController.js # Questions retrieval, stats, filters
│   │   ├── testController.js     # Random test generator, auto-grading submission
│   │   └── analyticsController.js# User stats, Recharts trend aggregation
│   ├── data/
│   │   ├── seedQuestions.js      # 36+ high-yield placement aptitude questions
│   │   └── store.js              # Persistent local document store engine
│   ├── middleware/
│   │   └── auth.js               # JWT verification
│   ├── models/
│   │   ├── User.js               # Candidate profile schema
│   │   ├── Question.js           # MCQ Question schema with explanations
│   │   └── TestAttempt.js        # Attempt logs with category breakdown
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── questionRoutes.js
│   │   ├── testRoutes.js
│   │   └── analyticsRoutes.js
│   ├── scripts/
│   │   └── seed.js               # Seeding script
│   ├── server.js                 # Express app entry
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx        # Navigation, 1-click Demo button, profile
│   │   │   ├── Timer.jsx         # Live countdown with warning pulses
│   │   │   ├── QuestionNav.jsx   # Interactive test question palette
│   │   │   ├── TestCard.jsx      # Company & category test cards
│   │   │   ├── Modal.jsx         # Submit confirmations & alerts
│   │   │   └── Footer.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx   # Global Auth & candidate state
│   │   ├── pages/
│   │   │   ├── Home.jsx          # Landing page with company mock tracks
│   │   │   ├── Practice.jsx      # Custom test configurator
│   │   │   ├── TestScreen.jsx    # Fullscreen timed test runner
│   │   │   ├── Results.jsx       # Scorecard & step-by-step solutions
│   │   │   ├── Analytics.jsx     # Recharts trendline & category mastery
│   │   │   ├── QuestionsBank.jsx # Question explorer with solutions
│   │   │   ├── Login.jsx         # Auth pages
│   │   │   └── Register.jsx
│   │   ├── services/
│   │   │   └── api.js            # Axios client with interceptors
│   │   ├── App.jsx               # Routes
│   │   ├── main.jsx
│   │   └── index.css             # Tailwind + modern glassmorphism styling
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
└── README.md
```

---

## 🚀 Quick Start Guide

### 1. Start the Backend Server (Port 5000)
```bash
cd backend
npm install
npm run seed     # (Optional: seeds 36+ questions & demo attempts)
npm start
```

### 2. Start the Frontend Dev Server (Port 5173)
```bash
cd frontend
npm install
npm run dev
```

Open your browser at **`http://localhost:5173/`**.

---

## 📡 API Reference

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/auth/demo` | 1-Click Demo login | No |
| `POST` | `/api/auth/login` | Email / Password login | No |
| `POST` | `/api/auth/register` | Create candidate profile | No |
| `GET` | `/api/auth/me` | Current user profile | Yes |
| `GET` | `/api/questions` | Filter questions by company/category/difficulty | No |
| `GET` | `/api/questions/stats/summary` | Question count & company breakdown | No |
| `GET` | `/api/tests/generate` | Generate randomized timed mock test | No |
| `POST` | `/api/tests/submit` | Submit test & get auto-graded score + solutions | Yes |
| `GET` | `/api/tests/attempt/:id` | Get past test attempt by ID | Yes |
| `GET` | `/api/tests/history` | List all candidate test attempts | Yes |
| `GET` | `/api/analytics/dashboard` | Recharts accuracy trend & category mastery | Yes |
