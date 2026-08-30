import { Routes, Route } from "react-router-dom";
import Dashboard from "../pages/dashboard/Dashboard.jsx";
import Login from "../pages/auth/Login/Login";
import Signup from "../pages/auth/Signup/Signup";
import AttendancePage from "../pages/dashboard/Attendance/Attendance.jsx";
import LeavePage from "../pages/dashboard/Leave/Leave.jsx";
import PayrollPage from "../pages/dashboard/Payroll/Payroll.jsx";
import EmployeesPage from "../pages/dashboard/Employees/Employees.jsx";
import ProfilePage from "../pages/dashboard/Profile/Profile.jsx";
import SettingsPage from "../pages/dashboard/Settings.jsx";
import AnalyticsPage from "../pages/dashboard/Analytics.jsx";
import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/employees" element={<ProtectedRoute><EmployeesPage /></ProtectedRoute>} />
      <Route path="/attendance" element={<ProtectedRoute><AttendancePage /></ProtectedRoute>} />
      <Route path="/payroll" element={<ProtectedRoute><PayrollPage /></ProtectedRoute>} />
      <Route path="/leave" element={<ProtectedRoute><LeavePage /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
      <Route path="/analytics" element={<ProtectedRoute><AnalyticsPage /></ProtectedRoute>} />
    </Routes>
  );
}

export default AppRoutes;