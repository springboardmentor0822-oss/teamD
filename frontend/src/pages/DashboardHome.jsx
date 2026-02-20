import React, { useEffect, useState } from "react";
import "../components/Dashboard/Dashboard.css";
import {
  FaFileAlt,
  FaClipboardCheck,
  FaPoll,
  FaChartBar,
  FaPlus,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { getAuthUser } from "../utils/auth";

function DashboardHome() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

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
  }, []);

  if (!user) return null;

  const auth = getAuthUser();
  const fullName =
    (auth && auth.fullName && auth.fullName.trim())
      ? auth.fullName.trim()
      : `${user.firstName} ${user.lastName}`.trim();

  return (
    <>
      <div className="welcome-banner">
        <div className="welcome-content">
          <h1>Welcome back, {fullName}!</h1>
          <p>
            Submit petitions, track civic issues, participate in polls, and
            stay engaged with your city governance.
          </p>

          <button className="submit-btn" onClick={() => navigate("/petitions/new")}>
            <FaPlus /> Create New Petition
          </button>
        </div>
      </div>

      <div className="card-container">
        <div className="card">
          <FaFileAlt className="card-icon blue-icon" />
          <h3>My Petitions</h3>
          <p>2</p>
        </div>

        <div className="card">
          <FaClipboardCheck className="card-icon green-icon" />
          <h3>Successful Petitions</h3>
          <p>1</p>
        </div>

        <div className="card">
          <FaPoll className="card-icon purple-icon" />
          <h3>Polls Created</h3>
          <p>3</p>
        </div>

        <div className="card">
          <FaChartBar className="card-icon orange-icon" />
          <h3>Reports Generated</h3>
          <p>5</p>
        </div>
      </div>

      <div className="lower-section">
        <div className="content-card">
          <div className="card-header">
            <h3>Recent Petitions</h3>
            <span>View All</span>
          </div>

          <div className="item">
            <span className="badge review">Under Review</span>
            <p>Request for improved street lighting in Gandhi Nagar</p>
          </div>

          <div className="item">
            <span className="badge approved">Approved</span>
            <p>Propose waste segregation program</p>
          </div>
        </div>

        <div className="content-card">
          <div className="card-header">
            <h3>Active Polls</h3>
            <span>View All</span>
          </div>

          <div className="item">
            <p>Should the city invest in more public parks?</p>
            <small>234 responses</small>
          </div>

          <div className="item">
            <p>Priority for next infrastructure project?</p>
            <small>189 responses</small>
          </div>
        </div>
      </div>
    </>
  );
}

export default DashboardHome;
