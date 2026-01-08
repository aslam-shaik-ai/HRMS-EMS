🏢 Employee Management System (EMS)

A production-ready Spring Boot backend for managing employees, attendance, and leave workflows with JWT-based authentication and role-based authorization.

🚀 Features

This application provides secure REST APIs for:

	👥 Employee & department management

	🕒 Daily attendance tracking

	📝 Leave application & approval

	📊 Admin and employee dashboards

	🧱 Built using clean layered architecture and DTO-driven APIs.

🧠 Architecture & Flow

Client → Controller → Service → Repository → Database
                  ↓
                 DTOs


⦁	Controllers handle request/response

⦁	Services contain business logic

⦁	Repositories interact with the database

⦁	DTOs prevent entity exposure

⦁	Security enforced via JWT filters

🔐 Security


⦁	JWT-based stateless authentication

⦁	BCrypt password hashing

⦁	Role-based access (ADMIN / EMPLOYEE)

⦁	Secured endpoints via Spring Security filters

🔑 Core Modules

🔐 Authentication

⦁	JWT-based stateless authentication

⦁	BCrypt password hashing

⦁	Secured REST endpoints

👥 Employees


⦁	CRUD operations

⦁	Department mapping

⦁	Pagination & sorting

🕒 Attendance


⦁	Daily check-in / check-out

⦁	Monthly attendance reports

⦁	Admin employee-wise attendance view

📝 Leave Management

⦁	Apply for leave

⦁	Approval / rejection by admin

⦁	Leave history & summaries

📊 Dashboards


⦁	Admin: total employees, present today, on leave

⦁	Employee: today’s status, attendance & leave overview

🛠 Tech Stack

1.	Java 17

2.	Spring Boot

3.	Spring Security + JWT

4.	JPA / Hibernate

5.	PostgreSQL

6.	Maven

🔑 Key Practices

⦁	DTO-based API responses

⦁	Global exception handling

⦁	Clean package separation

⦁	Production-ready security configuration

▶️ Run Locally


⦁	mmvn clean package -DskipTests

⦁	java -jar target/Employee_Management_System-0.0.1-SNAPSHOT.jar

⦁	Environment variables are used for DB credentials and secrets.

⦁	application.properties, .env, and target/ are ignored via .gitignore

📌 Status


✅ Backend complete
✅ Secure & scalable
✅ Ready for frontend integration or deployment