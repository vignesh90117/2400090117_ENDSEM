# KL Student Portal - Project Navigation Guide

## 📖 Quick Navigation

### Start Here
1. **[README.md](README.md)** - Project overview and quick start
2. **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Complete project implementation summary

### Setup & Installation
1. **[docs/SETUP_GUIDE.md](docs/SETUP_GUIDE.md)** - Detailed setup instructions
2. **Backend:** `backend/` folder with `package.json` and `.env.example`
3. **Frontend:** `frontend/` folder with `package.json`

### API & Development
1. **[docs/API_REFERENCE.md](docs/API_REFERENCE.md)** - Complete API documentation
2. **[docs/GIT_WORKFLOW.md](docs/GIT_WORKFLOW.md)** - Version control procedures
3. **Backend code:** `backend/src/` (models, controllers, routes)
4. **Frontend code:** `frontend/src/` (components, pages, styling)

### Version Management
1. **[versions/VERSION.json](versions/VERSION.json)** - Version metadata
2. **[versions/CHANGELOG.md](versions/CHANGELOG.md)** - Release notes and changes

### Deployment
1. **[docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md)** - Deployment instructions

---

## 🗂️ Directory Map

```
kl-student-portal/
│
├── 📄 README.md                          ← START HERE
├── 📄 PROJECT_SUMMARY.md                 ← Complete overview
├── 📄 INDEX.md                           ← This file
├── .gitignore                            ← Git configuration
│
├── 📁 backend/                           ← Node.js Server
│   ├── src/
│   │   ├── index.js                      ← Server entry point
│   │   ├── models/                       ← Database schemas
│   │   ├── controllers/                  ← Business logic
│   │   ├── routes/                       ← API endpoints
│   │   └── middleware/                   ← Auth & other middleware
│   ├── package.json                      ← Dependencies
│   └── .env.example                      ← Environment template
│
├── 📁 frontend/                          ← React Application
│   ├── src/
│   │   ├── App.jsx                       ← Main app component
│   │   ├── components/                   ← React components
│   │   └── App.css                       ← Global styles
│   ├── public/                           ← Static files
│   └── package.json                      ← Dependencies
│
├── 📁 docs/                              ← Documentation
│   ├── API_REFERENCE.md                  ← API docs
│   ├── SETUP_GUIDE.md                    ← Setup instructions
│   ├── GIT_WORKFLOW.md                   ← Git procedures
│   └── DEPLOYMENT_GUIDE.md               ← Deployment
│
├── 📁 versions/                          ← Version Control
│   ├── VERSION.json                      ← Version info
│   └── CHANGELOG.md                      ← Release notes
│
└── 📁 .github/
    └── workflows/                        ← CI/CD configs (optional)
```

---

## 🚀 Quick Start (5 minutes)

### Prerequisites
- Node.js 14+
- MongoDB running locally
- npm installed

### Step 1: Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm run dev
```

### Step 2: Frontend Setup
```bash
cd ../frontend
npm install
npm start
```

### Step 3: Access Application
- Open http://localhost:3000 in your browser
- Backend API: http://localhost:5000

### Step 4: Test Endpoints
- Create an account at login page
- Browse and enroll in courses
- View your profile

---

## 📚 Documentation Index

### For Different Users

#### 👨‍💻 For Developers
1. Start with [docs/SETUP_GUIDE.md](docs/SETUP_GUIDE.md)
2. Review [docs/API_REFERENCE.md](docs/API_REFERENCE.md)
3. Read [docs/GIT_WORKFLOW.md](docs/GIT_WORKFLOW.md)
4. Check `backend/src/` for code structure

#### 🚀 For DevOps/Deployment
1. Start with [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md)
2. Review environment setup in [docs/SETUP_GUIDE.md](docs/SETUP_GUIDE.md)
3. Check MongoDB backup procedures

#### 📊 For Project Managers
1. Read [README.md](README.md) for overview
2. Check [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)
3. Review [versions/CHANGELOG.md](versions/CHANGELOG.md)

#### 📱 For Frontend Developers
1. Check `frontend/src/components/` for React components
2. Review CSS files for styling
3. Check `frontend/src/App.jsx` for routing

#### 🔧 For Backend Developers
1. Check `backend/src/models/` for database schemas
2. Review `backend/src/controllers/` for business logic
3. Check `backend/src/routes/` for API endpoints

---

## 🔑 Key Files

### Backend
| File | Purpose |
|------|---------|
| `backend/src/index.js` | Server entry point |
| `backend/src/models/Student.js` | Student schema |
| `backend/src/models/Course.js` | Course schema |
| `backend/src/controllers/studentController.js` | Student logic |
| `backend/src/routes/studentRoutes.js` | Student endpoints |
| `backend/package.json` | Dependencies & scripts |

### Frontend
| File | Purpose |
|------|---------|
| `frontend/src/App.jsx` | Main app component |
| `frontend/src/components/Login.jsx` | Login page |
| `frontend/src/components/Dashboard.jsx` | Dashboard |
| `frontend/src/components/Courses.jsx` | Courses page |
| `frontend/package.json` | Dependencies & scripts |

### Configuration
| File | Purpose |
|------|---------|
| `.gitignore` | Git ignore rules |
| `versions/VERSION.json` | Version metadata |
| `backend/.env.example` | Backend env template |

---

## 💡 Common Tasks

### View API Documentation
→ See [docs/API_REFERENCE.md](docs/API_REFERENCE.md)

### Setup Development Environment
→ See [docs/SETUP_GUIDE.md](docs/SETUP_GUIDE.md)

### Deploy to Production
→ See [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md)

### Version Control & Git
→ See [docs/GIT_WORKFLOW.md](docs/GIT_WORKFLOW.md)

### Update Version Number
→ Edit:
- `backend/package.json` (version field)
- `frontend/package.json` (version field)
- `versions/VERSION.json` (currentVersion & versions array)
- `versions/CHANGELOG.md` (add new section)

### Add New Feature
1. Create feature branch: `git checkout -b feature/name`
2. Make changes in `backend/src/` or `frontend/src/`
3. Commit: `git commit -m "[FEAT] Description"`
4. Push: `git push origin feature/name`
5. Create Pull Request

### Deploy Changes
→ See [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md)

---

## 📊 Project Statistics

### Codebase
- **Backend Files:** 8 (models, controllers, routes, middleware)
- **Frontend Components:** 4 (Login, Dashboard, Courses, App)
- **Documentation Files:** 7 (README, guides, references)
- **Configuration Files:** 6 (.gitignore, package.json, .env templates)

### Features
- **API Endpoints:** 11
- **Database Models:** 3 (Students, Courses, Enrollments)
- **React Components:** 4
- **Authentication:** JWT-based

### Database
- **Collections:** 3 (students, courses, enrollments)
- **Total Fields:** 40+
- **Relationships:** 2 (enrollment references)

---

## 🔍 File Search Guide

### Find Code by Purpose

#### Authentication
- Backend: `backend/src/middleware/auth.js`
- Backend: `backend/src/controllers/studentController.js` (login/register)

#### Database
- Schemas: `backend/src/models/`
- Connection: `backend/src/index.js`

#### UI Components
- Layouts: `frontend/src/components/`
- Styles: `frontend/src/components/*.css`

#### API Routes
- Student: `backend/src/routes/studentRoutes.js`
- Course: `backend/src/routes/courseRoutes.js`

#### Documentation
- Setup: `docs/SETUP_GUIDE.md`
- API: `docs/API_REFERENCE.md`
- Deploy: `docs/DEPLOYMENT_GUIDE.md`

---

## 🎯 Next Steps

### Immediate Actions
1. ✅ Review [README.md](README.md)
2. ✅ Follow [docs/SETUP_GUIDE.md](docs/SETUP_GUIDE.md)
3. ✅ Start backend and frontend
4. ✅ Test API endpoints

### Development
1. Create feature branches
2. Make code changes
3. Test locally
4. Follow Git workflow in [docs/GIT_WORKFLOW.md](docs/GIT_WORKFLOW.md)

### Production
1. Update version numbers
2. Update CHANGELOG
3. Create release tag
4. Follow [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md)

---

## 🆘 Need Help?

### Common Issues

**MongoDB not connecting?**
→ See [docs/SETUP_GUIDE.md](docs/SETUP_GUIDE.md) - MongoDB Setup section

**API endpoints not working?**
→ See [docs/API_REFERENCE.md](docs/API_REFERENCE.md) - Error Responses

**How to deploy?**
→ See [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md)

**How to manage versions?**
→ See [docs/GIT_WORKFLOW.md](docs/GIT_WORKFLOW.md) - Version Update Checklist

**Need to understand project structure?**
→ See [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)

---

## 📝 Document Version
- **Created:** November 28, 2025
- **Last Updated:** November 28, 2025
- **Status:** Complete
- **Version:** 1.0.0

---

**Need more help? Check the specific documentation files for detailed information!**
