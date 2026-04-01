import React from "react";
import { useNavigate } from "react-router-dom";
import "./OfficialSidebar.css";

const OfficialSidebar = () => {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="official-sidebar">

      <h3 className="sidebar-title">Official Panel</h3>

      <ul className="sidebar-menu">

        <li onClick={() => navigate("/official-dashboard")}>
          Dashboard
        </li>

        <li onClick={() => navigate("/official-petitions")}>
          All Petitions
        </li>

        <li onClick={() => navigate("/official-petitions?status=under_review")}>
          Under Review
        </li>

        <li onClick={() => navigate("/official-petitions?status=approved")}>
          Approved
        </li>

        <li onClick={() => navigate("/official-petitions?status=rejected")}>
          Rejected
        </li>

        <li className="logout-option" onClick={handleLogout}>
          Logout
        </li>

      </ul>

    </div>
  );
};

export default OfficialSidebar;