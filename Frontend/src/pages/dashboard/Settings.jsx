import { useState } from "react";
import { useAuth } from "../../auth/AuthContext";
import { supabase } from "../../auth/supabase";
import Sidebar from "./Sidebar";
import "./Layout.css";
import "./Settings.css";

function SettingsPage() {
  const { session } = useAuth();
  const role = session?.user?.user_metadata?.role?.toLowerCase();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleChangePassword(e) {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords don't match.");
      return;
    }

    setSaving(true);

    try {
      const { error: updateError } = await supabase.auth.updateUser({ password: newPassword });
      if (updateError) throw updateError;

      setSuccess(true);
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="dashboard">
      <Sidebar role={role} />

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <span className="eyebrow">{role === "admin" ? "Admin Portal" : "Employee Portal"}</span>
            <h1>Settings</h1>
          </div>
          <div className="user-info">{session?.user?.email}</div>
        </header>

        <div className="flow-divider" />

        <div className="settings-card">
          <h3>Account</h3>
          <div className="settings-row">
            <span>Email</span>
            <strong>{session?.user?.email}</strong>
          </div>
          <div className="settings-row">
            <span>Role</span>
            <strong>{session?.user?.user_metadata?.role}</strong>
          </div>
        </div>

        <form className="settings-card" onSubmit={handleChangePassword}>
          <h3>Change Password</h3>

          <div className="form-field">
            <label>New password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              minLength={6}
              required
            />
          </div>

          <div className="form-field">
            <label>Confirm new password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter new password"
              minLength={6}
              required
            />
          </div>

          {error && <div className="inline-error">{error}</div>}
          {success && <div className="inline-success">Password updated successfully.</div>}

          <button type="submit" className="primary-button" disabled={saving}>
            {saving ? "Updating..." : "Update Password"}
          </button>
        </form>
      </main>
    </div>
  );
}

export default SettingsPage;