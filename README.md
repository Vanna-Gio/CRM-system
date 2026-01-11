
# CRM System

A full-stack CRM (Customer Relationship Management) system built to demonstrate
real-world web application development with authentication, role-based access,
and clean architecture.

This project is designed to reflect how CRM systems are built and maintained
in a professional environment.

---

## 🚀 Tech Stack

**Frontend**
- React
- React Router
- Axios

**Backend**
- Node.js
- Express.js
- JWT Authentication
- bcrypt (password hashing)

**Database**
- MySQL

**Tools**
- Git & GitHub
- REST API

---

## ✨ Features

- User authentication (Login)
- JWT protected APIs
- Role-based access (Admin / Staff)
- Customer management (CRUD)
  - Create customer
  - View customer list
  - Delete customer (Admin only)
- Clean project structure
- Separation of concerns (routes, models, services)

---

## 📁 Project Structure

```

crm-system/
├─ backend/
│   ├─ routes/
│   ├─ models/
│   ├─ middleware/
│   └─ server.js
├─ frontend/
│   ├─ pages/
│   ├─ components/
│   └─ services/
└─ README.md

````

---

## 🔐 Authentication Flow

1. User logs in with email and password
2. Server validates credentials
3. JWT token is generated
4. Token is stored in localStorage
5. Protected routes require valid token

---

## ⚙️ How to Run Locally

### Backend

```bash
cd backend
npm install
npm run dev
````

Create a `.env` file:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=crm_system
JWT_SECRET=yourSecretKey
```

---

### Frontend

```bash
cd frontend
npm install
npm start
```

---

## 🧠 What This Project Demonstrates

* Understanding of REST API design
* Authentication and authorization
* Database integration
* Clean and maintainable code
* Real-world CRUD operations
* GitHub workflow with branches and commits

---

## 📌 Future Improvements

* Update customer feature
* Pagination and search
* React Native mobile version
* Deployment (Docker / Cloud)

---

## 👤 Author

**Sovanna Ra**
GitHub: [https://github.com/Vanna-Gio](https://github.com/Vanna-Gio)

