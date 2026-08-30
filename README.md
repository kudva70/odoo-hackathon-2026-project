# 🚀 Dayflow — Human Resource Management System

> **Every workday, perfectly aligned.**

Dayflow is a web-based **Human Resource Management System (HRMS)** designed to digitize and streamline essential HR operations including employee management, attendance tracking, leave management, payroll visibility, approval workflows, notifications, and analytics.

---

## 📌 Problem Statement

Managing employee information, attendance, leave requests, payroll details, and HR approvals across separate systems can be inefficient, time-consuming, and difficult to track.

Dayflow provides a centralized platform where **employees and HR/Admin officers** can manage and access HR-related information through role-based dashboards.

---

## 💡 Our Solution

Dayflow provides a centralized HRMS platform with two primary user roles:

### 👨‍💼 Employee

Employees can:

* Securely sign up and sign in
* View and manage their profile
* Check in and check out
* View daily and weekly attendance
* Apply for leave
* Track leave request status
* View salary/payroll information
* Receive relevant notifications

### 👨‍💻 Admin / HR Officer

HR/Admin users can:

* Manage employee information
* View employee profiles
* Monitor attendance
* Review and approve/reject leave requests
* Manage salary structures
* View payroll information
* Monitor HR analytics and reports
* Track important notifications and activities

---

# ✨ Key Features

## 🔐 Authentication & Authorization

* Secure user registration and login
* Email-based authentication
* Role-based access control
* Employee and Admin/HR dashboards
* Protected application routes
* Secure session management

## 👤 Employee Profile Management

Employees can view their:

* Personal information
* Job information
* Salary structure
* Documents
* Profile picture

Employees can update permitted fields such as:

* Phone number
* Address
* Profile picture

Administrators can manage employee information.

## 🕒 Attendance Management

* Employee check-in
* Employee check-out
* Daily attendance view
* Weekly attendance view
* Present / Absent / Half-day / Leave status
* Employees can view their own attendance
* HR/Admin can monitor employee attendance

## 📝 Leave & Time-Off Management

Employees can:

* Apply for leave
* Select leave type
* Select date range
* Add remarks
* Track request status

Leave requests support:

* 🟡 Pending
* 🟢 Approved
* 🔴 Rejected

HR/Admin can:

* View leave requests
* Approve requests
* Reject requests
* Add comments

## 💰 Payroll & Salary Management

### Employee

* View salary information
* Access payroll information in read-only mode

### Admin / HR

* View employee payroll information
* Update salary structures
* Maintain payroll accuracy

## 📊 Analytics & Reports

The system provides HR/Admin with insights such as:

* Employee statistics
* Attendance statistics
* Leave statistics
* Payroll information
* HR activity reports

> Additional analytics and reporting features can be expanded as the system evolves.

## 🔔 Notifications

The system is designed to provide alerts for important HR events such as:

* Leave status updates
* HR approvals
* Attendance-related notifications
* Other important employee activities

---

# 🏗️ System Architecture

```text
                    ┌──────────────────┐
                    │      USER        │
                    └────────┬─────────┘
                             │
                             ▼
                  ┌─────────────────────┐
                  │  React + Vite UI    │
                  │   Tailwind CSS      │
                  └──────────┬──────────┘
                             │
                         REST APIs
                             │
                             ▼
                  ┌─────────────────────┐
                  │   Node.js + Express │
                  │      Backend        │
                  └───────┬──────┬──────┘
                          │      │
             ┌────────────┘      └─────────────┐
             ▼                                 ▼
    ┌─────────────────┐               ┌─────────────────┐
    │  Supabase Auth  │               │      MySQL      │
    │                 │               │    Database     │
    └─────────────────┘               └─────────────────┘
                                             │
                    ┌────────────────────────┼────────────────────┐
                    │                        │                    │
                    ▼                        ▼                    ▼
               Employees                 Attendance             Leave
                    │                        │                    │
                    └────────────────────────┼────────────────────┘
                                             │
                                             ▼
                                        Payroll
                                             │
                                             ▼
                                         Analytics
```

---

# 🛠️ Technology Stack

## Frontend

* **React**
* **Vite**
* **Tailwind CSS**
* **React Router**

## Backend

* **Node.js**
* **Express.js**

## Authentication

* **Supabase Auth**

## Database

* **MySQL**

## Database Driver / Integration

* **mysql2**

## Development Tools

* **Git**
* **GitHub**
* **VS Code**
* **Postman**

## Additional Technologies

* **CORS**
* **dotenv**
* **Nodemon**
* **Concurrently**

---

# 📂 Project Structure

```text
odoo-hackathon-2026-project/
│
├── Frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── server.js
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   └── ...
│
├── database/
│   ├── schema/
│   ├── migrations/
│   └── ...
│
├── .gitignore
├── package.json
└── README.md
```

> The structure may evolve as additional modules are implemented.

---

# ⚙️ Prerequisites

Before running Dayflow locally, make sure you have installed:

* **Node.js**
* **npm**
* **MySQL**
* **Git**

You will also need a configured **Supabase project** for authentication.

---

# 🚀 Installation

## 1. Clone the Repository

```bash
git clone https://github.com/kudva70/odoo-hackathon-2026-project.git
```

Navigate into the project:

```bash
cd odoo-hackathon-2026-project
```

---

## 2. Install Backend Dependencies

From the project root:

```bash
npm install
```

---

## 3. Install Frontend Dependencies

```bash
cd Frontend
npm install
```

Return to the project root:

```bash
cd ..
```

---

# 🔐 Environment Variables

Create the required `.env` files locally.

### Backend

Example:

```env
PORT=5000

DB_HOST=localhost
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_NAME=dayflow

SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Frontend

If required by the frontend configuration:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

> **Never commit `.env` files, passwords, database credentials, or API keys to GitHub.**

---

# ▶️ Running the Application

From the project root:

```bash
npm run dev
```

This starts the backend and frontend development servers together.

### Backend

```text
Node.js + Express
http://localhost:5000
```

### Frontend

```text
React + Vite
http://localhost:5173
```

> The exact ports may change depending on the local configuration.

---

# 🔄 Development Workflow

This project uses Git and GitHub for collaborative development.

Before starting work:

```bash
git pull
```

After completing a feature:

```bash
git add .
git commit -m "Describe your changes"
git push
```

Team members should work on separate modules/files whenever possible to minimize merge conflicts.

---

# 👥 Team

| Member                 | Responsibility                                                      |
| ---------------        | ------------------------------------------------------------------- |
| **Aditya Kudva K**     | System architecture, authentication, integration, GitHub management |
| **Prakyath Poorary**   | Backend, employee management, attendance                            |
| **Prithvi Shetty**     | Frontend, dashboards, UI/UX                                         |
| **Prathik Shetty**     | Leave management, payroll, analytics, testing                       |

---


---

# 🎯 Project Goals

Dayflow aims to provide:

* A centralized HR management platform
* Faster HR workflows
* Better employee self-service
* Transparent leave and attendance tracking
* Role-based access to sensitive HR information
* Better visibility into organizational data
* A clean and intuitive user experience

---

# 🏆 Odoo Hackathon 2026

**Project:** Dayflow — Human Resource Management System

**Repository:**
https://github.com/kudva70/odoo-hackathon-2026-project

Built as part of the **Odoo Hackathon 2026**.

---

## 📄 License

This project was developed for the Odoo Hackathon 2026.

---

<p align="center">
  <b>Dayflow — Every workday, perfectly aligned. 🚀</b>
</p>
