import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../../auth/supabase";
import "./Login.css";
import { Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
    } else {
      navigate("/");
    }
  }

return (
  <div className="login-page">
    <div className="login-background">
      <div className="login-glow glow-one"></div>
      <div className="login-glow glow-two"></div>
    </div>

    <div className="login-container">

      {/* Left branding section */}
      <div className="login-brand">
        <div className="brand-logo">
          D
        </div>

        <h1>Dayflow</h1>
        <p className="brand-tagline">
          Human Resource Management System
        </p>

        <div className="brand-description">
          <p>
            Manage your workforce, attendance, payroll and employee
            operations — all in one place.
          </p>
        </div>

        <div className="brand-features">
          <div className="feature">
            <span>✓</span>
            <p>Employee Management</p>
          </div>

          <div className="feature">
            <span>✓</span>
            <p>Attendance & Leave</p>
          </div>

          <div className="feature">
            <span>✓</span>
            <p>Payroll Management</p>
          </div>
        </div>
      </div>

      {/* Login card */}
      <div className="login-card">

        <div className="login-header">
          <h2>Welcome back</h2>
          <p>Sign in to continue to your Dayflow account</p>
        </div>

        <form onSubmit={handleLogin}>

          <div className="input-group">
            <label>Email address</label>

            <div className="input-wrapper">
              <span className="input-icon">✉</span>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label>Password</label>

            <div className="input-wrapper">
              <span className="input-icon">🔒</span>

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="login-button"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

        </form>

        <div className="login-divider">
          <span>OR</span>
        </div>

        <p className="signup-text">
          Don't have an account?
          <Link to="/signup"> Create an account</Link>
        </p>

        <p className="login-footer">
          © 2026 Dayflow HRMS
        </p>

      </div>
    </div>
  </div>
);
}

export default Login;