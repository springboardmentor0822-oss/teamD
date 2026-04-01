import React, { useEffect, useState } from "react";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";
import "../styles/official.css";

ChartJS.register(ArcElement, Tooltip, Legend);

const backend = "http://localhost:5000";


function OfficialDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [petitions, setPetitions] = useState([]);
  const [polls, setPolls] = useState([]);
  const [petitionStats, setPetitionStats] = useState({});
  const [pollStats, setPollStats] = useState({});
  

  const official = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    fetchPetitions();
    fetchPolls();
  }, []);

  /* ================= FETCH PETITIONS ================= */
  const fetchPetitions = async () => {
    const res = await fetch(`${backend}/api/petitions`);
    const data = await res.json();
    setPetitions(data);

    const total = data.length;
    const approved = data.filter(p => p.status === "approved").length;
    const rejected = data.filter(p => p.status === "rejected").length;
    const under_review = data.filter(p => p.status === "under_review").length;
    const totalSignatures = data.reduce(
      (sum, p) => sum + (p.signaturesCount || 0), 0
    );

    setPetitionStats({ total, approved, rejected, under_review, totalSignatures });
  };

  /* ================= FETCH POLLS ================= */
  const fetchPolls = async () => {
    const res = await fetch(`${backend}/api/polls`);
    const data = await res.json();
    setPolls(data);

    const total = data.length;
    const active = data.filter(p => new Date(p.closesOn) > new Date()).length;
    const closed = total - active;
    const totalVotes = data.reduce(
      (sum, p) => sum + (p.options?.reduce((s, o) => s + o.votes, 0) || 0),
      0
    );

    setPollStats({ total, active, closed, totalVotes });
  };

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/login";
  };

  /* ================= CHART DATA ================= */
  const petitionChart = {
    labels: ["Approved", "Rejected", "Under Review"],
    datasets: [{
      data: [
        petitionStats.approved || 0,
        petitionStats.rejected || 0,
        petitionStats.under_review || 0
      ],
      backgroundColor: ["#16a34a", "#dc2626", "#f59e0b"]
    }]
  };

  const pollChart = {
    labels: ["Active", "Closed"],
    datasets: [{
      data: [pollStats.active || 0, pollStats.closed || 0],
      backgroundColor: ["#2563eb", "#64748b"]
    }]
  };
const updatePetition = async (id, status, responseValue) => {
  const user = JSON.parse(localStorage.getItem("user") || "null"); 

  await fetch(`${backend}/api/petitions/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      status,
      response: responseValue,
      official_id: user?._id, 
    }),
  });
};

const updatePoll = async (pollId, status, responseText) => {
  try {
    const user = JSON.parse(localStorage.getItem("user") || "null");

    const res = await fetch(
      `${backend}/api/polls/update-status/${pollId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status,
          responseText,
          officialId: user._id,
        }),
      }
    );

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Error updating poll");
      return;
    }

    alert("Poll updated successfully ✅");

    // Refresh list after update
    fetchPolls();   // if you already have this function
  } catch (error) {
    console.error(error);
    alert("Server error");
  }
};

const petitionBarChart = {
  labels: ["Approved", "Rejected", "Under Review"],
  datasets: [
    {
      label: "Petitions",
      data: [
        petitionStats.approved,
        petitionStats.rejected,
        petitionStats.under_review,
      ],
      backgroundColor: ["#22c55e", "#ef4444", "#f59e0b"],
      borderRadius: 6,
    },
  ],
};

const pollBarChart = {
  labels: ["Active", "Closed"],
  datasets: [
    {
      label: "Polls",
      data: [pollStats.active, pollStats.closed],
      backgroundColor: ["#3b82f6", "#64748b"],
      borderRadius: 6,
    },
  ],
};


  return (
    <div className="official-container">

      {/* ================= SIDEBAR ================= */}
     <div className="official-sidebar">

        <button
          className={activeTab === "dashboard" ? "active" : ""}
          onClick={() => setActiveTab("dashboard")}
        >
          Dashboard
        </button>

        <button
          className={activeTab === "petitions" ? "active" : ""}
          onClick={() => setActiveTab("petitions")}
        >
          Petitions
        </button>

        <button
          className={activeTab === "polls" ? "active" : ""}
          onClick={() => setActiveTab("polls")}
        >
          Polls
        </button>
      </div>

      {/* ================= MAIN ================= */}
     <div className="official-main">

    {/* HEADER */}
<div className="header">
  <h3>
    {activeTab === "dashboard" && "Official Dashboard"}
    {activeTab === "petitions" && "All Petitions"}
    {activeTab === "polls" && "All Polls"}
  </h3>

  <div className="header-right">
    <button className="logout-btn" onClick={handleLogout}>
      Logout
    </button>
  </div>
</div>
<div className="official-content">
  

        {/* ================= DASHBOARD ================= */}
{activeTab === "dashboard" && (
  <div className="dashboard-container">

    {/* Petition Overview */}
    <div className="dashboard-card">
      <h2>📊 Petition Overview</h2>

      <div className="mini-stats">
        <div>Total <span>{petitionStats.total}</span></div>
        <div>Approved <span>{petitionStats.approved}</span></div>
        <div>Rejected <span>{petitionStats.rejected}</span></div>
        <div>Under Review <span>{petitionStats.under_review}</span></div>
        <div>Total Signatures <span>{petitionStats.totalSignatures}</span></div>
      </div>

      {/* Petition Bar Graph BELOW Overview */}
      <div className="chart-section">
        <h4>Petition Status</h4>
        <Bar data={petitionBarChart} />
      </div>
    </div>
    

    {/* Poll Overview */}
    <div className="dashboard-card">
      <h2>🗳 Poll Overview</h2>

      <div className="mini-stats">
        <div>Total <span>{pollStats.total}</span></div>
        <div>Active <span>{pollStats.active}</span></div>
        <div>Closed <span>{pollStats.closed}</span></div>
        <div>Total Votes <span>{pollStats.totalVotes}</span></div>
      </div>

      {/* Poll Bar Graph BELOW Overview */}
      <div className="chart-section">
        <h4>Poll Status</h4>
        <Bar data={pollBarChart} />
      </div>
    </div>

  </div>
)}

          {/* ================= PETITIONS PAGE ================= */}
{activeTab === "petitions" && (
  <div className="table-container">
    <table className="official-table">
      <thead>
        <tr>
          <th className="title-col">Title</th>
          <th>Status</th>
          <th>Official Response</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {petitions.map((p) => (
          <tr key={p._id}>
            {/* Title */}
            <td className="title-cell">{p.title}</td>

            {/* Status Dropdown */}
            <td>
              <select
                className={`status-select ${
                  p.status === "approved"
                    ? "status-approved"
                    : p.status === "rejected"
                    ? "status-rejected"
                    : "status-review"
                }`}
                value={p.status}
                onChange={(e) => {
                  const val = e.target.closest("tr").querySelector("textarea").value;
                  updatePetition(p._id, e.target.value, val);
                }}
              >
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="under_review">Under Review</option>
              </select>
            </td>

            {/* Response */}
            <td>
              <textarea
                className="response-input"
                defaultValue={p.response}
                placeholder="Write official response..."
                onBlur={(e) => updatePetition(p._id, p.status, e.target.value)}
              />
            </td>

            {/* Save Button */}
            <td>
              <button
                className="save-btn"
                onClick={(e) => {
                  const val = e.target.closest("tr").querySelector("textarea").value;
                  const currentStatus = e.target.closest("tr").querySelector("select").value;
                  updatePetition(p._id, currentStatus, val);
                }}
              >
                Save
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)}

          {/* ================= POLLS PAGE ================= */}
{/* ================= POLLS PAGE ================= */}
{activeTab === "polls" && (
  <div className="table-container">
    <table className="official-table">
      <thead>
        <tr>
          <th className="title-col">Question</th>
          <th>Status</th>
          <th>Official Response</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {polls.map((p) => (
          <tr key={p._id}>
            {/* Question */}
            <td className="title-cell">{p.question}</td>

            {/* Status Dropdown */}
            <td>
              <select
                className={`status-select ${
                  p.status === "active" ? "status-active" : "status-closed"
                }`}
                value={p.status}
                onChange={(e) => {
                  const val = e.target.closest("tr").querySelector("textarea").value;
                  updatePoll(p._id, e.target.value, val);
                }}
              >
                <option value="active">Active</option>
                <option value="closed">Closed</option>
              </select>
            </td>

            {/* Response */}
            <td>
              <textarea
                className="response-input"
                defaultValue={p.response}
                placeholder="Write official response..."
                onBlur={(e) => {
                  const currentStatus = e.target.closest("tr").querySelector("select").value;
                  updatePoll(p._id, currentStatus, e.target.value);
                }}
              />
            </td>

            {/* Save Button */}
            <td>
              <button
                className="save-btn"
                onClick={(e) => {
                  const val = e.target.closest("tr").querySelector("textarea").value;
                  const currentStatus = e.target.closest("tr").querySelector("select").value;
                  updatePoll(p._id, currentStatus, val);
                }}
              >
                Save
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)}

        </div>
      </div>
    </div>
  );
}

export default OfficialDashboard;