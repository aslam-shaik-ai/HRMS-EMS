# 🏢 EMS – HRMS SaaS Platform

A **production-ready, SaaS-style HRMS (Employee Management System)** built to manage **employees, attendance, and leave workflows** with secure authentication, role-based authorization, and real-time dashboards.

This project is designed and documented like a **real-world SaaS product**, not just a demo app.

---

## 🚀 Product Overview

**EMS (Employee Management System)** is a scalable HRMS platform suitable for startups and enterprises to:

- Centralize employee data  
- Track daily attendance  
- Manage leave workflows  
- Provide role-based dashboards  
- Ensure secure, stateless authentication  

---

## 🌐 System Architecture

Client (React + Vite)
↓
REST APIs (JWT-secured)
↓
API Layer (Spring Boot)
↓
PostgreSQL Database

---

## 🧠 Backend Architecture (Clean Layered Design)

Client → Controller → Service → Repository → Database
↓
DTOs

### Architectural Principles

- DTO-based API responses  
- No direct entity exposure  
- Clean layered separation  
- Global exception handling  
- Stateless JWT security  

---

## ✨ Core SaaS Features

### 🔐 Authentication & Authorization

- JWT-based stateless authentication  
- BCrypt password hashing  
- Role-based access (ADMIN / EMPLOYEE)  
- Secured APIs with Spring Security  
- Protected frontend routes  

---

### 👥 Employee Management

- Employee CRUD operations  
- Department mapping  
- Pagination & sorting  
- Admin-controlled access  

---

### 🕒 Attendance Management

- Daily check-in / check-out  
- Monthly attendance reports  
- Admin employee-wise monitoring  

---

### 📝 Leave Management

- Leave application workflow  
- Admin approval / rejection  
- Leave history & summaries  

---

### 📊 Dashboards & Analytics

**Admin Dashboard**
- Total employees  
- Employees present today  
- Employees on leave  

**Employee Dashboard**
- Today’s attendance status  
- Attendance & leave overview  

---

## 🛠 Tech Stack

### Frontend

- React  
- Vite  
- JavaScript  
- Axios  
- React Router  
- Context API  
- Tailwind CSS  

### Backend

- Java 17  
- Spring Boot  
- Spring Security + JWT  
- JPA / Hibernate  
- PostgreSQL  - NeonDb
- Maven  

---

## 📁 Project Structure

### Frontend

ems_frontend/
├── src/
│ ├── api/
│ ├── auth/
│ ├── components/
│ ├── contexts/
│ ├── pages/
│ ├── routes/
│ └── App.jsx
├── .env.local
└── package.json


---

## ⚙️ Environment Configuration

### Frontend (Vite)

```env

VITE_API_BASE_URL=secret_api
DB_URL=jdbc:secret_url
DB_USERNAME=db_secret
DB_PASSWORD=secret_password

▶️ Local Development

### Backend

mvn clean package -DskipTests

clone from remote

### Frontend

npm install
npm run dev

### ☁️ Deployment

Frontend: Vercel

Backend: Render

Database: PostgreSQL on Neon

📌 Project Status

✅ Frontend complete
✅ Backend complete
✅ Secure & scalable
✅ Production-ready
✅ SaaS architecture compliant


👨‍💻 Author

Shaik Aslam  ✨ 
Full Stack Developer 🌐