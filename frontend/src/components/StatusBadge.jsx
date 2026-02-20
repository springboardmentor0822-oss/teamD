import React from "react";
import PropTypes from "prop-types";

function StatusBadge({ status }) {
  const map = {
    Active: "status-badge active",
    Closed: "status-badge closed",
    "Under Review": "status-badge review",
  };
  const cls = map[status] || "status-badge";
  return <span className={cls}>{status}</span>;
}

StatusBadge.propTypes = {
  status: PropTypes.oneOf(["Active", "Closed", "Under Review"]).isRequired,
};

export default StatusBadge;

