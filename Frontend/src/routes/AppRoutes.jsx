import Dashboard from "../pages/dashboard/Dashboard.jsx";
import { Routes, Route } from "react-router-dom";
import Login from "../pages/auth/Login/Login.jsx";


function Employees() {
  return <h1>Employees</h1>;
}

function Attendance() {
  return <h1>Attendance</h1>;
}

function Payroll() {
  return <h1>Payroll</h1>;
}

function Leave() {
  return <h1>Leave Management</h1>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/login" element={<Login />} />
      <Route path="/employees" element={<Employees />} />
      <Route path="/attendance" element={<Attendance />} />
      <Route path="/payroll" element={<Payroll />} />
      <Route path="/leave" element={<Leave />} />
    </Routes>
  );
}

export default AppRoutes;