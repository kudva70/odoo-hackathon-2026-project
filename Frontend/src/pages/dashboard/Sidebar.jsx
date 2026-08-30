import { Link, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../../auth/supabase";
import "./Sidebar.css";

// "path" must match the routes defined in AppRoutes.jsx exactly,
// or the link will render but navigate nowhere useful.
const ADMIN_NAV = [
  { label: "Dashboard", icon: "◆", path: "/" },
  { label: "Employees", icon: "◈", path: "/employees" },
  { label: "Attendance", icon: "◷", path: "/attendance" },
  { label: "Leave", icon: "◫", path: "/leave" },
  { label: "Payroll", icon: "◉", path: "/payroll" },
  { label: "Analytics", icon: "◱", path: "/analytics" },
  { label: "Settings", icon: "◍", path: "/settings" },
];

const EMPLOYEE_NAV = [
  { label: "Dashboard", icon: "◆", path: "/" },
  { label: "Attendance", icon: "◷", path: "/attendance" },
  { label: "My Leave", icon: "◫", path: "/leave" },
  { label: "Payroll", icon: "◉", path: "/payroll" },
  { label: "My Profile", icon: "◍", path: "/profile" },
  { label: "Settings", icon: "⚙", path: "/settings" },
];

function Sidebar({ role }) {
  const items = role === "admin" ? ADMIN_NAV : EMPLOYEE_NAV;
  const location = useLocation();
  const navigate = useNavigate();

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate("/login");
  }

  return (
    <aside className="sidebar">
      <div className="logo">
        <span className="logo-mark">D</span>
        <span className="logo-text">Dayflow</span>
      </div>

      <nav>
        {items.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className={location.pathname === item.path ? "active" : ""}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      <button className="logout-button" onClick={handleLogout}>
        <span className="nav-icon">⎋</span>
        Logout
      </button>

      <div className="sidebar-footer">
        <div className="flow-line" />
        <p>Every workday, perfectly aligned.</p>
      </div>
    </aside>
  );
}

export default Sidebar;