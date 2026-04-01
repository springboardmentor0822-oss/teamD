import React from "react";
import { Link, Outlet } from "react-router-dom";
import "./Admin.css";

const AdminLayout = () => {
  return (
    <div className="admin-container">

      {/* Sidebar */}
      <div className="admin-sidebar">
        <h2>CivicX Admin</h2>

        <ul>
          <li>
            <Link to="/admin/dashboard">Dashboard</Link>
          </li>

          <li>
            <Link to="/admin/verify-officials">Verify Officials</Link>
          </li>

          <li>
            <Link to="/admin/manage-users">Manage Users</Link>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="admin-main">

        <div className="admin-topbar">
          <h3>Admin Panel</h3>
        </div>

        <div className="admin-content">
          <Outlet />
        </div>

      </div>
    </div>
  );
};

export default AdminLayout;