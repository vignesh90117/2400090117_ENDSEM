import React from 'react';
import './Dashboard.css';

const Dashboard = ({ student, onLogout }) => {
  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="nav-brand">
          <h1>KL Student Portal</h1>
        </div>
        <div className="nav-menu">
          <a href="#profile">Profile</a>
          <a href="#courses">Courses</a>
          <a href="#grades">Grades</a>
          <a href="#attendance">Attendance</a>
          <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="welcome-section">
          <h2>Welcome, {student?.firstName} {student?.lastName}!</h2>
          <p>Roll Number: {student?.rollNumber}</p>
        </div>

        <div className="info-grid">
          <div className="info-card">
            <h3>Department</h3>
            <p>{student?.department}</p>
          </div>
          <div className="info-card">
            <h3>Semester</h3>
            <p>{student?.semester}</p>
          </div>
          <div className="info-card">
            <h3>GPA</h3>
            <p>{student?.gpa?.toFixed(2)}</p>
          </div>
          <div className="info-card">
            <h3>Email</h3>
            <p>{student?.email}</p>
          </div>
        </div>

        <div className="quick-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#courses">View Enrolled Courses</a></li>
            <li><a href="#schedule">View Time Table</a></li>
            <li><a href="#grades">View Grades</a></li>
            <li><a href="#fees">Fee Status</a></li>
            <li><a href="#downloads">Downloads</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
