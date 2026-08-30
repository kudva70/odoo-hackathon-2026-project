import { useEffect, useState } from "react";
import { useAuth } from "../../auth/AuthContext";
import { api } from "../../services/api";
import Sidebar from "./Sidebar";
import "./Layout.css";
import "./Analytics.css";

const ATTENDANCE_COLORS = {
  PRESENT: "var(--emerald)",
  ABSENT: "var(--rose)",
  HALF_DAY: "var(--amber)",
  LATE: "#E11D48",
  ON_LEAVE: "var(--violet)",
};

const LEAVE_COLORS = {
  PENDING: "var(--amber)",
  APPROVED: "var(--emerald)",
  REJECTED: "var(--rose)",
};

function BarBreakdown({ data, colors, total }) {
  return (
    <div className="bar-breakdown">
      {data.map((d) => {
        const pct = total > 0 ? ((d.count / total) * 100).toFixed(1) : 0;
        return (
          <div key={d.status} className="bar-row">
            <div className="bar-label">
              <span>{d.status.replace("_", " ")}</span>
              <span>{d.count} ({pct}%)</span>
            </div>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{ width: `${pct}%`, background: colors[d.status] || "var(--slate-500)" }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function AnalyticsPage() {
  const { session } = useAuth();
  const role = session?.user?.user_metadata?.role?.toLowerCase();

  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (role !== "admin") return;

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
  }, [role]);

  if (role !== "admin") {
    return (
      <div className="dashboard">
        <Sidebar role={role} />
        <main className="dashboard-main">
          <div className="state-message state-error">
            This page is only available to Admin/HR accounts.
          </div>
        </main>
      </div>
    );
  }

  const attendanceTotal = overview?.attendance_summary?.reduce((sum, s) => sum + s.count, 0) || 0;
  const leaveTotal = overview?.leave_summary?.reduce((sum, s) => sum + s.count, 0) || 0;

  return (
    <div className="dashboard">
      <Sidebar role="admin" />

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <span className="eyebrow">Admin Portal</span>
            <h1>Analytics</h1>
          </div>
          <div className="user-info">{session?.user?.email}</div>
        </header>

        <div className="flow-divider" />

        {loading && <p className="state-message">Loading analytics…</p>}
        {!loading && error && <div className="state-message state-error">Couldn't load analytics: {error}</div>}

        {!loading && !error && overview && (
          <div className="analytics-grid">
            <div className="analytics-card">
              <h3>Attendance Breakdown</h3>
              {attendanceTotal === 0 ? (
                <p className="empty-note">No attendance data yet.</p>
              ) : (
                <BarBreakdown data={overview.attendance_summary} colors={ATTENDANCE_COLORS} total={attendanceTotal} />
              )}
            </div>

            <div className="analytics-card">
              <h3>Leave Breakdown</h3>
              {leaveTotal === 0 ? (
                <p className="empty-note">No leave requests yet.</p>
              ) : (
                <BarBreakdown data={overview.leave_summary} colors={LEAVE_COLORS} total={leaveTotal} />
              )}
            </div>

            <div className="analytics-card">
              <h3>Payroll Summary</h3>
              <div className="payroll-summary-grid">
                <div>
                  <span>Employees on Payroll</span>
                  <strong>{overview.payroll_summary.total_employees}</strong>
                </div>
                <div>
                  <span>Total Monthly Payroll</span>
                  <strong>₹{Number(overview.payroll_summary.total_monthly_payroll).toLocaleString("en-IN")}</strong>
                </div>
                <div>
                  <span>Average Salary</span>
                  <strong>₹{Number(overview.payroll_summary.average_salary).toLocaleString("en-IN", { maximumFractionDigits: 0 })}</strong>
                </div>
              </div>
            </div>

            <div className="analytics-card">
              <h3>Workforce</h3>
              <div className="workforce-stat">
                <span className="workforce-number">{overview.total_employees}</span>
                <span className="workforce-label">Total Employees</span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default AnalyticsPage;