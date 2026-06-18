import { Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import MainLayout from './layouts/MainLayout'
import AuthLayout from './layouts/AuthLayout'

import Login from './pages/auth/Login'
import Signup from './pages/auth/Signup'
import ForgotPassword from './pages/auth/ForgotPassword'

import Dashboard from './pages/Dashboard'
import Home from './pages/Home'
import MailFolder from './pages/MailFolder'
import MailView from './pages/MailView'
import Calendar from './pages/Calendar'
import Contacts from './pages/Contacts'
import Tasks from './pages/Tasks'
import Reports from './pages/Reports'
import Admin from './pages/Admin'
import Settings from './pages/Settings'
import Profile from './pages/Profile'
import Notifications from './pages/Notifications'
import NotFound from './pages/NotFound'

function Protected({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}
function Public({ children }) {
  const { user } = useAuth()
  return user ? <Navigate to="/home" replace /> : children
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Routes>
          <Route element={<Public><AuthLayout /></Public>}>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
          </Route>

          <Route element={<Protected><MainLayout /></Protected>}>
            <Route index element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/inbox" element={<MailFolder folder="inbox" />} />
            <Route path="/starred" element={<MailFolder folder="starred" />} />
            <Route path="/important" element={<MailFolder folder="important" />} />
            <Route path="/sent" element={<MailFolder folder="sent" />} />
            <Route path="/drafts" element={<MailFolder folder="drafts" />} />
            <Route path="/scheduled" element={<MailFolder folder="scheduled" />} />
            <Route path="/snoozed" element={<MailFolder folder="snoozed" />} />
            <Route path="/documents" element={<MailFolder folder="documents" />} />
            <Route path="/attachments" element={<MailFolder folder="attachments" />} />
            <Route path="/spam" element={<MailFolder folder="spam" />} />
            <Route path="/trash" element={<MailFolder folder="trash" />} />
            <Route path="/folder/:name" element={<MailFolder folder="custom" />} />
            <Route path="/mail/:id" element={<MailView />} />

            <Route path="/calendar" element={<Calendar />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/meetings" element={<Calendar meetings />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/notifications" element={<Notifications />} />

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </AuthProvider>
    </ThemeProvider>
  )
}
