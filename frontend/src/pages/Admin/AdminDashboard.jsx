import React from "react";
import "./Admin.css";

const AdminDashboard = () => {

  return (
    <div>

      <h2>Dashboard Overview</h2>

      <div className="dashboard-cards">

        <div className="card">
          <h3>Total Users</h3>
          <p>120</p>
        </div>

        <div className="card">
          <h3>Citizens</h3>
          <p>90</p>
        </div>

        <div className="card">
          <h3>Officials</h3>
          <p>20</p>
        </div>

        <div className="card">
          <h3>Pending Officials</h3>
          <p>10</p>
        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;