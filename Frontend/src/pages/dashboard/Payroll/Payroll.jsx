import { useEffect, useState } from "react";
import { useAuth } from "../../../auth/AuthContext";
import { useCurrentUser } from "../../../hooks/useCurrentUser";
import { api } from "../../../services/api";
import Sidebar from "../Sidebar";
import "../Layout.css";
import "./Payroll.css";

function formatCurrency(value) {
  const num = Number(value);
  if (Number.isNaN(num) || value === null || value === undefined) return "Not set";
  return `₹${num.toLocaleString("en-IN", { minimumFractionDigits: 0 })}`;
}

function SalaryEditRow({ row, onSaved, onCancel }) {
  const [salary, setSalary] = useState(row.salary ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSave() {
    if (!salary) {
      setError("Enter a salary amount");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await api.payroll.updateSalary(row.id, {
        salary,
        salary_structure: row.salary_structure || {},
      });
      onSaved();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <tr>
      <td>{row.name} <span className="muted">({row.employee_id})</span></td>
      <td>
        <input
          type="number"
          className="salary-input"
          placeholder="e.g. 45000"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          autoFocus
        />
        {error && <div className="inline-error">{error}</div>}
      </td>
      <td className="actions-cell">
        <button className="action-approve" onClick={handleSave} disabled={saving}>
          {saving ? "Saving..." : "Save"}
        </button>
        <button className="action-reject" onClick={onCancel} disabled={saving}>
          Cancel
        </button>
      </td>
    </tr>
  );
}

function AdminPayrollView({ email }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);

  async function loadData() {
    setLoading(true);
    setError("");

    try {
      const [employees, payrollRecords] = await Promise.all([
        api.employee.getAll(),
        api.payroll.getAll(),
      ]);

      // Merge: every employee gets a row; attach their payroll record if one exists.
      const payrollByUserId = new Map(payrollRecords.map((p) => [p.user_id, p]));

      const merged = employees.map((emp) => {
        const payroll = payrollByUserId.get(emp.id);
        return {
          id: emp.id,
          name: emp.name,
          employee_id: emp.employee_id,
          salary: payroll?.salary ?? null,
          salary_structure: payroll?.salary_structure ?? null,
          hasPayroll: Boolean(payroll),
        };
      });

      setRows(merged);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  return (
    <>
      {loading && <p className="state-message">Loading payroll…</p>}

      {!loading && error && (
        <div className="state-message state-error">Couldn't load payroll: {error}</div>
      )}

      {!loading && !error && rows.length === 0 && (
        <div className="state-message">No employees found yet.</div>
      )}

      {!loading && !error && rows.length > 0 && (
        <div className="table-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Monthly Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) =>
                editingId === row.id ? (
                  <SalaryEditRow
                    key={row.id}
                    row={row}
                    onSaved={() => {
                      setEditingId(null);
                      loadData();
                    }}
                    onCancel={() => setEditingId(null)}
                  />
                ) : (
                  <tr key={row.id}>
                    <td>{row.name} <span className="muted">({row.employee_id})</span></td>
                    <td className={row.hasPayroll ? "salary-cell" : "salary-cell salary-unset"}>
                      {formatCurrency(row.salary)}
                    </td>
                    <td className="actions-cell">
                      <button className="action-edit" onClick={() => setEditingId(row.id)}>
                        {row.hasPayroll ? "Edit" : "Set Salary"}
                      </button>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

function EmployeePayrollView({ user }) {
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError("");

      try {
        const data = await api.payroll.getByUser(user.id);
        if (!cancelled) setRecord(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [user.id]);

  if (loading) return <p className="state-message">Loading payroll…</p>;
  if (error) return <div className="state-message state-error">Couldn't load payroll: {error}</div>;
  if (!record) return <div className="state-message">Your salary hasn't been set up yet. Contact HR/Admin.</div>;

  return (
    <div className="table-card">
      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Monthly Salary</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{record.name}</td>
            <td className="salary-cell">{formatCurrency(record.salary)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function PayrollPage() {
  const { session } = useAuth();
  const { user, loading: userLoading, error: userError } = useCurrentUser();
  const role = session?.user?.user_metadata?.role?.toLowerCase();

  return (
    <div className="dashboard">
      <Sidebar role={role} />

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <span className="eyebrow">{role === "admin" ? "Admin Portal" : "Employee Portal"}</span>
            <h1>{role === "admin" ? "Payroll" : "My Payroll"}</h1>
          </div>
          <div className="user-info">{session?.user?.email}</div>
        </header>

        <div className="flow-divider" />

        {userError && <div className="state-message state-error">{userError}</div>}

        {role === "admin" && <AdminPayrollView email={session?.user?.email} />}

        {role !== "admin" && (
          userLoading ? (
            <p className="state-message">Loading…</p>
          ) : user ? (
            <EmployeePayrollView user={user} />
          ) : (
            <div className="state-message">Couldn't find your employee record.</div>
          )
        )}
      </main>
    </div>
  );
}

export default PayrollPage;