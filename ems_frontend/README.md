# HRMS Frontend (EMS Pro)

A modern, production-ready **Employee Management System (HRMS) Frontend** built with **React + Vite**, deployed on **Vercel**, and integrated with a **Spring Boot backend** which is deployed on render.

This frontend provides a clean dashboard experience for **Admins** and **Employees**, including authentication, attendance tracking, dashboards, and role-based access.

---

## 🚀 Live Demo

* **Frontend (Vercel):** [https://hrms-frontend-two-sand.vercel.app]

---

## 🧱 Tech Stack

* **Framework:** React (Vite)
* **Language:** JavaScript (ES6+)
* **Styling:** Tailwind CSS 
* **Charts:** Chart.js / Recharts 
* **HTTP Client:** Axios
* **Auth:** JWT (Role-based)
* **Deployment:** Vercel 

---

## ✨ Features

### 🔐 Authentication & Authorization

* JWT-based authentication
* Role-based access control (ADMIN / EMPLOYEE)
* Secure API communication via Axios interceptors

### 📊 Dashboards

* **Admin Dashboard**

  * Organization-wide attendance overview
  * Present / Absent / On Leave / Late Check-ins
  * Employee attendance reports

* **Employee Dashboard**

  * Personal attendance status
  * Monthly attendance reports

### ⏱ Attendance Management

* Check-in / Check-out
* Today’s attendance status
* Monthly attendance reports

### 🧠 UX Enhancements

* Loading states
* Empty-state handling
* Error-safe API calls
* Responsive layout

---

## 📂 Project Structure

```
ems_frontend/
├── src/
│   ├── api/                # Axios API wrappers
│   │   ├── axios.js
│   │   ├── attendanceApi.js
│   │   ├── authApi.js
│   │   └── dashboardApi.js
│   ├── components/         # Reusable UI components
│   ├── dashboard/          # Dashboard pages
│   ├── auth/               # Login / Auth pages
│   ├── layout/             # Layout & sidebar
│   ├── charts/             # Chart components
│   ├── assets/
│   └── main.jsx
├── public/
├── .env
├── package.json
└── vite.config.js
```

---

## 🔧 Environment Variables

Created in  a `.env` file 

> ⚠️ **Note:** For Vite, environment variables must start with `VITE_`.

---

## ▶️ Running Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

App will run on:

```
http://localhost:5173
```

---

## 🌐 API Integration

All API calls are centralized using Axios with a base URL

Axios interceptors automatically attach:

* `Authorization: Bearer <JWT>`

---

## 👨‍💻 Author

**Shaik Aslam**
Full Stack Developer

---

⭐ If you like this project, feel free to star the repo and share feedback!
