import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminPanel from './pages/AdminPanel';
import MentorDashboard from './pages/MentorDashboard';
import StudentDashboard from './pages/StudentDashboard';
import CourseManagement from './pages/CourseManagement';
import CourseViewer from './pages/CourseViewer';
import { useAuth } from './contexts/AuthContext';

const DashboardRedirect = () => {
  const { user } = useAuth();
  if (user?.role === 'ADMIN') return <AdminPanel />;
  if (user?.role === 'MENTOR') return <MentorDashboard />;
  return <StudentDashboard />;
};

const Profile = () => <div>Profile</div>;

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route element={<Layout><ProtectedRoute /></Layout>}>
            <Route path="/" element={<DashboardRedirect />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/learning/:courseId" element={<CourseViewer />} />

            {/* Mentor & Admin */}
            <Route element={<ProtectedRoute allowedRoles={['MENTOR', 'ADMIN']} />}>
              <Route path="/courses/manage" element={<MentorDashboard />} />
              <Route path="/courses/:courseId" element={<CourseManagement />} />
            </Route>

            {/* Admin Only */}
            <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
              <Route path="/admin" element={<AdminPanel />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App;
