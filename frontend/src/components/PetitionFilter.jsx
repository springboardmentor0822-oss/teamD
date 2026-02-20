import React from "react";
import PropTypes from "prop-types";

function PetitionFilter({
  filters,
  onChange,
  categories = [],
  locations = [],
  onTabChange,
}) {
  const tabs = [
    { key: "all", label: "All Petitions" },
    { key: "mine", label: "My Petitions" },
    { key: "signed", label: "Signed by Me" },
  ];

  const handleSelect = (key, value) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="petition-filter">
      <div className="tabs">
        {tabs.map((t) => (
          <button
            key={t.key}
            className={`tab-btn ${filters.tab === t.key ? "active" : ""}`}
            onClick={() => onTabChange(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="controls">
        <div className="control">
          <label>Location</label>
          <select
            value={filters.location}
            onChange={(e) => handleSelect("location", e.target.value)}
          >
            <option value="All">All Locations</option>
            {locations.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>

        <div className="control">
          <label>Category</label>
          <select
            value={filters.category}
            onChange={(e) => handleSelect("category", e.target.value)}
          >
            <option value="All">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="control">
          <label>Status</label>
          <select
            value={filters.status}
            onChange={(e) => handleSelect("status", e.target.value)}
          >
            <option value="All">All</option>
            <option value="Active">Active</option>
            <option value="Closed">Closed</option>
            <option value="Under Review">Under Review</option>
          </select>
        </div>
      </div>
    </div>
  );
}

PetitionFilter.propTypes = {
  filters: PropTypes.shape({
    location: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
    tab: PropTypes.oneOf(["all", "mine", "signed"]).isRequired,
  }).isRequired,
  onChange: PropTypes.func.isRequired,
  categories: PropTypes.arrayOf(PropTypes.string),
  locations: PropTypes.arrayOf(PropTypes.string),
  onTabChange: PropTypes.func.isRequired,
};

export default PetitionFilter;

