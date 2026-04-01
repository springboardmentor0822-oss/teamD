import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import OfficialHeader from "../components/Official/OfficialHeader";
import OfficialSidebar from "../components/Official/OfficialSidebar";

import "./OfficialDashboard.css";

const OfficialPollManagement = () => {

  const [polls, setPolls] = useState([]);
  const navigate = useNavigate();

  /* ==============================
     FETCH POLLS
  ============================== */
  useEffect(() => {

    fetch("http://localhost:5000/api/polls")
      .then(res => res.json())
      .then(data => setPolls(data))
      .catch(err => console.log(err));

  }, []);


  /* ==============================
     DELETE POLL
  ============================== */
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm("Delete this poll?");

    if (!confirmDelete) return;

    try {

      await fetch(`http://localhost:5000/api/polls/${id}`, {
        method: "DELETE"
      });

      setPolls(polls.filter(p => p._id !== id));

    } catch (err) {
      console.log(err);
    }

  };


  /* ==============================
     TOTAL VOTES CALCULATION
  ============================== */
  const getTotalVotes = (options) => {

    return options.reduce((sum, o) => sum + o.votes, 0);

  };


  /* ==============================
     POLL STATUS
  ============================== */
  const getStatus = (closesOn) => {

    if (!closesOn) return "Active";

    const today = new Date();
    const closeDate = new Date(closesOn);

    return closeDate < today ? "Closed" : "Active";

  };


  return (

    <div className="official-layout">

      <OfficialSidebar />

      <div className="official-main">

        <OfficialHeader />

        <div className="dashboard-content">

          <h2>Poll Management</h2>

          {/* ======================
              POLL TABLE
          ====================== */}

          <div className="petition-table">

            <table>

              <thead>
                <tr>
                  <th>Question</th>
                  <th>Location</th>
                  <th>Total Votes</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {polls.length === 0 ? (

                  <tr>
                    <td colSpan="5">No Polls Found</td>
                  </tr>

                ) : (

                  polls.map(p => (

                    <tr key={p._id}>

                      <td>{p.question}</td>

                      <td>{p.location || "N/A"}</td>

                      <td>{getTotalVotes(p.options)}</td>

                      <td>
                        <span className={
                          getStatus(p.closesOn) === "Active"
                            ? "status-approved"
                            : "status-rejected"
                        }>
                          {getStatus(p.closesOn)}
                        </span>
                      </td>

                      <td>

                        <button
                          className="view-btn"
                          onClick={() => navigate(`/dashboard/polls/results/${p._id}`)}
                        >
                          View Results
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(p._id)}
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>

  );

};

export default OfficialPollManagement;