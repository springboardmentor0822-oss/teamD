import React, { useState, useEffect } from "react";
import "./Dashboard.css";
import civixLogo from "../../assets/civix-logo.jpeg";
import {
  FaHome,
  FaFileAlt,
  FaPoll,
  FaUsers,
  FaChartBar,
  FaCog,
  FaClipboardCheck,
  FaPlus,
} from "react-icons/fa";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";

function Dashboard() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [user, setUser] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");

    if (!storedUser || !storedToken) {
      navigate("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      console.log("USER DATA:", parsedUser); // 🔍 DEBUG
      setUser(parsedUser);
    } catch {
      navigate("/login");
    }
  }, [navigate]);

  if (!user) return <div>Loading...</div>;

  const role = user.role?.toLowerCase(); // ✅ FIX

  const initials = user.name
    ? user.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
    : "U";

  const isDashboard = location.pathname === "/dashboard";
  const isPetitions = location.pathname.startsWith("/dashboard/petitions");
  const isPolls = location.pathname.includes("/dashboard/polls");
  const isReports = location.pathname.includes("/dashboard/reports");
  const isOfficials = location.pathname.includes("/dashboard/officials");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="dashboard-wrapper">
      {/* ===== HEADER ===== */}
      <header className="header">
        <div className="logo-section">
          <img src={civixLogo} alt="logo" className="civix-logo-img" />
          <h2 className="logo-text">Civix</h2>
        </div>

        <div className="header-right">
          <span className="dashboard-type">
            {role === "official"
              ? "Official Dashboard"
              : "Citizen Dashboard"}
          </span>

          <div
            className="user-circle"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            {initials}
          </div>

          {dropdownOpen && (
            <div className="dropdown">
              <p className="role-text">{user.role}</p>
              <h4>{user.name}</h4>
              <p className="email-text">{user.email}</p>

              <hr />

              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </header>

      {/* ===== LAYOUT ===== */}
      <div className="citizen-dashboard-container">
        <aside className="sidebar">
          <ul className="sidebar-menu">

            <li className={isDashboard ? "active" : ""}>
              <Link to="/dashboard">
                <FaHome /> Dashboard
              </Link>
            </li>

            <li className={isPetitions ? "active" : ""}>
              <Link to="/dashboard/petitions">
                <FaFileAlt /> Petitions
              </Link>
            </li>

            <li className={isPolls ? "active" : ""}>
              <Link to="/dashboard/polls">
                <FaPoll /> Polls
              </Link>
            </li>

            {/* ✅ ALWAYS SHOW OFFICIALS BUTTON */}
            <li className={location.pathname.includes("/dashboard/officials") ? "active" : ""}>
              <Link to="/dashboard/officials">
                <FaUsers /> Officials Near You
              </Link>
            </li>

            <li className={isReports ? "active" : ""}>
              <Link to="/dashboard/reports">
                <FaChartBar /> Reports
              </Link>
            </li>
            <li>
              <Link to="/dashboard/help">
                ❓ Help & Support
              </Link>
            </li>

            {/* SETTINGS */}
            <li onClick={() => setSettingsOpen(!settingsOpen)}>
              <FaCog /> Settings
            </li>

            {settingsOpen && (
              <ul className="settings-submenu">
                <li onClick={() => navigate("/dashboard/profile")}>
                  👤 Profile
                </li>
              </ul>
            )}
          </ul>
        </aside>

        {/* ===== MAIN ===== */}
        <main className="main-section">
          {isDashboard && (
            <>
              <div className="welcome-banner">
                <h1>Welcome back, {user.name || "User"}!</h1>
                <p>
                  Submit petitions, participate in polls, and stay engaged with
                  your city governance.
                </p>

                <button
                  className="submit-btn"
                  onClick={() =>
                    navigate("/dashboard/petitions/new")
                  }
                >
                  <FaPlus /> Create New Petition
                </button>
              </div>

              <div className="card-container">
                <div className="card">
                  <FaFileAlt className="card-icon blue-icon" />
                  <h3>My Petitions</h3>
                  <p>2</p>
                </div>

                <div className="card">
                  <FaClipboardCheck className="card-icon green-icon" />
                  <h3>Successful</h3>
                  <p>1</p>
                </div>

                <div className="card">
                  <FaPoll className="card-icon purple-icon" />
                  <h3>Polls</h3>
                  <p>3</p>
                </div>

                <div className="card">
                  <FaChartBar className="card-icon orange-icon" />
                  <h3>Reports</h3>
                  <p>5</p>
                </div>

                <div
                  className="card"
                  onClick={() => navigate("/dashboard/officials")}
                  style={{ cursor: "pointer" }}
                >
                  <FaUsers className="card-icon blue-icon" />
                  <h3>Officials Near You</h3>
                  <p>Connect</p>
                </div>
              </div>
            </>
          )}

          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Dashboard;