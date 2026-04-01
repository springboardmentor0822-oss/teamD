import React, { useMemo } from "react";
import PropTypes from "prop-types";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { pollTotals } from "../../data/polls";

const COLORS = ["#4f46e5", "#10b981", "#f59e0b", "#ef4444", "#3b82f6", "#6366f1"];

function PollCard({ poll, votedOptionId, onVote }) {
  const { total, breakdown } = useMemo(() => pollTotals(poll), [poll]);

  return (
    <div className="form-card">
      <h3 style={{ marginTop: 0 }}>{poll.question}</h3>
      {poll.description && <p style={{ color: "#4b5563" }}>{poll.description}</p>}
      <div style={{ display: "flex", gap: 16, alignItems: "stretch", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 260px", minWidth: 240 }}>
          {poll.options.map((opt, idx) => {
            const disabled = !!votedOptionId || poll.status === "Closed";
            const isSelected = votedOptionId === opt.id;
            const label = votedOptionId
              ? `${opt.text} — ${breakdown[idx]?.pct || 0}%`
              : opt.text;
            const accent = COLORS[idx % COLORS.length];
            return (
              <button
                key={opt.id}
                className={`btn ${isSelected ? "btn-primary selected" : "btn-outline option-btn"}`}
                style={{
                  width: "100%",
                  marginBottom: 8,
                  justifyContent: "space-between",
                  display: "flex",
                  borderLeft: `6px solid ${accent}`,
                }}
                onClick={() => !disabled && onVote(opt.id)}
                disabled={disabled}
                title={opt.text}
                aria-pressed={isSelected}
              >
                <span>{label}</span>
                <span>{opt.votes}</span>
              </button>
            );
          })}
          <div className="helper-text" style={{ marginTop: 4 }}>
            {poll.status === "Closed"
              ? "Poll is closed"
              : votedOptionId
              ? "Thank you for voting"
              : "Select an option to vote"}
          </div>
        </div>
        <div style={{ flex: "1 1 260px", minWidth: 240, height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={breakdown.map((b) => ({ name: b.text, value: b.votes }))}
                innerRadius={50}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {breakdown.map((entry, index) => (
                  <Cell key={entry.id} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="progress-text" style={{ textAlign: "center" }}>
            Total votes: {total}
          </div>
        </div>
      </div>
      <div style={{ marginTop: 8, color: "#6b7280" }}>
        <div><strong>Status:</strong> {poll.status}</div>
        <div><strong>Location:</strong> {poll.location}</div>
        <div>
          <strong>Closes:</strong>{" "}
          {poll.closeDate ? new Date(poll.closeDate).toLocaleString() : "—"}
        </div>
      </div>
    </div>
  );
}

PollCard.propTypes = {
  poll: PropTypes.shape({
    id: PropTypes.number.isRequired,
    question: PropTypes.string.isRequired,
    description: PropTypes.string,
    options: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.string.isRequired,
        text: PropTypes.string.isRequired,
        votes: PropTypes.number,
      })
    ).isRequired,
    location: PropTypes.string,
    status: PropTypes.oneOf(["Active", "Closed"]).isRequired,
    closeDate: PropTypes.string,
  }).isRequired,
  votedOptionId: PropTypes.string,
  onVote: PropTypes.func.isRequired,
};

export default PollCard;
