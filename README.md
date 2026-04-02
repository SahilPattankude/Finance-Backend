# 💰 Finance Data Processing & Access Control Backend

A robust backend system for managing financial records with **role-based access control (RBAC)**, built using Node.js, Express, and MongoDB.

This project demonstrates clean backend architecture, secure authentication, structured APIs, and scalable data handling for a finance dashboard system.

---
## 🧩 System Architecture

![Architecture Diagram](./docs/architecture.png)

## 🚀 Features

* 🔐 JWT-based Authentication
* 👥 Role-Based Access Control (Viewer, Analyst, Admin)
* 📊 Financial Records Management (CRUD operations)
* 📈 Dashboard Summary APIs (income, expenses, balance)
* 🧠 Clean Architecture (routes, services, models, middleware)
* ⚠️ Input Validation & Error Handling
* 🗑️ Soft Delete Functionality
* 🔍 Filtering & Query Support

---

## 🏗️ Tech Stack

* Node.js
* Express.js
* MongoDB + Mongoose
* JWT (Authentication)
* express-validator

---

## 📁 Project Structure

```
Finance-Backend/
│── config/           # Database connection
│── middleware/       # Auth & RBAC middleware
│── models/           # Mongoose schemas
│── routes/           # API routes
│── services/         # Business logic
│── .env              # Environment variables
│── server.js         # Entry point
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/Finance-Backend.git
cd Finance-Backend
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Create `.env` File

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 4️⃣ Run Server

```bash
npm start
```

Server runs on:

```
http://localhost:3000
```

---

## 🔐 Roles & Permissions

| Role    | Permissions                          |
| ------- | ------------------------------------ |
| Viewer  | View financial records               |
| Analyst | View records + dashboard insights    |
| Admin   | Full access (CRUD + user management) |

---

## 📌 API Endpoints

### 🔑 Auth

* `POST /api/auth/register` → Register user
* `POST /api/auth/login` → Login user

---

### 👤 Users

* `GET /api/users` → Get all users (Admin)
* `PATCH /api/users/:id` → Update user
* `DELETE /api/users/:id` → Deactivate user

---

### 💰 Records

* `GET /api/records` → Get all records
* `GET /api/records/:id` → Get single record
* `POST /api/records` → Create record (Admin)
* `PATCH /api/records/:id` → Update record (Admin)
* `DELETE /api/records/:id` → Soft delete record (Admin)

---

### 📊 Dashboard

* `GET /api/dashboard` → Summary data

Example Response:

```json
{
  "totalIncome": 50000,
  "totalExpense": 20000,
  "netBalance": 30000
}
```

---

## 🔍 Filtering Example

```
GET /api/records?type=income&category=salary
```

---

## ⚠️ Validation & Error Handling

* Proper input validation using express-validator
* Meaningful error messages
* Standard HTTP status codes
* Global error handling middleware

---

## 🗑️ Soft Delete

Records are not permanently deleted.
Instead, a `deletedAt` field is used to mark records as deleted.

---

## 🧠 Design Decisions

* Used **service layer** to separate business logic from routes
* Implemented **RBAC using role hierarchy**
* Applied **middleware-based authentication and authorization**
* Used **MongoDB aggregation for dashboard summaries**

---

## 🚀 Optional Enhancements

* Pagination for records
* Search functionality
* API documentation (Swagger)
* Deployment (Render / Railway)

---

## 📌 Assumptions

* JWT is used for authentication
* Roles are predefined (viewer, analyst, admin)
* Only admins can modify financial records
* Soft delete is preferred over permanent deletion

---

## 🧑‍💻 Author

**Sahil Pattankude**
GitHub: https://github.com/SahilPattankude

---
