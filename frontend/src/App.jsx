import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import CourseDetail from './pages/CourseDetail';
import CourseForm from './pages/CourseForm';
import CourseVideoPlayer from './components/CourseVideoPlayer';
import Profile from './pages/Profile';
import Contact from './pages/Contact';
import './index.css';

const PrivateRoute = ({ children, allowedRoles = [] }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" />;
  }
  
  return children;
};

const Layout = () => {
  const location = useLocation();
  const isCourseDetail = /^\/courses\/[^/]+$/.test(location.pathname);
  const isAdminDashboard = location.pathname === '/admin-dashboard';

  return (
    <div className="min-h-screen bg-gray-50">
      {!isCourseDetail && !isAdminDashboard && <Navbar />}
      <main className={`${!isAdminDashboard ? 'container mx-auto px-4 py-8' : ''}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route 
            path="/courses/:id/learn"
            element={<CourseVideoPlayer />}
          />
          <Route 
            path="/courses/new" 
            element={
              <PrivateRoute allowedRoles={['admin']}>
                <CourseForm />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/courses/:id/edit" 
            element={
              <PrivateRoute allowedRoles={['admin']}>
                <CourseForm />
              </PrivateRoute>
            } 
          />
          <Route path="/login" element={<Login />} />
          <Route 
            path="/register" 
            element={
              <PrivateRoute allowedRoles={['admin']}>
                <Register />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/student-dashboard" 
            element={
              <PrivateRoute allowedRoles={['student']}>
                <StudentDashboard />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/admin-dashboard" 
            element={
              <PrivateRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/profile" 
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            } 
          />
        </Routes>
      </main>
      {!isCourseDetail && !isAdminDashboard && <Footer />}
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <Router future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
      }}>
        <Layout />
      </Router>
    </AuthProvider>
  );
};

export default App;
