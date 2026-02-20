import React from "react";
import PropTypes from "prop-types";
import StatusBadge from "./StatusBadge";

function PetitionCard({ petition, signed, onSign, onView }) {
  const { id, title, description, signatures, goal, status } = petition;
  const pct = Math.min(100, Math.round((signatures / Math.max(1, goal)) * 100));
  const canSign = status === "Active" && signatures < goal && !signed;

  return (
    <div className="petition-card">
      <div className="petition-card-header">
        <h4 title={title}>{title}</h4>
        <StatusBadge status={status} />
      </div>

      <p className="petition-card-desc" title={description}>
        {description}
      </p>

      <div className="progress">
        <div className="progress-bar" style={{ width: `${pct}%` }} />
      </div>
      <div className="progress-text">
        {signatures} of {goal} signatures
      </div>

      <div className="petition-card-actions">
        <button className="btn btn-outline" onClick={() => onView(id)}>
          View Details
        </button>
        <button
          className="btn btn-primary"
          onClick={() => canSign && onSign(id)}
          disabled={!canSign}
        >
          {signed ? "Signed" : "Sign Petition"}
        </button>
      </div>
    </div>
  );
}

PetitionCard.propTypes = {
  petition: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    location: PropTypes.string.isRequired,
    signatures: PropTypes.number.isRequired,
    goal: PropTypes.number.isRequired,
    status: PropTypes.oneOf(["Active", "Closed", "Under Review"]).isRequired,
    createdBy: PropTypes.string.isRequired,
  }).isRequired,
  signed: PropTypes.bool,
  onSign: PropTypes.func.isRequired,
  onView: PropTypes.func.isRequired,
};

export default PetitionCard;
