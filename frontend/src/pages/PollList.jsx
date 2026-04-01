import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";

import "../styles/poll.css";
import "../styles/pollresults.css";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

const backendBase = "http://localhost:5000";

function PollList() {
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("active");

  const navigate = useNavigate();

  const storedUser = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  }, []);

  const userId = storedUser?._id;

  const [selectedOptions, setSelectedOptions] = useState({});
  const [resultsOpen, setResultsOpen] = useState({});
  const [resultsByPollId, setResultsByPollId] = useState({});
  const [voteLoadingByPollId, setVoteLoadingByPollId] = useState({});
  const [openResponseId, setOpenResponseId] = useState(null);

  const isClosedPoll = useCallback((poll) => {
    if (!poll?.closesOn) return false;
    return new Date(poll.closesOn) < new Date();
  }, []);

  const fetchPolls = useCallback(async (type) => {
    setLoading(true);
    setActiveTab(type);

    let url = "";

    try {
      if ((type === "my" || type === "voted") && !userId) {
        setPolls([]);
        return;
      }

      if (type === "active") url = `${backendBase}/api/polls/active`;
      if (type === "closed") url = `${backendBase}/api/polls/closed`;
      if (type === "my") url = `${backendBase}/api/polls/my/${userId}`;
      if (type === "voted") url = `${backendBase}/api/polls/voted/${userId}`;

      const res = await fetch(url);
      const data = await res.json();
      setPolls(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setPolls([]);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchPolls("active");
  }, [fetchPolls]);

  const refreshResults = async (pollId) => {
    const res = await fetch(`${backendBase}/api/polls/results/${pollId}`);
    const data = await res.json();
    setResultsByPollId((prev) => ({ ...prev, [pollId]: data }));
  };

  const handleToggleResults = async (pollId) => {
    const next = !resultsOpen[pollId];
    setResultsOpen((prev) => ({ ...prev, [pollId]: next }));

    if (next && !resultsByPollId[pollId]) {
      await refreshResults(pollId);
    }
  };

  const handleVote = async (pollId) => {
    if (!userId) return alert("Please login");

    const optionIndex = selectedOptions[pollId];
    if (optionIndex === undefined) return alert("Select option");

    try {
      setVoteLoadingByPollId((prev) => ({ ...prev, [pollId]: true }));

      const res = await fetch(`${backendBase}/api/polls/${pollId}/vote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: userId, optionIndex }),
      });

      const data = await res.json();

      if (!res.ok) return alert(data.message);

      alert("Vote successful ✅");

      if (resultsOpen[pollId]) {
        await refreshResults(pollId);
      }
    } catch {
      alert("Error voting");
    } finally {
      setVoteLoadingByPollId((prev) => ({ ...prev, [pollId]: false }));
    }
  };

  if (loading) return <p>Loading polls...</p>;

  return (
    <div className="polls-container">

      {/* HEADER */}
      <div className="polls-header">
        <h2>Polls</h2>

        <button
          className="create-btn"
          onClick={() => navigate("/dashboard/polls/new")}
        >
          + Create Poll
        </button>
      </div>

      {/* TABS */}
      <div className="poll-nav">
        <button
          className={`poll-nav-btn ${activeTab === "active" ? "active" : ""}`}
          onClick={() => fetchPolls("active")}
        >
          Active Polls
        </button>

        <button
          className={`poll-nav-btn ${activeTab === "voted" ? "active" : ""}`}
          onClick={() => fetchPolls("voted")}
        >
          Polls I Voted On
        </button>

        <button
          className={`poll-nav-btn ${activeTab === "my" ? "active" : ""}`}
          onClick={() => fetchPolls("my")}
        >
          My Polls
        </button>

        <button
          className={`poll-nav-btn ${activeTab === "closed" ? "active" : ""}`}
          onClick={() => fetchPolls("closed")}
        >
          Closed Polls
        </button>
      </div>

      {/* POLLS */}
      {polls.length === 0 ? (
        <p>No polls found</p>
      ) : (
        <div className="poll-grid">
          {polls.map((p) => {
            const closed = isClosedPoll(p);
            const opened = resultsOpen[p._id];
            const pollResults = resultsByPollId[p._id];

            const labels = pollResults?.options?.map((o) => o.text) || [];
            const votes = pollResults?.options?.map((o) => o.votes) || [];

            const pieData = {
              labels,
              datasets: [{ data: votes }],
            };

            const barData = {
              labels,
              datasets: [{ data: votes }],
            };

            return (
              <div key={p._id} className="poll-card">

                <h3 className="poll-title">{p.question}</h3>
                <p className="poll-desc">{p.description}</p>

                <div className="poll-meta">
                  <span>{p.location}</span>
                  <span>
                    {p.closesOn &&
                      new Date(p.closesOn).toLocaleDateString()}
                  </span>
                </div>

                <div className="poll-options">
                  {p.options.map((opt, idx) => (
                   <label
  key={idx}
  className={`poll-option ${
    selectedOptions[p._id] === idx ? "selected" : ""
  }`}
>
                      <input
                        type="radio"
                        checked={selectedOptions[p._id] === idx}
                        onChange={() =>
                          setSelectedOptions((prev) => ({
                            ...prev,
                            [p._id]: idx,
                          }))
                        }
                        disabled={closed}
                      />
                      {opt.text}
                    </label>
                  ))}
                </div>

                <div className="poll-actions">
                  {!closed && (
                    <button
                      className="vote-btn"
                      onClick={() => handleVote(p._id)}
                    >
                      Vote
                    </button>
                  )}

                  <button
                    className="result-btn"
                    onClick={() => handleToggleResults(p._id)}
                  >
                    {opened ? "Hide Result" : "View Result"}
                  </button>

                  <button
                    className="response-btn"
                    onClick={() =>
                      setOpenResponseId(openResponseId === p._id ? null : p._id)
                    }
                  >
                    {openResponseId === p._id ? "Hide Response" : "View Response"}
                  </button>
                </div>

                {openResponseId === p._id && (
                  <div className="response-box" style={{ marginTop: "1rem" }}>
                    <h4>Official Response</h4>
                    {p.response ? (
                      <>
                        <p className="response-text">{p.response}</p>
                        <small className="response-meta">
                          — {p.respondedBy?.name || "Official"} •{" "}
                          {p.respondedAt ? new Date(p.respondedAt).toLocaleString() : ""}
                        </small>
                      </>
                    ) : (
                      <p className="no-response">No official response yet</p>
                    )}
                  </div>
                )}

                {opened && pollResults && (
                  <div className="result-section">

                    <p>Total Votes: {votes.reduce((a, b) => a + b, 0)}</p>

                    <div className="charts-container">
                      <div className="chart-card">
                        <Pie data={pieData} />
                      </div>

                      <div className="chart-card">
                        <Bar data={barData} />
                      </div>
                    </div>

                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default PollList;