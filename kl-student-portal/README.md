# KL University Student Portal

A comprehensive web-based student portal for KL University, enabling students to manage their academic information, enroll in courses, and track their academic progress.

## 🎯 Project Overview

The KL Student Portal is a full-stack web application designed to streamline student management and academic operations. It provides students with a centralized platform to access courses, manage their profile, and track academic performance.

### Key Features
- 👤 **Student Authentication** - Secure login and registration
- 📚 **Course Management** - Browse and enroll in courses
- 📊 **Academic Dashboard** - View grades, GPA, and course information
- 🔐 **JWT Authentication** - Secure API endpoints
- 📱 **Responsive Design** - Works on desktop and mobile devices

## 📋 Table of Contents

- [System Architecture](#system-architecture)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Version Management](#version-management)
- [Contributing](#contributing)
- [License](#license)

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (React.js)                  │
│                                                         │
│  ├─ Login/Register                                     │
│  ├─ Dashboard                                          │
│  ├─ Courses & Enrollment                              │
│  └─ Profile Management                                 │
└────────────────┬────────────────────────────────────────┘
                 │ HTTP/REST
                 │
┌────────────────▼────────────────────────────────────────┐
│              Backend (Node.js/Express)                  │
│                                                         │
│  ├─ Student Routes                                     │
│  ├─ Course Routes                                      │
│  ├─ Authentication Middleware                         │
│  └─ Controllers & Models                              │
└────────────────┬────────────────────────────────────────┘
                 │
┌────────────────▼────────────────────────────────────────┐
│           Database (MongoDB)                            │
│                                                         │
│  ├─ Students Collection                               │
│  ├─ Courses Collection                                │
│  └─ Enrollments Collection                            │
└─────────────────────────────────────────────────────────┘
```

## 📦 Prerequisites

### Required Software
- **Node.js** (v14.0.0 or higher)
- **npm** (v6.0.0 or higher)
- **MongoDB** (v4.4 or higher)
- **Git**

### System Requirements
- RAM: 2GB minimum
- Disk Space: 500MB
- Windows 10/11, macOS, or Linux

## 🚀 Installation

### Step 1: Clone the Repository
```bash
git clone https://github.com/yourusername/kl-student-portal.git
cd kl-student-portal
```

### Step 2: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 3: Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

## ⚙️ Configuration

### Backend Configuration (.env)
Create `.env` file in the `backend` directory:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/kl-student-portal

# Server
PORT=5000
NODE_ENV=development

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Optional
LOG_LEVEL=debug
CORS_ORIGIN=http://localhost:3000
```

### Frontend Configuration
Create `.env` file in the `frontend` directory:

```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_API_VERSION=v1
```

## 🏃 Running the Application

### Start MongoDB
```bash
# Windows
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Start Backend Server
```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
```

### Start Frontend Application
```bash
cd frontend
npm start
# Application opens at http://localhost:3000
```

## 📡 API Documentation

### Authentication Endpoints

#### Register Student
```http
POST /api/students/register
Content-Type: application/json

{
  "rollNumber": "2024001",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@university.com",
  "password": "password123",
  "department": "CSE",
  "semester": 3,
  "phone": "9876543210"
}
```

#### Login
```http
POST /api/students/login
Content-Type: application/json

{
  "email": "john@university.com",
  "password": "password123"
}

Response:
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "student": { ... }
}
```

### Student Endpoints

#### Get Profile
```http
GET /api/students/profile
Authorization: Bearer <token>
```

#### Update Profile
```http
PUT /api/students/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "phone": "9876543210",
  "address": "123 Main St"
}
```

### Course Endpoints

#### Get All Courses
```http
GET /api/courses
```

#### Get Course Details
```http
GET /api/courses/:id
```

#### Enroll in Course
```http
POST /api/courses/enroll
Authorization: Bearer <token>
Content-Type: application/json

{
  "courseId": "507f1f77bcf86cd799439011"
}
```

#### Get Student's Courses
```http
GET /api/courses/student/courses
Authorization: Bearer <token>
```

## 📁 Project Structure

```
kl-student-portal/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   ├── Student.js
│   │   │   ├── Course.js
│   │   │   └── Enrollment.js
│   │   ├── controllers/
│   │   │   ├── studentController.js
│   │   │   └── courseController.js
│   │   ├── routes/
│   │   │   ├── studentRoutes.js
│   │   │   └── courseRoutes.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   └── index.js
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Courses.jsx
│   │   │   └── *.css
│   │   ├── App.jsx
│   │   └── App.css
│   ├── public/
│   └── package.json
│
├── versions/
│   ├── VERSION.json
│   └── CHANGELOG.md
│
├── docs/
│   └── README.md
│
└── README.md
```

## 📌 Version Management

### Current Version: 1.0.0 (Stable)

For detailed version information, see `versions/CHANGELOG.md`

### Version Strategy
- **Major (x.0.0)** - Breaking changes, new features
- **Minor (0.x.0)** - New features, backward compatible
- **Patch (0.0.x)** - Bug fixes, improvements

### Updating Version
1. Update `package.json` version in both backend and frontend
2. Update `versions/VERSION.json` with new version details
3. Add entry to `versions/CHANGELOG.md`
4. Commit with message: `chore: Release v1.x.x`

## 🤝 Contributing

### Development Workflow
1. Create a feature branch: `git checkout -b feature/feature-name`
2. Make your changes
3. Commit: `git commit -m "[FEAT] Description"`
4. Push: `git push origin feature/feature-name`
5. Create a Pull Request

### Code Standards
- Follow JavaScript/React best practices
- Use meaningful variable names
- Add comments for complex logic
- Test your changes before committing

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env`
- Verify MongoDB port (default: 27017)

### Port Already in Use
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill process (Windows)
taskkill /PID <PID> /F
```

### CORS Errors
- Ensure backend is running on correct port
- Verify CORS configuration in backend

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For issues, questions, or suggestions, please:
1. Check existing issues on GitHub
2. Create a new issue with detailed information
3. Contact the development team

---

**Last Updated:** November 28, 2025
**Maintainer:** KL University
**Status:** Active Development
