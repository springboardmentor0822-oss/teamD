import React, { useState, useEffect } from "react";
import "./Dashboard.css";
import civixLogo from "../../assets/civix-logo.jpeg";
import { FaHome, FaFileAlt, FaPoll, FaUsers, FaChartBar, FaCog } from "react-icons/fa";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";

function Dashboard() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
  const storedUser = localStorage.getItem("user");
  const storedToken = localStorage.getItem("token");

  // 🔒 If token OR user missing → redirect
  if (!storedUser || !storedToken) {
    navigate("/login");
    return;
  }

  try {
    const parsedUser = JSON.parse(storedUser);
    setUser(parsedUser);
  } catch (error) {
    navigate("/login");
  }
}, [navigate]);

  if (!user) {
    return <div>Loading...</div>;
  }

  const initials = user.fullName
    ? user.fullName
        .split(" ")
        .map((name) => name[0])
        .join("")
        .toUpperCase()
    : "U";

  const isDashboard = location.pathname === "/dashboard";
  const isPetitions = location.pathname.startsWith("/petitions");

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="dashboard-wrapper">
      <header className="header">
        <div className="header-left">
          <div className="logo-section">
            <img src={civixLogo} alt="Civix Logo" className="civix-logo-img" />
            <h2 className="logo-text">Civix</h2>
          </div>
        </div>

        <div className="header-center">
          <span className={isDashboard ? "active" : ""}>Home</span>
          <span className={isPetitions ? "active" : ""}>Petitions</span>
          <span>Polls</span>
          <span>Reports</span>
        </div>

        <div className="header-right">
          <span className="dashboard-type">
            {user.role === "official"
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
              <h4>{user.fullName}</h4>
              <p>{user.role}</p>
              <hr />
              <button>My Profile</button>
              <button>Settings</button>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </header>

      <div className="dashboard-container">
        <aside className="sidebar">
          <ul className="sidebar-menu">
            <li className={isDashboard ? "active" : ""}>
              <Link to="/dashboard">
                <FaHome /> Dashboard
              </Link>
            </li>

            <li className={isPetitions ? "active" : ""}>
              <Link to="/petitions">
                <FaFileAlt /> Petitions
              </Link>
            </li>

            <li>
              <FaPoll /> Polls
            </li>

            <li>
              <FaUsers /> Officials
            </li>

            <li>
              <FaChartBar /> Reports
            </li>

            <li>
              <FaCog /> Settings
            </li>
          </ul>
        </aside>

        <main className="main-section">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
