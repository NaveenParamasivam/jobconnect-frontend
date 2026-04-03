import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'sonner'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/layout/Navbar'
import ProtectedRoute from './components/layout/ProtectedRoute'

import LoginPage          from './pages/auth/LoginPage'
import RegisterPage       from './pages/auth/RegisterPage'
import JobListPage        from './pages/seeker/JobListPage'
import JobDetailPage      from './pages/seeker/JobDetailPage'
import MyApplicationsPage from './pages/seeker/MyApplicationsPage'
import EmployerDashboard  from './pages/employer/EmployerDashboard'
import JobFormPage        from './pages/employer/JobFormPage'
import ApplicationsPage   from './pages/employer/ApplicationsPage'

export default function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/"         element={<Navigate to="/jobs" replace />} />
            <Route path="/login"    element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/jobs"     element={<JobListPage />} />
            <Route path="/jobs/:jobId" element={<JobDetailPage />} />

            <Route path="/seeker/applications" element={
              <ProtectedRoute role="JOB_SEEKER"><MyApplicationsPage /></ProtectedRoute>
            } />

            <Route path="/employer/dashboard" element={
              <ProtectedRoute role="EMPLOYER"><EmployerDashboard /></ProtectedRoute>
            } />
            <Route path="/employer/jobs/new" element={
              <ProtectedRoute role="EMPLOYER"><JobFormPage /></ProtectedRoute>
            } />
            <Route path="/employer/jobs/:jobId/edit" element={
              <ProtectedRoute role="EMPLOYER"><JobFormPage /></ProtectedRoute>
            } />
            <Route path="/employer/jobs/:jobId/applications" element={
              <ProtectedRoute role="EMPLOYER"><ApplicationsPage /></ProtectedRoute>
            } />

            <Route path="*" element={<Navigate to="/jobs" replace />} />
          </Routes>
        </main>
      </div>
      <Toaster
        position="top-right"
        toastOptions={{
          style: { borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 8px 24px rgba(0,0,0,0.08)' },
          duration: 3500,
        }}
        richColors
      />
    </AuthProvider>
  )
}
