import React, { useState } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Courses from './components/Courses';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
  const [student, setStudent] = useState(null);
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleLoginSuccess = (studentData) => {
    setStudent(studentData);
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setStudent(null);
    setCurrentPage('dashboard');
  };

  if (!isLoggedIn) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="app">
      {currentPage === 'dashboard' && (
        <Dashboard student={student} onLogout={handleLogout} />
      )}
      {currentPage === 'courses' && (
        <>
          <nav className="navbar">
            <div className="nav-brand">
              <h1>KL Student Portal</h1>
            </div>
            <div className="nav-menu">
              <button onClick={() => setCurrentPage('dashboard')}>Dashboard</button>
              <button onClick={handleLogout} className="logout-btn">Logout</button>
            </div>
          </nav>
          <Courses />
        </>
      )}
    </div>
  );
}

export default App;
