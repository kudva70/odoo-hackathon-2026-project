import "./Signup.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import { signUp } from "../../../auth/authService";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("employee");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSignup(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signUp(name, email, password, role);
      setSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

 if (success) {
  return (
    <div className="signup-page">

      <div className="signup-background">
        <div className="signup-glow signup-glow-one"></div>
        <div className="signup-glow signup-glow-two"></div>
      </div>

      <div className="success-card">

        <div className="success-icon">
          ✓
        </div>

        <h1>Check your email</h1>

        <p>
          We've sent a confirmation link to
        </p>

        <strong>{email}</strong>

        <p className="success-description">
          Confirm your email address to activate your
          Dayflow account.
        </p>

        <Link
          to="/login"
          className="back-login-button"
        >
          Back to Login
        </Link>

      </div>

    </div>
  );
}

 return (
  <div className="signup-page">
    <div className="signup-background">
      <div className="signup-glow signup-glow-one"></div>
      <div className="signup-glow signup-glow-two"></div>
    </div>

    <div className="signup-container">

      {/* Left Branding Section */}
      <div className="signup-brand">

        <div className="brand-logo">
          D
        </div>

        <h1>Dayflow</h1>

        <p className="brand-tagline">
          Human Resource Management System
        </p>

        <div className="brand-description">
          <p>
            Join your organization's digital workplace and manage
            everything from one simple platform.
          </p>
        </div>

        <div className="brand-features">

          <div className="feature">
            <span>✓</span>
            <p>Easy Employee Management</p>
          </div>

          <div className="feature">
            <span>✓</span>
            <p>Attendance & Leave Tracking</p>
          </div>

          <div className="feature">
            <span>✓</span>
            <p>Secure Payroll Management</p>
          </div>

        </div>

      </div>


      {/* Signup Card */}
      <div className="signup-card">

        <div className="signup-header">
          <h2>Create your account</h2>

          <p>
            Get started with your Dayflow account
          </p>
        </div>


        <form onSubmit={handleSignup}>

          {/* Full Name */}
          <div className="input-group">

            <label>Full name</label>

            <div className="input-wrapper">

              <span className="input-icon">
                👤
              </span>

              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

            </div>

          </div>


          {/* Email */}
          <div className="input-group">

            <label>Email address</label>

            <div className="input-wrapper">

              <span className="input-icon">
                ✉
              </span>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

            </div>

          </div>


          {/* Password */}
          <div className="input-group">

            <label>Password</label>

            <div className="input-wrapper">

              <span className="input-icon">
                🔒
              </span>

              <input
                type="password"
                placeholder="Minimum 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />

            </div>

          </div>


          {/* Role */}
          <div className="input-group">

            <label>Account type</label>

            <div className="input-wrapper">

              <span className="input-icon">
                🏷
              </span>

              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              >
                <option value="employee">
                  Employee
                </option>

                <option value="admin">
                  Admin / HR
                </option>
              </select>

            </div>

          </div>


          {/* Error */}
          {error && (
            <div className="signup-error">
              {error}
            </div>
          )}


          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="signup-button"
          >
            {loading
              ? "Creating account..."
              : "Create Account"}
          </button>

        </form>


        {/* Divider */}
        <div className="signup-divider">
          <span>OR</span>
        </div>


        {/* Login */}
        <p className="login-text">

          Already have an account?

          <Link to="/login">
            Log in
          </Link>

        </p>


        <p className="signup-footer">
          © 2026 Dayflow HRMS
        </p>

      </div>

    </div>
  </div>
);
}

export default Signup;