import { useEffect, useState } from "react";
import { useAuth } from "../../../auth/AuthContext";
import { useCurrentUser } from "../../../hooks/useCurrentUser";
import { api } from "../../../services/api";
import Sidebar from "../Sidebar";
import "../Layout.css";
import "./Profile.css";

function ProfilePage() {
  const { session } = useAuth();
  const { user, loading: userLoading, error: userError, } = useCurrentUser();
  const role = session?.user?.user_metadata?.role?.toLowerCase();

  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [profilePicture, setProfilePicture] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (user) {
      setPhone(user.phone || "");
      setAddress(user.address || "");
      setProfilePicture(user.profile_picture || "");
    }
  }, [user]);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setSaveError("");
    setSaved(false);

    try {
      // job_details is intentionally passed through unchanged here —
      // employees can only edit phone/address/profile picture per spec,
      // job details are admin-managed via the Employees page.
      await api.employee.updateProfile(user.id, {
        phone,
        address,
        job_details: user.job_details || null,
        profile_picture: profilePicture || null,
      });
      setSaved(true);
    } catch (err) {
      setSaveError(err.message);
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
            <h1>My Profile</h1>
          </div>
          <div className="user-info">{session?.user?.email}</div>
        </header>

        <div className="flow-divider" />

        {userLoading && <p className="state-message">Loading your profile…</p>}

        {!userLoading && userError && (
          <div className="state-message state-error">{userError}</div>
        )}

        {!userLoading && user && (
          <div className="profile-layout">
            <div className="profile-card read-only-card">
              <div className="avatar-circle">
                {profilePicture ? (
                  <img src={profilePicture} alt="Profile" />
                ) : (
                  user.name?.charAt(0).toUpperCase() || "?"
                )}
              </div>

              <h2>{user.name}</h2>
              <span className={`role-badge ${user.role === "ADMIN" ? "role-admin" : "role-employee"}`}>
                {user.role}
              </span>

              <dl className="profile-details">
                <dt>Employee ID</dt>
                <dd>{user.employee_id}</dd>

                <dt>Email</dt>
                <dd>{user.email}</dd>

                <dt>Job Details</dt>
                <dd>{user.job_details || "Not set (managed by Admin)"}</dd>
              </dl>
            </div>

            <form className="profile-card edit-card" onSubmit={handleSave}>
              <h3>Edit your details</h3>
              <p className="edit-hint">You can update your phone, address, and profile picture here.</p>

              <div className="form-field">
                <label>Phone</label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone number"
                />
              </div>

              <div className="form-field">
                <label>Address</label>
                <input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Address"
                />
              </div>

              <div className="form-field">
                <label>Profile Picture URL</label>
                <input
                  value={profilePicture}
                  onChange={(e) => setProfilePicture(e.target.value)}
                  placeholder="https://..."
                />
              </div>

              {saveError && <div className="inline-error">{saveError}</div>}
              {saved && <div className="inline-success">Profile updated successfully.</div>}

              <button type="submit" className="primary-button" disabled={saving}>
                {saving ? "Saving..." : "Save changes"}
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}

export default ProfilePage;