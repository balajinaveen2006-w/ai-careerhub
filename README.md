<<<<<<< HEAD
# AI CareerHub – AI-Powered Job Search, Resume Analyzer & Career Intelligence Platform

A production-grade Micro-SaaS career intelligence platform engineered with **React 18**, **Vite**, **Tailwind CSS**, **Node.js**, **Express**, **MongoDB**, and **Gemini AI**. Built specifically to showcase senior frontend architecture, scalable state management, and real-world full-stack development skills.

---

## 🌟 Architecture Overview

```
[ Client: React 18 + Vite SPA ] 
       │
       ▼ (HTTPS / JSON REST API)
[ Server: Node.js + Express Gateway ]
       ├── Security Middleware (Helmet, CORS, Rate Limiting)
       ├── Authentication Layer (JWT + bcryptjs)
       ├── Mongoose ORM models ──► [ MongoDB Atlas ]
       └── AI Intelligence Service ──► [ Gemini API / OpenAI ]
```

---

## 🚀 Key Features

### 1. Resume Intelligence & ATS Scoring
- Drag-and-drop PDF resume uploader with upload progress visualizer.
- Automatic extraction of Skills, Work History, Education, Projects, and Certifications.
- Detailed score breakdown out of 100: Overall Score, ATS Compatibility, Technical Skills, Experience Impact, and Project Score.
- Detects found vs missing keywords and delivers actionable improvement tips.

### 2. AI Job Description Matcher
- Direct resume vs job description comparison engine.
- Calculates exact match score (%), Matched Skills list, Missing Skills gap, Candidate Strengths, Profile Weaknesses, and Actionable Learning Recommendations.

### 3. Kanban Application Tracker
- 5 Pipeline Status Columns: *Applied*, *Shortlisted*, *Interview*, *Offer*, *Rejected*.
- Interactive modal to add/edit applications with company name, job title, target salary, interview dates, and notes.

### 4. Career Growth & Funnel Analytics
- Recharts interactive data visualizers:
  - Application conversion funnel
  - Weekly submission & interview velocity
  - Target role distribution
  - Most frequent missing skills gaps

### 5. Job Discovery & Filters
- Filterable job list with debounced search.
- Multi-criteria filtering by workplace type (Remote/Hybrid/Onsite), experience level (Entry/Mid/Senior), and tech stack.
- Save job bookmarking and detailed job description modal.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, JavaScript (ES6+), Vite, Tailwind CSS, Lucide React, Framer Motion, Recharts, Sonner, React Hook Form |
| **Backend** | Node.js, Express.js, JWT, bcryptjs, Multer, pdf-parse, Helmet, Cors, Express Rate Limit |
| **Database** | MongoDB Atlas / Local MongoDB, Mongoose ORM |
| **AI Integration** | Google Gemini API (`@google/generative-ai`) with structured JSON schema outputs |

---

## 💻 Quick Start & Local Setup

### 1. Clone & Navigate
```bash
cd C:\Users\admin\.gemini\antigravity\scratch\ai-careerhub
```

### 2. Install & Run Client (Frontend)
```bash
cd client
npm install
npm run dev
```
Client will launch at `http://localhost:3000`.

### 3. Install & Run Server (Backend)
```bash
cd ../server
npm install
npm run dev
```
Server REST Gateway will launch at `http://localhost:5000`.

---

## 📡 REST API Endpoint Specifications

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/auth/register` | Register new user account | No |
| `POST` | `/api/auth/login` | Authenticate user & return JWT token | No |
| `GET` | `/api/auth/me` | Fetch logged-in user session | Yes |
| `POST` | `/api/resumes/upload` | Upload PDF resume & run AI analysis | Yes |
| `GET` | `/api/resumes/active` | Get primary parsed resume | Yes |
| `GET` | `/api/jobs` | Search & filter job listings | No |
| `POST` | `/api/jobs/save/:id` | Toggle job bookmark | Yes |
| `POST` | `/api/ai/match-job` | Compare resume vs job description | Yes |
| `GET` | `/api/applications` | List Kanban applications | Yes |
| `POST` | `/api/applications` | Create application record | Yes |
| `PUT` | `/api/applications/:id` | Update application stage or notes | Yes |
| `GET` | `/api/analytics/overview` | Fetch career analytics metrics | Yes |

---

## 🎓 Resume Description Bullet Points

When adding this project to your resume, use these high-impact bullet points:

- **Architected a production-grade AI career platform** using React 18, Vite, Tailwind CSS, and Node.js, serving personalized ATS resume scoring and job match analytics.
- **Engineered an automated PDF resume parser** using Express, Multer, and `pdf-parse`, extracting structured technical skills, work history, and education metadata into MongoDB.
- **Integrated Gemini API LLM prompt pipelines** returning validated JSON schemas to calculate job description match scores, candidate strengths, and missing skill gaps.
- **Built an interactive 5-stage Kanban application tracker** with React state management, allowing real-time status transitions and custom interview note logging.
- **Constructed interactive analytics dashboards** using Recharts to visualize application conversion funnels and weekly submission velocity.

---

## ❓ Technical Interview Viva Questions & Answers

### Q1: How did you implement Theme Management (Light/Dark mode)?
> **Answer**: I constructed a React `ThemeContext` that monitors user selection (`light`, `dark`, or `system`), updates the top-level `document.documentElement` class list (`dark`), and persists user preference in `localStorage`.

### Q2: How do you handle unauthenticated access to protected routes?
> **Answer**: I built a `ProtectedRoute` wrapper component that checks the `AuthContext` JWT token state. If unauthenticated, it redirects the user to `/login` using React Router's `<Navigate to="/login" replace />`, preserving the originating path in state.

### Q3: Why is AI processed on the backend instead of direct client SDK calls?
> **Answer**: Direct client-side calls expose secret API keys in the browser bundle and create security vulnerabilities. By routing requests through our Express API Gateway, API keys remain hidden in server `.env` variables, allowing server-side schema validation and rate-limiting.

---

## 📜 License
MIT License. Built for developer portfolio showcases.
=======
# ai-careerhub
>>>>>>> 8a34854dea2940eec2dcfaa03439254b1fa0cac6
