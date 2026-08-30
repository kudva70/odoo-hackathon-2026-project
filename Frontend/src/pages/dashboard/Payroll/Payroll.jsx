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
  const existing = row.salary_structure || {};
  const [basic, setBasic] = useState(existing.basic ?? "");
  const [hra, setHra] = useState(existing.hra ?? "");
  const [allowances, setAllowances] = useState(existing.allowances ?? "");
  const [deductions, setDeductions] = useState(existing.deductions ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const total =
    (Number(basic) || 0) +
    (Number(hra) || 0) +
    (Number(allowances) || 0) -
    (Number(deductions) || 0);

  async function handleSave() {
    if (!basic) {
      setError("Basic salary is required");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await api.payroll.updateSalary(row.id, {
        salary: total,
        salary_structure: {
          basic: Number(basic) || 0,
          hra: Number(hra) || 0,
          allowances: Number(allowances) || 0,
          deductions: Number(deductions) || 0,
        },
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
      <td colSpan={3}>
        <div className="salary-edit-panel">
          <div className="edit-panel-header">
            <strong>{row.name}</strong>
            <span className="muted">({row.employee_id})</span>
          </div>

          <div className="salary-fields">
            <div className="form-field">
              <label>Basic</label>
              <input type="number" value={basic} onChange={(e) => setBasic(e.target.value)} placeholder="e.g. 30000" />
            </div>
            <div className="form-field">
              <label>HRA</label>
              <input type="number" value={hra} onChange={(e) => setHra(e.target.value)} placeholder="e.g. 10000" />
            </div>
            <div className="form-field">
              <label>Allowances</label>
              <input type="number" value={allowances} onChange={(e) => setAllowances(e.target.value)} placeholder="e.g. 5000" />
            </div>
            <div className="form-field">
              <label>Deductions</label>
              <input type="number" value={deductions} onChange={(e) => setDeductions(e.target.value)} placeholder="e.g. 2000" />
            </div>
          </div>

          <div className="salary-total">Total monthly salary: <strong>{formatCurrency(total)}</strong></div>

          {error && <div className="inline-error">{error}</div>}

          <div className="edit-panel-actions">
            <button className="action-approve" onClick={handleSave} disabled={saving}>
              {saving ? "Saving..." : "Save"}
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

  const structure = record.salary_structure;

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

      {structure && (
        <div className="salary-breakdown">
          <h4>Salary Breakdown</h4>
          <div className="breakdown-grid">
            <div><span>Basic</span><strong>{formatCurrency(structure.basic)}</strong></div>
            <div><span>HRA</span><strong>{formatCurrency(structure.hra)}</strong></div>
            <div><span>Allowances</span><strong>{formatCurrency(structure.allowances)}</strong></div>
            <div><span>Deductions</span><strong className="deduction">-{formatCurrency(structure.deductions)}</strong></div>
          </div>
        </div>
      )}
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