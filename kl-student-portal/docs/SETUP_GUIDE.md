# KL Student Portal - Configuration Guidelines

## Setup Instructions

### 1. MongoDB Setup

#### Windows
1. Download MongoDB Community Edition from https://www.mongodb.com/try/download/community
2. Run the installer
3. Choose "Install MongoDB as a Service"
4. Start MongoDB from Services

#### macOS
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Linux (Ubuntu)
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
```

### 2. Node.js Setup

1. Download from https://nodejs.org/ (LTS version recommended)
2. Install npm (comes with Node.js)
3. Verify installation:
```bash
node --version
npm --version
```

### 3. Project Dependencies

#### Backend Dependencies
```
express: ^4.18.2         # Web framework
mongoose: ^7.0.0         # MongoDB ODM
dotenv: ^16.0.3          # Environment variables
bcryptjs: ^2.4.3         # Password hashing
jsonwebtoken: ^9.0.0     # JWT authentication
cors: ^2.8.5             # CORS middleware
morgan: ^1.10.0          # HTTP logging
```

#### Frontend Dependencies
```
react: ^18.2.0           # UI library
react-dom: ^18.2.0       # React DOM
react-router-dom: ^6.10.0 # Routing
axios: ^1.3.0            # HTTP client
react-scripts: 5.0.1     # Build scripts
```

### 4. Environment Configuration

#### Backend Configuration
Create `backend/.env`:
```env
MONGODB_URI=mongodb://localhost:27017/kl-student-portal
PORT=5000
JWT_SECRET=your_complex_secret_key_here_min_32_chars
NODE_ENV=development
LOG_LEVEL=debug
CORS_ORIGIN=http://localhost:3000
```

#### Frontend Configuration
Create `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_API_VERSION=v1
```

### 5. Database Initialization

#### Create Initial Database and Collections

```javascript
// Connect to MongoDB and create collections
use kl-student-portal

// Create students collection
db.createCollection("students", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["rollNumber", "email", "firstName", "lastName"],
      properties: {
        rollNumber: { bsonType: "string" },
        email: { bsonType: "string" },
        firstName: { bsonType: "string" },
        lastName: { bsonType: "string" }
      }
    }
  }
})

// Create courses collection
db.createCollection("courses")

// Create enrollments collection
db.createCollection("enrollments")

// Create indexes
db.students.createIndex({ "email": 1 }, { unique: true })
db.students.createIndex({ "rollNumber": 1 }, { unique: true })
db.courses.createIndex({ "courseCode": 1 }, { unique: true })
```

### 6. Sample Data

```javascript
// Sample Students
db.students.insertMany([
  {
    rollNumber: "2024001",
    firstName: "John",
    lastName: "Doe",
    email: "john@university.com",
    password: "$2a$10$...", // bcrypt hashed
    department: "CSE",
    semester: 3,
    gpa: 8.5,
    phone: "9876543210",
    createdAt: new Date(),
    updatedAt: new Date()
  }
])

// Sample Courses
db.courses.insertMany([
  {
    courseCode: "CSE101",
    courseName: "Introduction to Programming",
    credits: 3,
    instructor: "Dr. Smith",
    department: "CSE",
    semester: 1,
    capacity: 60,
    enrolled: 45,
    schedule: {
      days: ["Monday", "Wednesday", "Friday"],
      startTime: "09:00",
      endTime: "10:30"
    },
    createdAt: new Date()
  }
])
```

## Security Configuration

### JWT Security
- Store `JWT_SECRET` securely (use environment variables)
- Use HTTPS in production
- Set token expiration to 7 days for web, shorter for mobile
- Implement refresh token mechanism for long sessions

### Password Security
- Minimum 8 characters
- Use bcryptjs for hashing (already configured)
- Force password change on first login
- Implement password reset mechanism

### Database Security
- Enable MongoDB authentication
- Use IP whitelist
- Regular backups
- Implement data encryption at rest

### CORS Configuration
- Only allow trusted origins
- Update CORS_ORIGIN for production deployment

## Production Deployment

### Environment Variables (Production)
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/kl-student-portal
PORT=443
JWT_SECRET=production_secret_key_min_32_chars
NODE_ENV=production
LOG_LEVEL=error
CORS_ORIGIN=https://yourdomain.com
```

### Performance Optimization
- Enable compression middleware
- Implement caching strategies
- Optimize database queries
- Use CDN for static assets
- Enable rate limiting

### Monitoring
- Set up error tracking (Sentry)
- Implement logging (Winston/Morgan)
- Monitor API performance
- Set up health check endpoints

## Troubleshooting

### MongoDB Connection Failed
- Ensure MongoDB service is running
- Check connection string in .env
- Verify network connectivity

### Port Already in Use
```bash
# Find and kill process
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Node Modules Issues
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules
npm install
```

### JWT Token Errors
- Verify JWT_SECRET is set correctly
- Check token expiration
- Ensure Authorization header format: "Bearer <token>"

---

**Last Updated:** November 28, 2025
