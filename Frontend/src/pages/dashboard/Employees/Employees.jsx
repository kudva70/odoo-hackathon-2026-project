import { useEffect, useState } from "react";
import { useAuth } from "../../../auth/AuthContext";
import { api } from "../../../services/api";
import Sidebar from "../Sidebar";
import "../Layout.css";
import "./Employees.css";

function EditEmployeeRow({ employee, onSaved, onCancel }) {
  const [phone, setPhone] = useState(employee.phone || "");
  const [address, setAddress] = useState(employee.address || "");
  const [jobDetails, setJobDetails] = useState(employee.job_details || "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSave() {
    setSaving(true);
    setError("");

    try {
      await api.employee.updateProfile(employee.id, {
        phone,
        address,
        job_details: jobDetails,
        profile_picture: employee.profile_picture || null,
      });
      onSaved();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <tr className="edit-row">
      <td colSpan={5}>
        <div className="edit-panel">
          <div className="edit-panel-header">
            <strong>{employee.name}</strong>
            <span className="muted">({employee.employee_id})</span>
          </div>

          <div className="edit-fields">
            <div className="form-field">
              <label>Phone</label>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone number" />
            </div>

            <div className="form-field">
              <label>Address</label>
              <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Address" />
            </div>

            <div className="form-field form-field-wide">
              <label>Job Details</label>
              <textarea
                value={jobDetails}
                onChange={(e) => setJobDetails(e.target.value)}
                placeholder="Role, department, etc."
                rows={2}
              />
            </div>
          </div>

          {error && <div className="inline-error">{error}</div>}

          <div className="edit-panel-actions">
            <button className="action-approve" onClick={handleSave} disabled={saving}>
              {saving ? "Saving..." : "Save changes"}
            </button>
            <button className="action-reject" onClick={onCancel} disabled={saving}>
              Cancel
            </button>
          </div>
        </div>
      </td>
    </tr>
  );
}

function EmployeesPage() {
  const { session } = useAuth();
  const role = session?.user?.user_metadata?.role?.toLowerCase();

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);

  async function loadEmployees() {
    setLoading(true);
    setError("");

    try {
      const data = await api.employee.getAll();
      setEmployees(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (role === "admin") loadEmployees();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

  return (
    <div className="dashboard">
      <Sidebar role="admin" />

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <span className="eyebrow">Admin Portal</span>
            <h1>Employees</h1>
          </div>
          <div className="user-info">{session?.user?.email}</div>
        </header>

        <div className="flow-divider" />

        {loading && <p className="state-message">Loading employees…</p>}

        {!loading && error && (
          <div className="state-message state-error">Couldn't load employees: {error}</div>
        )}

        {!loading && !error && employees.length === 0 && (
          <div className="state-message">No employees found yet.</div>
        )}

        {!loading && !error && employees.length > 0 && (
          <div className="table-card">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Employee ID</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) =>
                  editingId === emp.id ? (
                    <EditEmployeeRow
                      key={emp.id}
                      employee={emp}
                      onSaved={() => {
                        setEditingId(null);
                        loadEmployees();
                      }}
                      onCancel={() => setEditingId(null)}
                    />
                  ) : (
                    <tr key={emp.id}>
                      <td>{emp.name}</td>
                      <td>{emp.employee_id}</td>
                      <td>{emp.email}</td>
                      <td>
                        <span className={`role-badge ${emp.role === "ADMIN" ? "role-admin" : "role-employee"}`}>
                          {emp.role}
                        </span>
                      </td>
                      <td>
                        <button className="action-edit" onClick={() => setEditingId(emp.id)}>
                          Edit Profile
                        </button>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default EmployeesPage;