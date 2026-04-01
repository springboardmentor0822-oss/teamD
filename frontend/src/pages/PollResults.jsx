import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Pie, Bar } from "react-chartjs-2";
import "../styles/pollresults.css"; // ✅ make sure name matches exactly
import "chart.js/auto";

function PollResults() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [results, setResults] = useState([]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    fetch(`http://localhost:5000/api/polls/results/${id}`)
      .then(res => res.json())
      .then(data => {
        setQuestion(data.question || "Poll Results");
        setResults(data.options || []);
      })
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
      
  }, [id]);
  

  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading results...</p>;
  }

  const totalVotes = results.reduce((sum, opt) => sum + opt.votes, 0);

  const labels = results.map(opt => opt.text);
  const votes = results.map(opt => Number(opt.votes) || 0);
  const maxVotes = Math.max(...votes, 0);

const chartData = {
  labels: labels,
  datasets: [
    {
      label: "Votes",
      data: votes,
      backgroundColor: [
        "#1D4ED8", // deep blue
        "#2563EB",
        "#3B82F6",
        "#60A5FA",
        "#93C5FD"
      ],
      borderColor: "#ffffff",
      borderWidth: 2
    }
  ]
};


const chartOptions = {
  plugins: {
    legend: {
      labels: {
        color: "#1e3a8a", // dark blue text
        font: {
          size: 14
        }
      }
    }
  }
};

  return (
    <div className="results-container">

      <h2 className="poll-question">{question}</h2>

      <h3 className="total-votes">
        Total Votes: {totalVotes}
      </h3>

      {/* ================= RESULTS ================= */}
      <div className="result-bars">

        {results.map((opt, index) => {

          const percent =
            totalVotes === 0
              ? 0
              : ((opt.votes / totalVotes) * 100).toFixed(1);

          const isWinner = opt.votes === maxVotes && maxVotes !== 0;

          return (
            <div
              key={index}
              className={`result-card ${isWinner ? "winner-card" : ""}`}
            >

              <div className="result-top">
                <span className="option-text">{opt.text}</span>

                <span className="vote-badge">
                  {opt.votes} votes
                </span>
              </div>

              <div className="bar-container">
                <div
                  className="bar-fill"
                  style={{ width: percent + "%" }}
                ></div>
              </div>

              <div className="percent-text">
                {percent}%
              </div>

            </div>
          );
        })}

      </div>

      {/* ================= CHARTS ================= */}
      <div className="charts-container">

        <div className="chart-card">
          <h3>Vote Distribution</h3>
          <div className="chart-wrapper">
            <Pie 
              data={chartData} 
              options={{
                plugins: {
                  colors: { enabled: false },
                  legend: {
                    labels: { color: "#1e3a8a" }
                  }
                }
              }} 
            />
          </div>
        </div>

        <div className="chart-card">
          <h3>Votes Comparison</h3>
          <div className="chart-wrapper">
  <Bar
  data={{
    labels: labels,
    datasets: [
      {
        id: "votes",
        label: "Votes",
        data: votes,
        backgroundColor: [
          "#1D4ED8", // deep blue
          "#2563EB",
          "#3B82F6",
          "#60A5FA",
          "#93C5FD"
        ],
        borderColor: [
          "#1e3a8a",
          "#1d4ed8",
          "#2563eb",
          "#3b82f6",
          "#60a5fa"
        ],
        borderWidth: 1
      }
    ]
  }}
  options={{
    plugins: {
      colors: { enabled: false },
      legend: {
        display: false // hide 'Votes' legend since labels are on x-axis anyway
      }
    },
    scales: {
      x: {
        ticks: { color: "#1e3a8a" },
        grid: { color: "#DBEAFE" }
      },
      y: {
        ticks: { color: "#1e3a8a" },
        grid: { color: "#DBEAFE" }
      }
    }
  }}
/>
          </div>
        </div>

      </div>

      {/* ================= BACK BUTTON ================= */}
      <div className="back-btn-container">
        <button
          className="back-btn"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>
      </div>

    </div>
  );
}
export default PollResults;
