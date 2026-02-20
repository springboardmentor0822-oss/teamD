import React, { useState, useEffect } from "react";
import "./Dashboard.css";
import civixLogo from "../../assets/civix-logo.jpeg";
import { FaHome, FaFileAlt, FaPoll, FaUsers, FaChartBar, FaCog } from "react-icons/fa";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { getAuthUser, clearAuth } from "../../utils/auth";

function Dashboard() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
    } else {
      setUser({
        firstName: "Shivani",
        lastName: "Bande",
        role: "Citizen",
      });
    }
    setProfile(getAuthUser());
  }, []);

  if (!user) return null;

  const fullName =
    (profile && profile.fullName && profile.fullName.trim()) ?
      profile.fullName.trim() :
      `${user.firstName} ${user.lastName}`.trim();
  const initials = fullName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join("");

  const isDashboard = location.pathname === "/dashboard";
  const isPetitions = location.pathname.startsWith("/petitions");
  const roleLabel = profile?.role === "official"
    ? "Official"
    : profile?.role === "citizen"
    ? "Citizen"
    : user.role;
  const handleLogout = () => {
    clearAuth();
    navigate("/login/citizen");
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
            {roleLabel} Dashboard
          </span>

          <div className="user-circle" onClick={() => setDropdownOpen(!dropdownOpen)}>
            {initials}
          </div>

          {dropdownOpen && (
            <div className="dropdown">
              <h4>{fullName}</h4>
              <p>{roleLabel}</p>
              <hr />
              <button>My Profile</button>
              <button>Settings</button>
              <button className="logout-btn" onClick={handleLogout}>Logout</button>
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
