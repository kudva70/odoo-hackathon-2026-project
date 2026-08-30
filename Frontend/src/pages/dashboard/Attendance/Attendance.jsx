import { useEffect, useState } from "react";
import { useAuth } from "../../../auth/AuthContext";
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

function AttendancePage() {
  const { session } = useAuth();
  const role = session?.user?.user_metadata?.role?.toLowerCase();

  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadAttendance() {
      setLoading(true);
      setError("");

      try {
        const data = await api.attendance.getAll();
        if (!cancelled) setRecords(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadAttendance();
    return () => {
      cancelled = true;
    };
  }, []);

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

        {loading && <p className="state-message">Loading attendance records…</p>}

        {!loading && error && (
          <div className="state-message state-error">
            Couldn't load attendance: {error}
          </div>
        )}

        {!loading && !error && records.length === 0 && (
          <div className="state-message">
            No attendance records yet. Check-ins will show up here once logged.
          </div>
        )}

        {!loading && !error && records.length > 0 && (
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
        )}
      </main>
    </div>
  );
}

export default AttendancePage;  