import { useAuth } from "../../auth/AuthContext";
import "./Dashboard.css";

function Dashboard() {
  const { session } = useAuth();
  const role = session?.user?.user_metadata?.role;

  if (role === "admin") {
    return (
      <div className="dashboard">
        <aside className="sidebar">
          <div className="logo">Dayflow</div>

          <nav>
            <a className="active">Dashboard</a>
            <a>Employees</a>
            <a>Attendance</a>
            <a>Leave</a>
            <a>Payroll</a>
            <a>Analytics</a>
            <a>Settings</a>
          </nav>
        </aside>

        <main className="dashboard-main">
          <header className="dashboard-header">
            <div>
              <span>Admin Portal</span>
              <h1>Dashboard</h1>
            </div>

            <div className="user-info">
              {session?.user?.email}
            </div>
          </header>

          <section className="welcome-card">
            <h2>Welcome back, Admin 👋</h2>
            <p>
              Manage your employees, attendance, payroll and HR activities
              from one place.
            </p>
          </section>

          <section className="stats-grid">
            <div className="stat-card">
              <span>Total Employees</span>
              <h2>248</h2>
              <p>Active employees</p>
            </div>

            <div className="stat-card">
              <span>Present Today</span>
              <h2>218</h2>
              <p>87.9% attendance</p>
            </div>

            <div className="stat-card">
              <span>Leave Requests</span>
              <h2>12</h2>
              <p>Pending approval</p>
            </div>

            <div className="stat-card">
              <span>Monthly Payroll</span>
              <h2>₹42.8L</h2>
              <p>Current month</p>
            </div>
          </section>

          <section className="dashboard-grid">
            <div className="dashboard-card">
              <h3>Attendance Overview</h3>
              <p>Today's employee attendance</p>

              <div className="progress-container">
                <div className="progress-bar"></div>
              </div>

              <strong>87.9%</strong>
            </div>

            <div className="dashboard-card">
              <h3>Leave Requests</h3>
              <p>12 requests waiting for approval</p>

              <button>Review Requests</button>
            </div>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="logo">Dayflow</div>

        <nav>
          <a className="active">Dashboard</a>
          <a>Attendance</a>
          <a>My Leave</a>
          <a>Payroll</a>
          <a>My Profile</a>
          <a>Settings</a>
        </nav>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <span>Employee Portal</span>
            <h1>My Dashboard</h1>
          </div>

          <div className="user-info">
            {session?.user?.email}
          </div>
        </header>

        <section className="welcome-card">
          <h2>Welcome back 👋</h2>
          <p>
            Here's an overview of your attendance, leave and payroll.
          </p>

          <button>Check In</button>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <span>Attendance</span>
            <h2>94%</h2>
            <p>This month</p>
          </div>

          <div className="stat-card">
            <span>Leave Balance</span>
            <h2>12</h2>
            <p>Days remaining</p>
          </div>

          <div className="stat-card">
            <span>Work Hours</span>
            <h2>168h</h2>
            <p>This month</p>
          </div>

          <div className="stat-card">
            <span>Last Salary</span>
            <h2>₹45K</h2>
            <p>July 2026</p>
          </div>
        </section>

        <section className="dashboard-grid">
          <div className="dashboard-card">
            <h3>Today's Attendance</h3>
            <p>You haven't checked out yet.</p>

            <button>View Attendance</button>
          </div>

          <div className="dashboard-card">
            <h3>Leave Balance</h3>
            <p>You have 12 leave days remaining.</p>

            <button>Apply for Leave</button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;