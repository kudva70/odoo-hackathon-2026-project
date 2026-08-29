import { useAuth } from "../../auth/AuthContext";
import { Link, useLocation } from "react-router-dom";
import "./Dashboard.css";

function Sidebar({ role }) {
  // "path" must match the routes defined in AppRoutes.jsx exactly,
  // or the link will render but navigate nowhere useful.
  const adminNav = [
    { label: "Dashboard", icon: "◆", path: "/" },
    { label: "Employees", icon: "◈", path: "/employees" },
    { label: "Attendance", icon: "◷", path: "/attendance" },
    { label: "Leave", icon: "◫", path: "/leave" },
    { label: "Payroll", icon: "◉", path: "/payroll" },
    { label: "Analytics", icon: "◱", path: "/analytics" },
    { label: "Settings", icon: "◍", path: "/settings" },
  ];

  const employeeNav = [
    { label: "Dashboard", icon: "◆", path: "/" },
    { label: "Attendance", icon: "◷", path: "/attendance" },
    { label: "My Leave", icon: "◫", path: "/leave" },
    { label: "Payroll", icon: "◉", path: "/payroll" },
    { label: "My Profile", icon: "◍", path: "/profile" },
    { label: "Settings", icon: "⚙", path: "/settings" },
  ];

  const items = role === "admin" ? adminNav : employeeNav;
  const location = useLocation();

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

      <div className="sidebar-footer">
        <div className="flow-line" />
        <p>Every workday, perfectly aligned.</p>
      </div>
    </aside>
  );
}

function StatCard({ label, value, sub, accent }) {
  return (
    <div className={`stat-card accent-${accent}`}>
      <span className="stat-label">{label}</span>
      <h2>{value}</h2>
      <p>{sub}</p>
    </div>
  );
}

function AdminDashboard({ email }) {
  return (
    <div className="dashboard">
      <Sidebar role="admin" />

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <span className="eyebrow">Admin Portal</span>
            <h1>Dashboard</h1>
          </div>
          <div className="user-info">{email}</div>
        </header>

        <div className="flow-divider" />

        <section className="welcome-card">
          <h2>Welcome back, Admin 👋</h2>
          <p>Manage your employees, attendance, payroll and HR activities from one place.</p>
        </section>

        <section className="stats-grid">
          <StatCard label="Total Employees" value="248" sub="Active employees" accent="violet" />
          <StatCard label="Present Today" value="218" sub="87.9% attendance" accent="cyan" />
          <StatCard label="Leave Requests" value="12" sub="Pending approval" accent="amber" />
          <StatCard label="Monthly Payroll" value="₹42.8L" sub="Current month" accent="emerald" />
        </section>

        <section className="dashboard-grid">
          <div className="dashboard-card">
            <h3>Attendance Overview</h3>
            <p>Today's employee attendance</p>
            <div className="progress-container">
              <div className="progress-bar" style={{ width: "87.9%" }}></div>
            </div>
            <strong>87.9%</strong>
          </div>

          <div className="dashboard-card">
            <h3>Leave Requests</h3>
            <p>12 requests waiting for approval</p>
            <button className="card-button">Review Requests</button>
          </div>
        </section>
      </main>
    </div>
  );
}

function EmployeeDashboard({ email }) {
  return (
    <div className="dashboard">
      <Sidebar role="employee" />

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <span className="eyebrow">Employee Portal</span>
            <h1>My Dashboard</h1>
          </div>
          <div className="user-info">{email}</div>
        </header>

        <div className="flow-divider" />

        <section className="welcome-card">
          <h2>Welcome back 👋</h2>
          <p>Here's an overview of your attendance, leave and payroll.</p>
          <button className="primary-button">Check In</button>
        </section>

        <section className="stats-grid">
          <StatCard label="Attendance" value="94%" sub="This month" accent="cyan" />
          <StatCard label="Leave Balance" value="12" sub="Days remaining" accent="amber" />
          <StatCard label="Work Hours" value="168h" sub="This month" accent="violet" />
          <StatCard label="Last Salary" value="₹45K" sub="July 2026" accent="emerald" />
        </section>

        <section className="dashboard-grid">
          <div className="dashboard-card">
            <h3>Today's Attendance</h3>
            <p>You haven't checked out yet.</p>
            <button className="card-button">View Attendance</button>
          </div>

          <div className="dashboard-card">
            <h3>Leave Balance</h3>
            <p>You have 12 leave days remaining.</p>
            <button className="card-button">Apply for Leave</button>
          </div>
        </section>
      </main>
    </div>
  );
}

function Dashboard() {
  const { session } = useAuth();

  // Roles are stored uppercase in Supabase user_metadata (see authService.js),
  // so normalize to lowercase here for a stable, case-safe comparison.
  const role = session?.user?.user_metadata?.role?.toLowerCase();
  const email = session?.user?.email;

  if (role === "admin") {
    return <AdminDashboard email={email} />;
  }

  return <EmployeeDashboard email={email} />;
}

export default Dashboard;