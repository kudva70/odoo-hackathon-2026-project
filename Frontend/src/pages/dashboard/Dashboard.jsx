import { useEffect, useState } from "react";
import { useAuth } from "../../auth/AuthContext";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import { api } from "../../services/api";
import Sidebar from "./Sidebar";
import NotificationBell from "../../components/NotificationBell";
import "./Layout.css";
import "./Dashboard.css";

function StatCard({ label, value, sub, accent }) {
  return (
    <div className={`stat-card accent-${accent}`}>
      <span className="stat-label">{label}</span>
      <h2>{value}</h2>
      <p>{sub}</p>
    </div>
  );
}

function countByStatus(summary, status) {
  const entry = summary?.find((s) => s.status === status);
  return entry ? entry.count : 0;
}

function AdminDashboard({ email }) {
  const { user } = useCurrentUser();
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError("");

      try {
        const data = await api.analytics.getOverview();
        if (!cancelled) setOverview(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  const presentToday = countByStatus(overview?.attendance_summary, "PRESENT");
  const totalAttendanceRows = overview?.attendance_summary?.reduce((sum, s) => sum + s.count, 0) || 0;
  const attendanceRate = totalAttendanceRows > 0
    ? ((presentToday / totalAttendanceRows) * 100).toFixed(1)
    : "0.0";
  const pendingLeave = countByStatus(overview?.leave_summary, "PENDING");

  return (
    <div className="dashboard">
      <Sidebar role="admin" />

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <span className="eyebrow">Admin Portal</span>
            <h1>Dashboard</h1>
          </div>
          <div className="header-actions">
            <NotificationBell userId={user?.id} />
            <div className="user-info">{email}</div>
          </div>
        </header>

        <div className="flow-divider" />

        <section className="welcome-card">
          <h2>Welcome back, Admin 👋</h2>
          <p>Manage your employees, attendance, payroll and HR activities from one place.</p>
        </section>

        {loading && <p className="state-message">Loading dashboard…</p>}
        {!loading && error && <div className="state-message state-error">Couldn't load stats: {error}</div>}

        {!loading && !error && overview && (
          <>
            <section className="stats-grid">
              <StatCard
                label="Total Employees"
                value={overview.total_employees}
                sub="Active employees"
                accent="violet"
              />
              <StatCard
                label="Attendance Records"
                value={`${attendanceRate}%`}
                sub={`${presentToday} present entries logged`}
                accent="cyan"
              />
              <StatCard
                label="Leave Requests"
                value={pendingLeave}
                sub="Pending approval"
                accent="amber"
              />
              <StatCard
                label="Monthly Payroll"
                value={`₹${Number(overview.payroll_summary.total_monthly_payroll).toLocaleString("en-IN")}`}
                sub={`${overview.payroll_summary.total_employees} on payroll`}
                accent="emerald"
              />
            </section>

            <section className="dashboard-grid">
              <div className="dashboard-card">
                <h3>Attendance Overview</h3>
                <p>Present entries across all logged attendance</p>
                <div className="progress-container">
                  <div className="progress-bar" style={{ width: `${attendanceRate}%` }}></div>
                </div>
                <strong>{attendanceRate}%</strong>
              </div>

              <div className="dashboard-card">
                <h3>Leave Requests</h3>
                <p>{pendingLeave} requests waiting for approval</p>
                <a href="/leave"><button className="card-button">Review Requests</button></a>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

function EmployeeDashboard({ email }) {
  const { user, loading: userLoading } = useCurrentUser();
  const [attendance, setAttendance] = useState([]);
  const [leave, setLeave] = useState([]);
  const [payroll, setPayroll] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userLoading || !user) return;

    let cancelled = false;

    async function load() {
      setLoading(true);

      try {
        const [attendanceData, leaveData, payrollData] = await Promise.all([
          api.attendance.getByUser(user.id),
          api.leave.getByUser(user.id),
          api.payroll.getByUser(user.id).catch(() => null),
        ]);

        if (!cancelled) {
          setAttendance(attendanceData);
          setLeave(leaveData);
          setPayroll(payrollData);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, [userLoading, user]);

  const presentCount = attendance.filter((a) => a.status === "PRESENT").length;
  const attendanceRate = attendance.length > 0
    ? ((presentCount / attendance.length) * 100).toFixed(0)
    : "—";
  const pendingLeaveCount = leave.filter((l) => l.status === "PENDING").length;

  return (
    <div className="dashboard">
      <Sidebar role="employee" />

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <span className="eyebrow">Employee Portal</span>
            <h1>My Dashboard</h1>
          </div>
          <div className="header-actions">
            <NotificationBell userId={user?.id} />
            <div className="user-info">{email}</div>
          </div>
        </header>

        <div className="flow-divider" />

        <section className="welcome-card">
          <h2>Welcome back 👋</h2>
          <p>Here's an overview of your attendance, leave and payroll.</p>
        </section>

        {(loading || userLoading) && <p className="state-message">Loading your dashboard…</p>}

        {!loading && !userLoading && (
          <>
            <section className="stats-grid">
              <StatCard
                label="Attendance"
                value={attendanceRate === "—" ? "—" : `${attendanceRate}%`}
                sub={`${attendance.length} days logged`}
                accent="cyan"
              />
              <StatCard
                label="Leave Requests"
                value={pendingLeaveCount}
                sub="Pending approval"
                accent="amber"
              />
              <StatCard
                label="Total Leave Applied"
                value={leave.length}
                sub="All time"
                accent="violet"
              />
              <StatCard
                label="Salary"
                value={payroll ? `₹${Number(payroll.salary).toLocaleString("en-IN")}` : "Not set"}
                sub="Monthly"
                accent="emerald"
              />
            </section>

            <section className="dashboard-grid">
              <div className="dashboard-card">
                <h3>Recent Attendance</h3>
                <p>
                  {attendance.length > 0
                    ? `Most recent: ${attendance[0].date} — ${attendance[0].status}`
                    : "No attendance recorded yet."}
                </p>
                <a href="/attendance"><button className="card-button">View Attendance</button></a>
              </div>

              <div className="dashboard-card">
                <h3>Leave Status</h3>
                <p>
                  {leave.length > 0
                    ? `You have ${pendingLeaveCount} request(s) pending review.`
                    : "You haven't applied for leave yet."}
                </p>
                <a href="/leave"><button className="card-button">Apply for Leave</button></a>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

function Dashboard() {
  const { session } = useAuth();

  const role = session?.user?.user_metadata?.role?.toLowerCase();
  const email = session?.user?.email;

  if (role === "admin") {
    return <AdminDashboard email={email} />;
  }

  return <EmployeeDashboard email={email} />;
}

export default Dashboard;