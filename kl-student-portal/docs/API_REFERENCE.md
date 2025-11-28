# KL Student Portal - API Reference

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

---

## Student Endpoints

### Register Student
- **Method:** POST
- **Endpoint:** `/students/register`
- **Auth:** Not required
- **Request Body:**
```json
{
  "rollNumber": "2024001",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@university.com",
  "password": "securePassword123",
  "department": "CSE",
  "semester": 3,
  "phone": "9876543210"
}
```
- **Response (201):**
```json
{
  "message": "Student registered successfully",
  "student": {
    "_id": "507f1f77bcf86cd799439011",
    "rollNumber": "2024001",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@university.com",
    "department": "CSE",
    "semester": 3,
    "gpa": 0,
    "phone": "9876543210",
    "createdAt": "2025-11-28T10:30:00Z"
  }
}
```

### Login Student
- **Method:** POST
- **Endpoint:** `/students/login`
- **Auth:** Not required
- **Request Body:**
```json
{
  "email": "john@university.com",
  "password": "securePassword123"
}
```
- **Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "student": {
    "_id": "507f1f77bcf86cd799439011",
    "rollNumber": "2024001",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@university.com",
    "department": "CSE",
    "semester": 3,
    "gpa": 8.5
  }
}
```

### Get Student Profile
- **Method:** GET
- **Endpoint:** `/students/profile`
- **Auth:** Required
- **Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "rollNumber": "2024001",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@university.com",
  "department": "CSE",
  "semester": 3,
  "gpa": 8.5,
  "phone": "9876543210",
  "address": "123 Main Street",
  "parentName": "Mr. Doe",
  "parentPhone": "9876543211",
  "createdAt": "2025-11-28T10:30:00Z",
  "updatedAt": "2025-11-28T15:45:00Z"
}
```

### Update Student Profile
- **Method:** PUT
- **Endpoint:** `/students/profile`
- **Auth:** Required
- **Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "phone": "9876543210",
  "address": "123 Main Street",
  "parentName": "Mr. Doe",
  "parentPhone": "9876543211"
}
```
- **Response (200):**
```json
{
  "message": "Profile updated successfully",
  "student": { ... }
}
```

### Get All Students (Admin)
- **Method:** GET
- **Endpoint:** `/students/all`
- **Auth:** Required
- **Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "rollNumber": "2024001",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@university.com",
    "department": "CSE",
    "semester": 3,
    "gpa": 8.5
  },
  ...
]
```

---

## Course Endpoints

### Get All Courses
- **Method:** GET
- **Endpoint:** `/courses`
- **Auth:** Not required
- **Query Parameters:**
  - `department` (optional): Filter by department
  - `semester` (optional): Filter by semester
- **Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "courseCode": "CSE101",
    "courseName": "Introduction to Computer Science",
    "credits": 3,
    "instructor": "Dr. Smith",
    "department": "CSE",
    "semester": 1,
    "capacity": 60,
    "enrolled": 45,
    "schedule": {
      "days": ["Monday", "Wednesday", "Friday"],
      "startTime": "09:00",
      "endTime": "10:30"
    },
    "createdAt": "2025-11-28T10:00:00Z"
  },
  ...
]
```

### Get Course Details
- **Method:** GET
- **Endpoint:** `/courses/:id`
- **Auth:** Not required
- **Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "courseCode": "CSE101",
  "courseName": "Introduction to Computer Science",
  "credits": 3,
  "instructor": "Dr. Smith",
  "department": "CSE",
  "semester": 1,
  "capacity": 60,
  "enrolled": 45,
  "schedule": { ... }
}
```

### Create Course (Admin)
- **Method:** POST
- **Endpoint:** `/courses`
- **Auth:** Required
- **Request Body:**
```json
{
  "courseCode": "CSE101",
  "courseName": "Introduction to Computer Science",
  "credits": 3,
  "instructor": "Dr. Smith",
  "department": "CSE",
  "semester": 1,
  "capacity": 60,
  "schedule": {
    "days": ["Monday", "Wednesday", "Friday"],
    "startTime": "09:00",
    "endTime": "10:30"
  }
}
```
- **Response (201):**
```json
{
  "message": "Course created successfully",
  "course": { ... }
}
```

### Enroll in Course
- **Method:** POST
- **Endpoint:** `/courses/enroll`
- **Auth:** Required
- **Request Body:**
```json
{
  "courseId": "507f1f77bcf86cd799439012"
}
```
- **Response (201):**
```json
{
  "message": "Enrolled successfully",
  "enrollment": {
    "_id": "507f1f77bcf86cd799439013",
    "student": "507f1f77bcf86cd799439011",
    "course": "507f1f77bcf86cd799439012",
    "grade": null,
    "marks": null,
    "attendance": 0,
    "status": "active",
    "enrolledAt": "2025-11-28T10:30:00Z"
  }
}
```

### Get Student's Courses
- **Method:** GET
- **Endpoint:** `/courses/student/courses`
- **Auth:** Required
- **Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439013",
    "student": "507f1f77bcf86cd799439011",
    "course": {
      "_id": "507f1f77bcf86cd799439012",
      "courseCode": "CSE101",
      "courseName": "Introduction to Computer Science",
      "credits": 3,
      "instructor": "Dr. Smith"
    },
    "grade": null,
    "marks": null,
    "attendance": 0,
    "status": "active",
    "enrolledAt": "2025-11-28T10:30:00Z"
  },
  ...
]
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Error message describing the issue"
}
```

### 401 Unauthorized
```json
{
  "message": "Invalid credentials or missing token"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Server Error
```json
{
  "message": "Server error",
  "error": "Detailed error message"
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Successful request |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Missing or invalid token |
| 404 | Not Found - Resource does not exist |
| 500 | Internal Server Error |

---

## Rate Limiting

Currently no rate limiting is implemented. This should be added in production.

## CORS

CORS is enabled. Requests from `http://localhost:3000` are allowed.

---

**Last Updated:** November 28, 2025
