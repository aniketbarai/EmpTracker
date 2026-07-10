# Employee Workflow Tracking & Productivity Monitoring System

Enterprise workforce management platform (Hubstaff / Clockify / Time Doctor style) — real-time
attendance, idle-time, and productivity tracking with role-based dashboards.

This is a **working scaffold**: architecture, auth, core tracking/productivity logic, real-time
sockets, reporting exports, and a themed dashboard UI are implemented and verified to build.
Screens beyond the two dashboards (full CRUD tables for employees/departments, command palette,
notification center UI, dark/light toggle persistence, etc.) are stubbed as pages ready to be
filled in — the reusable components (`DataTable`, `Modal`, `StatCard`, charts) are built for that.

## Stack
- **Frontend:** React 19, Vite, TypeScript, Tailwind CSS, React Query, React Router, Framer Motion, Recharts, Zustand, Axios
- **Backend:** Node.js, Express, MongoDB/Mongoose, JWT (access + refresh, httpOnly cookies), Socket.io, node-cron, PDFKit, ExcelJS
- **Auth:** JWT access/refresh rotation, bcrypt hashing, account lockout after failed attempts, RBAC (`super_admin`, `admin`, `hr`, `manager`, `employee`)

## Project Structure
```
backend/
  config/        # db connection, role/status constants
  models/        # User, Department, Attendance, ActivityLog, IdleSession,
                 # Productivity, Task, Notification, Report, Settings
  controllers/   # auth, employee, department, tracking, attendance,
                 # productivity, dashboard, notification, report
  middlewares/   # auth (protect/authorize), errorHandler, rateLimiter, validate
  routes/        # one router per resource, mounted under /api/*
  services/      # productivityService (Login − Idle − Break = Productive)
  socket/        # Socket.io auth + live status/timer events
  cron/          # idle-detection sweep job (node-cron)
  server.js

client/
  src/
    api/         # axios client with silent refresh-token interceptor
    components/  # common (Button/Card/Modal/Loader/Skeleton/EmptyState),
                 # layout (Sidebar/Navbar/DashboardLayout), charts, tables
    context/     # AuthContext
    hooks/       # useIdleDetection (browser inactivity → /api/tracking/idle),
                 # useSocket
    pages/       # auth/Login, employee/EmployeeDashboard, admin/AdminDashboard,
                 # profile, settings, reports, NotFound
    routes/      # ProtectedRoute (role-gated)
    types/, constants/
```

## Getting Started

### Backend
```bash
cd backend
cp .env.example .env   # fill in MONGO_URI + JWT secrets
npm install
npm run dev             # http://localhost:5000
```

### Frontend
```bash
cd client
cp .env.example .env
npm install
npm run dev              # http://localhost:5173 (proxies /api to :5000)
```

## What's implemented
- **Auth:** login (email or employee ID), first-login password creation, forgot-password stub,
  JWT access+refresh with httpOnly cookies, automatic silent refresh on 401, account lockout.
- **Tracking:** clock-in/out, break start/resume, idle-session logging endpoint, browser-side
  idle detection hook (mouse/keyboard inactivity → reports to backend).
- **Productivity:** `Productive Time = Login Duration − Idle Time − Break Time`, calculated
  server-side on clock-out and persisted per employee/day.
- **Dashboards:** Employee (today's hours/idle/break/productivity + weekly trend chart) and
  Admin (live status counts, late logins, top performers) — both wired to real API calls.
- **Reports:** PDF (PDFKit) and Excel (ExcelJS) export endpoints for attendance and productivity.
- **Real-time:** Socket.io with JWT-authenticated handshake, live status broadcast, admin room
  for aggregated monitoring.
- **Security:** helmet, cors, mongo-sanitize, rate limiting (auth + general API), RBAC middleware.

## What's stubbed / next steps
- Employee & Department CRUD screens (backend APIs are complete — `GET/POST/PUT/DELETE /api/employees`,
  `/api/departments`; frontend needs table + form wiring using the existing `DataTable`/`Modal` components).
- Command palette, global search, notification center dropdown UI.
- Email/OTP delivery for forgot-password and first-login (currently a safe no-op stub).
- Payroll/idle-deduction policy engine (`Settings` model exists as the config store).
- Desktop monitoring app / screenshots (marked optional/future scope in the requirement doc).

## Database Schema
See `models/` — every collection from the requirement doc is implemented as a Mongoose schema
(Users, Departments, Attendance, ActivityLogs, IdleSessions, Productivity, Tasks, Notifications,
Reports, Settings) with appropriate indexes (e.g. unique `employee+date` on Attendance/Productivity).

## Verified
- All backend files pass `node -c` syntax checks.
- Frontend passes `tsc -b --noEmit` with zero errors and `npm run build` succeeds.
