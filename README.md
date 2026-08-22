# Dayflow — Human Resource Management System

Every workday, perfectly aligned.

A full-stack HRMS built for [Hackathon 2026]. Digitizes core HR operations: employee onboarding, profile management, attendance tracking, leave management, payroll visibility, and approval workflows for Admins/HR and Employees.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React + Vite, React Router |
| Backend | Node.js + Express |
| Database | MySQL |
| Auth | Supabase (email/password auth) |

**Architecture note:** Authentication (sign up / login / sessions) is handled by **Supabase**. All business data (employee profiles, attendance, leave, payroll) lives in **MySQL**, linked to Supabase users via a `supabase_user_id` column on the `users` table.

---

## Project Structure

```
hackathon-2026-team-project/
├── server.js                  # Express entry point — all API routes mounted here
├── package.json                # Root deps (express, cors, dotenv, mysql2, nodemon)
├── backend/
│   ├── db.js                   # MySQL connection pool (mysql2/promise)
│   ├── attendance/              # attendance.model.js / .controller.js / .routes.js
│   ├── employee/                # employee.model.js / .controller.js / .routes.js
│   ├── leave/                   # leave.model.js / .controller.js / .routes.js
│   ├── payroll/                 # payroll.model.js / .controller.js / .routes.js
│   ├── analytics/               # analytics.model.js / .controller.js / .routes.js
│   └── .env                     # DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, DB_PORT
└── Frontend/
    ├── src/
    │   ├── App.jsx               # Renders <AppRoutes />
    │   ├── auth/
    │   │   ├── supabase.js       # Supabase client init only
    │   │   └── authService.js    # signUp(), signIn() — Supabase auth calls
    │   ├── routes/               # AppRoutes.jsx — route definitions
    │   ├── pages/
    │   │   ├── auth/Login/
    │   │   ├── auth/Signup/
    │   │   └── dashboard/
    │   └── styles/
    └── .env                       # VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY
```

---

## Setup

### 1. Database (MySQL)

Database name: `employee_management`

Tables: `users`, `employee_profile`, `attendance`, `leave_request`, `payroll`, `notifications`

Make sure MySQL80 (or your MySQL service) is running before starting the backend.

### 2. Backend

```bash
cd backend
npm install
```

Create `backend/.env`:
```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=employee_management
```

Run from the **project root** (not from inside `backend/`):
```bash
npm install
node server.js
```

Server runs at `http://localhost:5000`.

### 3. Frontend

```bash
cd Frontend
npm install
```

Create `Frontend/.env`:
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Get these from your Supabase project → **Project Settings → API**.

```bash
npm run dev
```

Frontend runs at `http://localhost:5173` (or next available port).

---

## API Routes

Base URL: `http://localhost:5000`

| Method | Route | Description |
|---|---|---|
| GET | `/` | Health check |
| GET | `/api/attendance` | All attendance records |
| GET | `/api/attendance/user/:userId` | Attendance for one user |
| GET | `/api/attendance/user/:userId/date/:date` | Attendance for one user on one date |
| GET | `/api/employee` | All employees (joined with profile) |
| GET | `/api/employee/:userId` | One employee by ID |
| PUT | `/api/employee/:userId` | Update employee profile fields |
| GET | `/api/leave` | All leave requests |
| GET | `/api/leave/user/:userId` | Leave requests for one user |
| POST | `/api/leave/user/:userId` | Apply for leave |
| PUT | `/api/leave/:leaveId/status` | Approve/reject a leave request |
| GET | `/api/payroll` | All payroll records |
| GET | `/api/payroll/:userId` | Payroll for one user |
| PUT | `/api/payroll/:userId` | Update salary / salary structure |
| GET | `/api/analytics/overview` | Combined attendance/leave/payroll summary |
| GET | `/api/analytics/attendance-summary` | Attendance counts by status |
| GET | `/api/analytics/leave-summary` | Leave counts by status |
| GET | `/api/analytics/payroll-summary` | Total employees, total/average salary |

All responses follow the shape:
```json
{ "success": true, "data": ... }
```
or on error:
```json
{ "success": false, "message": "..." }
```

---

## Known Issues / TODO

- [ ] **Supabase ↔ MySQL sync**: signing up via Supabase does not yet create a matching row in the MySQL `users` table. Needs a backend endpoint (or Supabase webhook) to create the `users` row (with `supabase_user_id`, `employee_id`, `name`, `email`, `role`) right after signup.
- [ ] `signIn()` function not yet written in `authService.js` — only `signUp()` exists.
- [ ] Tables `attendance`, `leave_request`, `payroll` have no seed/test data yet — UI will show empty states until data is added.
- [ ] Frontend routes/pages beyond Login/Signup/Dashboard are still in progress.
- [ ] Standardize on one `.env` location for the backend (currently only in `backend/.env`; `server.js` at root loads `dotenv` from the root by default — keep both in sync, or point `dotenv.config()` at `../backend/.env` explicitly).

---

## Team

| Member | Role | Ownership |
|---|---|---|
| You (Team Lead) | Full-stack + Integration | Auth, architecture, GitHub, integration |
| Member 2 | Backend Developer | Employee + attendance APIs |
| Member 3 | Frontend Developer | Dashboards + UI |
| Member 4 | Full-stack + Analytics | Leave + payroll + analytics + testing |

---

## Design

Wireframes: https://link.excalidraw.com/l/65VNwvy7c4X/58RLEJ4oOwh
