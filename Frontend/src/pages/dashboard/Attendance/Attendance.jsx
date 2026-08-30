import { useEffect, useState } from "react";
import { useAuth } from "../../../auth/AuthContext";
import { useCurrentUser } from "../../../hooks/useCurrentUser";
import { api } from "../../../services/api";
import Sidebar from "../Sidebar";
import "../Layout.css";
import "./Attendance.css";

const STATUS_STYLES = {
  PRESENT: "status-present",
  ABSENT: "status-absent",
  HALF_DAY: "status-halfday",
  LATE: "status-late",
  ON_LEAVE: "status-leave",
};

function formatStatus(status) {
  return status
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// Groups a flat list of records (each with a "date" string) into ISO week
// buckets, keyed by the Monday of that week, for the weekly view.
function groupByWeek(records) {
  const weeks = new Map();

  records.forEach((r) => {
    const d = new Date(r.date + "T00:00:00");
    const day = d.getDay();
    const diffToMonday = day === 0 ? -6 : 1 - day;
    const monday = new Date(d);
    monday.setDate(d.getDate() + diffToMonday);
    const key = monday.toISOString().slice(0, 10);

    if (!weeks.has(key)) weeks.set(key, []);
    weeks.get(key).push(r);
  });

  return [...weeks.entries()].sort((a, b) => (a[0] < b[0] ? 1 : -1));
}

function CheckInOutCard({ userId, onChange }) {
  const [today, setToday] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadToday() {
    setLoading(true);
    try {
      const data = await api.attendance.getToday(userId);
      setToday(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadToday();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  async function handleCheckIn() {
    setActionLoading(true);
    setError("");
    try {
      await api.attendance.checkIn(userId);
      await loadToday();
      onChange?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setActionLoading(false);
    }
  }

  async function handleCheckOut() {
    setActionLoading(true);
    setError("");
    try {
      await api.attendance.checkOut(userId);
      await loadToday();
      onChange?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setActionLoading(false);
    }
  }

  if (loading) return null;

  return (
    <div className="checkin-card">
      <div className="checkin-info">
        <span className="checkin-label">Today</span>
        <div className="checkin-times">
          <span>In: <strong>{today?.check_in || "—"}</strong></span>
          <span>Out: <strong>{today?.check_out || "—"}</strong></span>
        </div>
      </div>

      <div className="checkin-actions">
        {!today && (
          <button className="primary-button" onClick={handleCheckIn} disabled={actionLoading}>
            {actionLoading ? "Checking in..." : "Check In"}
          </button>
        )}

        {today && !today.check_out && (
          <button className="primary-button checkout-button" onClick={handleCheckOut} disabled={actionLoading}>
            {actionLoading ? "Checking out..." : "Check Out"}
          </button>
        )}

        {today && today.check_out && (
          <span className="checkin-done">✓ Day complete</span>
        )}
      </div>

      {error && <div className="inline-error">{error}</div>}
    </div>
  );
}

function AttendanceTable({ records }) {
  return (
    <div className="table-card">
      <table className="data-table">
        <thead>
          <tr>
            <th>User ID</th>
            <th>Date</th>
            <th>Check-in</th>
            <th>Check-out</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r) => (
            <tr key={r.id}>
              <td>{r.user_id}</td>
              <td>{r.date}</td>
              <td>{r.check_in ?? "—"}</td>
              <td>{r.check_out ?? "—"}</td>
              <td>
                <span className={`status-badge ${STATUS_STYLES[r.status] || ""}`}>
                  {formatStatus(r.status)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AttendancePage() {
  const { session } = useAuth();
  const { user, loading: userLoading } = useCurrentUser();
  const role = session?.user?.user_metadata?.role?.toLowerCase();

  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [view, setView] = useState("daily");

  async function loadAttendance() {
    setLoading(true);
    setError("");

    try {
      const data = role === "admin"
        ? await api.attendance.getAll()
        : user ? await api.attendance.getByUser(user.id) : [];

      setRecords(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (userLoading) return;
    if (role !== "admin" && !user) return;

    loadAttendance();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userLoading, user, role]);

  const weeks = view === "weekly" ? groupByWeek(records) : null;

  return (
    <div className="dashboard">
      <Sidebar role={role} />

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <span className="eyebrow">
              {role === "admin" ? "Admin Portal" : "Employee Portal"}
            </span>
            <h1>Attendance</h1>
          </div>
          <div className="user-info">{session?.user?.email}</div>
        </header>

        <div className="flow-divider" />

        {role !== "admin" && user && (
          <CheckInOutCard userId={user.id} onChange={loadAttendance} />
        )}

        <div className="view-toggle">
          <button
            className={view === "daily" ? "toggle-btn active" : "toggle-btn"}
            onClick={() => setView("daily")}
          >
            Daily
          </button>
          <button
            className={view === "weekly" ? "toggle-btn active" : "toggle-btn"}
            onClick={() => setView("weekly")}
          >
            Weekly
          </button>
        </div>

        {(loading || userLoading) && <p className="state-message">Loading attendance records…</p>}

        {!loading && !userLoading && error && (
          <div className="state-message state-error">
            Couldn't load attendance: {error}
          </div>
        )}

        {!loading && !userLoading && !error && records.length === 0 && (
          <div className="state-message">
            No attendance records yet. Check-ins will show up here once logged.
          </div>
        )}

        {!loading && !userLoading && !error && records.length > 0 && view === "daily" && (
          <AttendanceTable records={records} />
        )}

        {!loading && !userLoading && !error && records.length > 0 && view === "weekly" && (
          <div className="week-groups">
            {weeks.map(([weekStart, weekRecords]) => (
              <div key={weekStart} className="week-group">
                <h3 className="week-heading">Week of {weekStart}</h3>
                <AttendanceTable records={weekRecords} />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default AttendancePage;