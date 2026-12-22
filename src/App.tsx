import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import { ROUTES } from './constants';
import ProtectedRoute from './components/shared/ProtectedRoute';
import RoleRoute from './components/shared/RoleRoute';
import Layout from './components/layout/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Tasks from './pages/Tasks';
import TaskDetail from './pages/TaskDetail';
import Tickets from './pages/Tickets';
import Users from './pages/Users';
import Analytics from './pages/Analytics';
import Profile from './pages/Profile';
import LoadingSpinner from './components/shared/LoadingSpinner';

function App() {
  const { isAuthenticated, user, fetchUser } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      fetchUser().catch(() => {
        // Handle error silently
      });
    }
  }, [isAuthenticated, fetchUser]);

  // After a page refresh there is a token but no user yet. Wait for the user, so
  // role-protected pages do not redirect before the role is known.
  if (isAuthenticated && !user) {
    return <LoadingSpinner />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route path={ROUTES.REGISTER} element={<Register />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to={ROUTES.DASHBOARD} replace />} />
          <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
          <Route path={ROUTES.PROJECTS} element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path={ROUTES.TASKS} element={<Tasks />} />
          <Route path="/tasks/:id" element={<TaskDetail />} />
          <Route path={ROUTES.TICKETS} element={<Tickets />} />
          <Route path="/tickets/:id" element={<TaskDetail />} />
          <Route
            path={ROUTES.USERS}
            element={
              <RoleRoute allowedRoles={['admin']}>
                <Users />
              </RoleRoute>
            }
          />
          <Route
            path={ROUTES.ANALYTICS}
            element={
              <RoleRoute allowedRoles={['admin', 'moderator']}>
                <Analytics />
              </RoleRoute>
            }
          />
          <Route path={ROUTES.PROFILE} element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

