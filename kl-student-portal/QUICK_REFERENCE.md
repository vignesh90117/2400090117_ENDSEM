# KL Student Portal - Quick Reference Card

## 🎯 Project Quick Facts

| Aspect | Details |
|--------|---------|
| **Project Name** | KL University Student Portal |
| **Current Version** | 1.0.0 (Stable) |
| **Release Date** | November 28, 2025 |
| **Status** | Production Ready |
| **License** | MIT |

---

## 🚀 Quick Start (Copy & Paste)

### Terminal 1: Start Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
# Server runs on http://localhost:5000
```

### Terminal 2: Start Frontend
```bash
cd frontend
npm install
npm start
# App opens at http://localhost:3000
```

### Terminal 3: MongoDB (if not running)
```bash
# Windows
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

---

## 🔗 Important URLs

| Service | URL |
|---------|-----|
| Frontend App | http://localhost:3000 |
| Backend API | http://localhost:5000 |
| API Docs | `docs/API_REFERENCE.md` |
| Health Check | http://localhost:5000/health |

---

## 📁 Key Directories

```
backend/src/
├── models/        → Database schemas
├── controllers/   → Business logic
├── routes/        → API endpoints
├── middleware/    → JWT auth
└── index.js       → Server entry

frontend/src/
├── components/    → React components
├── App.jsx        → Main app
└── App.css        → Global styles

docs/
├── API_REFERENCE.md
├── SETUP_GUIDE.md
├── GIT_WORKFLOW.md
└── DEPLOYMENT_GUIDE.md
```

---

## 🔐 Login Test Credentials

### First Time Setup
1. Register at http://localhost:3000
2. Fill in the registration form:
   - Roll Number: 2024001
   - Email: student@university.com
   - Password: test123456
   - Department: CSE
   - Semester: 3

3. Login with registered credentials

---

## 📡 Key API Endpoints

```
# Authentication
POST   /api/students/register
POST   /api/students/login

# Student Profile
GET    /api/students/profile
PUT    /api/students/profile

# Courses
GET    /api/courses
POST   /api/courses/enroll
GET    /api/courses/student/courses

# Health
GET    /health
```

---

## 🔄 Git Commands Cheat Sheet

```bash
# Setup
git clone <repo-url>
git config user.name "Your Name"
git config user.email "email@university.com"

# Create feature
git checkout -b feature/name
git add .
git commit -m "[FEAT] Description"
git push origin feature/name

# Update version
# Edit: backend/package.json, frontend/package.json
# Edit: versions/VERSION.json, versions/CHANGELOG.md
# Then:
git commit -m "chore: Release v1.x.x"
git tag -a v1.x.x -m "Release v1.x.x"
git push origin main --tags
```

---

## 🛠️ Common Commands

### Backend
```bash
cd backend
npm install          # Install dependencies
npm run dev          # Start with nodemon
npm test             # Run tests
npm start            # Start production
```

### Frontend
```bash
cd frontend
npm install          # Install dependencies
npm start            # Start dev server
npm run build        # Build for production
npm test             # Run tests
```

---

## 📊 Technology Quick Reference

### Backend Stack
- Node.js + Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for passwords

### Frontend Stack
- React.js
- React Router
- Axios for API calls
- CSS3 styling

### Tools
- npm (package management)
- Git (version control)
- MongoDB (database)

---

## 🔍 Troubleshooting Quick Fixes

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### Clear npm Cache
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### MongoDB Issues
```bash
# Verify running
mongo --version

# Connect to database
mongo mongodb://localhost:27017
```

### JWT Token Issues
- Clear localStorage: Open DevTools → Application → Storage → Local Storage → Clear
- Re-login to get new token

---

## 📈 File Updates Checklist

### When Updating Version
- [ ] Update `backend/package.json` - version field
- [ ] Update `frontend/package.json` - version field
- [ ] Update `versions/VERSION.json` - currentVersion & versions array
- [ ] Update `versions/CHANGELOG.md` - add new version entry
- [ ] Commit: `git commit -m "chore: Release vX.X.X"`
- [ ] Create tag: `git tag -a vX.X.X -m "Release vX.X.X"`

### When Adding New Feature
- [ ] Create feature branch: `git checkout -b feature/name`
- [ ] Add code to `backend/src/` or `frontend/src/`
- [ ] Update API docs if needed
- [ ] Test locally
- [ ] Commit: `git commit -m "[FEAT] Description"`
- [ ] Push and create PR

---

## 🚀 Deployment Quick Guide

### Heroku
```bash
heroku login
heroku create app-name
git push heroku main
heroku config:set KEY=value
```

### AWS EC2
```bash
ssh -i key.pem ec2-user@ip-address
git clone repo-url
cd kl-student-portal/backend
npm install
npm start
```

---

## 📚 Documentation Quick Links

| Need | Link |
|------|------|
| Project Overview | [README.md](README.md) |
| Setup Instructions | [docs/SETUP_GUIDE.md](docs/SETUP_GUIDE.md) |
| API Documentation | [docs/API_REFERENCE.md](docs/API_REFERENCE.md) |
| Git Workflow | [docs/GIT_WORKFLOW.md](docs/GIT_WORKFLOW.md) |
| Deployment | [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md) |
| Version Info | [versions/CHANGELOG.md](versions/CHANGELOG.md) |
| Navigation | [INDEX.md](INDEX.md) |

---

## 🎓 Learning Resources

- Node.js Docs: https://nodejs.org/docs/
- Express Guide: https://expressjs.com/
- React Docs: https://react.dev/
- MongoDB Guide: https://docs.mongodb.com/
- JWT Info: https://jwt.io/

---

## 📞 Quick Support

### Can't Start Backend?
1. Check MongoDB is running
2. Verify .env file exists and has MONGODB_URI
3. Run: `npm install` again
4. Check port 5000 is free

### Can't Connect to API?
1. Verify backend is running
2. Check CORS configuration
3. Verify API URL in frontend
4. Check network in browser DevTools

### Lost Password?
- Password reset not yet implemented
- Create new account or contact admin

---

## 🔐 Security Reminders

⚠️ **Never commit:**
- `.env` files
- API keys or secrets
- JWT_SECRET
- MongoDB connection strings

✅ **Always:**
- Use `.env.example` templates
- Store secrets in environment variables
- Use HTTPS in production
- Validate all inputs

---

## 📅 Version Timeline

| Version | Date | Status |
|---------|------|--------|
| 1.0.0 | 2025-11-28 | Stable ✅ |
| 0.9.0 | 2025-11-27 | Beta 🔄 |
| 1.1.0 | TBD | Planned 📋 |

---

## ✨ Features Implemented

✅ Student Authentication & Registration
✅ Student Profile Management
✅ Course Browsing
✅ Course Enrollment
✅ Dashboard
✅ JWT Authorization
✅ Responsive Design
✅ Error Handling

---

**Last Updated:** November 28, 2025
**Quick Reference v1.0**
