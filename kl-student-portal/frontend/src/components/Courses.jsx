import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Courses.css';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [studentCourses, setStudentCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCourses();
    fetchStudentCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/courses');
      setCourses(response.data);
    } catch (err) {
      setError('Failed to fetch courses');
    } finally {
      setLoading(false);
    }
  };

  const fetchStudentCourses = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/courses/student/courses', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStudentCourses(response.data.map(e => e.course._id));
    } catch (err) {
      console.error('Failed to fetch student courses');
    }
  };

  const handleEnroll = async (courseId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/courses/enroll', 
        { courseId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Enrolled successfully!');
      fetchStudentCourses();
    } catch (err) {
      alert(err.response?.data?.message || 'Enrollment failed');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="courses-container">
      <h2>Available Courses</h2>
      {error && <div className="error">{error}</div>}
      
      <div className="courses-grid">
        {courses.map(course => (
          <div key={course._id} className="course-card">
            <h3>{course.courseName}</h3>
            <p><strong>Code:</strong> {course.courseCode}</p>
            <p><strong>Credits:</strong> {course.credits}</p>
            <p><strong>Instructor:</strong> {course.instructor}</p>
            <p><strong>Semester:</strong> {course.semester}</p>
            <p><strong>Capacity:</strong> {course.enrolled}/{course.capacity}</p>
            <button 
              onClick={() => handleEnroll(course._id)}
              disabled={studentCourses.includes(course._id) || course.enrolled >= course.capacity}
            >
              {studentCourses.includes(course._id) ? 'Enrolled' : 'Enroll'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
