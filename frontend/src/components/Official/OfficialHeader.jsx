import React from "react";
import "./OfficialHeader.css";

const OfficialHeader = () => {

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <header className="official-header">

      <div className="header-left">
        <h2 className="logo">CivicX Official</h2>
      </div>

      <div className="header-right">

        <div className="official-profile">
          <div className="profile-circle">
            {user?.name ? user.name.charAt(0).toUpperCase() : "O"}
          </div>
          <span className="official-name">{user?.name}</span>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>

      </div>

    </header>
  );
};

export default OfficialHeader;