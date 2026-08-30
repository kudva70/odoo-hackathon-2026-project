import { useEffect, useState } from "react";
import { useAuth } from "../../../auth/AuthContext";
import { useCurrentUser } from "../../../hooks/useCurrentUser";
import { api } from "../../../services/api";
import Sidebar from "../Sidebar";
import "../Layout.css";
import "./Leave.css";

const LEAVE_TYPES = ["CASUAL", "SICK", "ANNUAL", "MATERNITY", "PATERNITY", "UNPAID", "OTHER"];

const STATUS_STYLES = {
  PENDING: "status-pending",
  APPROVED: "status-approved",
  REJECTED: "status-rejected",
};

function ApplyLeaveForm({ userId, onApplied }) {
  const [type, setType] = useState("CASUAL");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [remarks, setRemarks] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await api.leave.apply(userId, { type, start_date: startDate, end_date: endDate, remarks });
      setStartDate("");
      setEndDate("");
      setRemarks("");
      onApplied();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="leave-form" onSubmit={handleSubmit}>
      <h3>Apply for leave</h3>

      <div className="leave-form-row">
        <div className="form-field">
          <label>Type</label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            {LEAVE_TYPES.map((t) => (
              <option key={t} value={t}>{t.charAt(0) + t.slice(1).toLowerCase()}</option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label>Start date</label>
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
        </div>

        <div className="form-field">
          <label>End date</label>
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} required />
        </div>
      </div>

      <div className="form-field">
        <label>Remarks (optional)</label>
        <textarea
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
          placeholder="Reason for leave..."
          rows={2}
        />
      </div>

      {error && <div className="leave-form-error">{error}</div>}

      <button type="submit" className="primary-button" disabled={submitting}>
        {submitting ? "Submitting..." : "Submit Request"}
      </button>
    </form>
  );
}

function LeavePage() {
  const { session } = useAuth();
  const { user, loading: userLoading, error: userError } = useCurrentUser();
  const role = session?.user?.user_metadata?.role?.toLowerCase();

  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [comments, setComments] = useState({});

  async function loadLeaves() {
    setLoading(true);
    setError("");

    try {
      const data = role === "admin"
        ? await api.leave.getAll()
        : await api.leave.getByUser(user.id);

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

    loadLeaves();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userLoading, user, role]);

  async function handleStatusChange(leaveId, status) {
    setActionError("");

    try {
      await api.leave.updateStatus(leaveId, {
        status,
        admin_comment: comments[leaveId] || null,
        approved_by: user?.id,
      });
      setComments((prev) => ({ ...prev, [leaveId]: "" }));
      loadLeaves();
    } catch (err) {
      setActionError(err.message);
    }
  }

  return (
    <div className="dashboard">
      <Sidebar role={role} />

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <span className="eyebrow">{role === "admin" ? "Admin Portal" : "Employee Portal"}</span>
            <h1>{role === "admin" ? "Leave Requests" : "My Leave"}</h1>
          </div>
          <div className="user-info">{session?.user?.email}</div>
        </header>

        <div className="flow-divider" />

        {userError && <div className="state-message state-error">{userError}</div>}

        {role !== "admin" && user && (
          <ApplyLeaveForm userId={user.id} onApplied={loadLeaves} />
        )}

        {actionError && <div className="state-message state-error">{actionError}</div>}

        {(loading || userLoading) && <p className="state-message">Loading leave records…</p>}

        {!loading && !userLoading && error && (
          <div className="state-message state-error">Couldn't load leave requests: {error}</div>
        )}

        {!loading && !userLoading && !error && records.length === 0 && (
          <div className="state-message">No leave requests yet.</div>
        )}

        {!loading && !userLoading && !error && records.length > 0 && (
          <div className="table-card">
            <table className="data-table">
              <thead>
                <tr>
                  {role === "admin" && <th>Employee</th>}
                  <th>Type</th>
                  <th>Start</th>
                  <th>End</th>
                  <th>Remarks</th>
                  <th>Status</th>
                  {role === "admin" && <th>Admin Comment / Actions</th>}
                </tr>
              </thead>
              <tbody>
                {records.map((r) => (
                  <tr key={r.id}>
                    {role === "admin" && <td>{r.name} <span className="muted">({r.employee_id})</span></td>}
                    <td>{r.type}</td>
                    <td>{r.start_date}</td>
                    <td>{r.end_date}</td>
                    <td className="remarks-cell">{r.remarks || "—"}</td>
                    <td>
                      <span className={`status-badge ${STATUS_STYLES[r.status] || ""}`}>{r.status}</span>
                    </td>
                    {role === "admin" && (
                      <td className="actions-cell">
                        {r.status === "PENDING" ? (
                          <div className="decision-panel">
                            <input
                              type="text"
                              className="comment-input"
                              placeholder="Optional comment..."
                              value={comments[r.id] || ""}
                              onChange={(e) =>
                                setComments((prev) => ({ ...prev, [r.id]: e.target.value }))
                              }
                            />
                            <div className="decision-buttons">
                              <button className="action-approve" onClick={() => handleStatusChange(r.id, "APPROVED")}>
                                Approve
                              </button>
                              <button className="action-reject" onClick={() => handleStatusChange(r.id, "REJECTED")}>
                                Reject
                              </button>
                            </div>
                          </div>
                        ) : (
                          <span className="muted">{r.admin_comment || "—"}</span>
                        )}
                      </td>
                    )}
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

export default LeavePage;