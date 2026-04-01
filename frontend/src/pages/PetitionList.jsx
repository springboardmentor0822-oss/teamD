
import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "./PetitionList.css";

const PetitionList = () => {
  const [petitions, setPetitions] = useState([]);
  const [prevStatuses, setPrevStatuses] = useState({});
  const [notification, setNotification] = useState("");

  const [filters, setFilters] = useState({
    category: "",
    location: "",
    status: "",
  });
const [openResponseId, setOpenResponseId] = useState(null);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?._id;

  // 🔔 NOTIFICATION FUNCTION
  const showNotification = (petition) => {
    let message = "";

    if (petition.status === "approved") {
      message = "✅ Your petition was approved!";
    } else if (petition.status === "rejected") {
      message = "❌ Your petition was rejected";
    } else {
      message = "ℹ️ Petition status updated";
    }

    setNotification(message);

    setTimeout(() => {
      setNotification("");
    }, 4000);
  };

  // ✅ FETCH PETITIONS
 const fetchPetitions = async () => {
  try {
    const activeFilters = Object.fromEntries(
      Object.entries(filters).filter(([_, value]) => value)
    );

    const query = new URLSearchParams(activeFilters).toString();

    console.log("API CALL:", query); // 🔍 debug

    const res = await fetch(
      `http://localhost:5000/api/petitions?${query}`
    );

    const data = await res.json();

    const petitionsWithSignatures = await Promise.all(
      data.map(async (p) => {
        const sigRes = await fetch(
          `http://localhost:5000/api/petitions/${p._id}/signatures`
        );
        const signatures = await sigRes.json();

        return {
          ...p,
          signatures: signatures || [],
          totalSignatures: p.goal || 100,
          signed: userId
            ? signatures.some((s) => s.user_id === userId)
            : false,
        };
      })
    );

    setPetitions(petitionsWithSignatures);

  } catch (error) {
    console.error("Error fetching petitions:", error);
  }
};
useEffect(() => {
  fetchPetitions();
}, [filters]);



  // ✅ SIGN FUNCTION
  const handleSign = async (petitionId) => {
    try {
      if (!userId) {
        alert("Please login first");
        return;
      }

      const res = await fetch(
        `http://localhost:5000/api/petitions/${petitionId}/sign`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ user_id: userId }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Error signing petition");
        return;
      }

      alert("Signed successfully!");
      fetchPetitions();
    } catch (error) {
      console.error("Sign error:", error);
    }
  };

  // ✅ STATUS LABEL
  const getStatusLabel = (status) => {
    if (status === "approved") return "✅ Approved";
    if (status === "rejected") return "❌ Rejected";
    if (status === "under_review") return "⏳ Under Review";
    if (status === "active") return "🚀 Active";
    return status;
  };

  return (
    <div className="petition-container">

      {/* 🔔 NOTIFICATION UI */}
      {notification && (
        <div className="notification">
          {notification}
        </div>
      )}

      <h2>All Petitions</h2>

      {/* ===== FILTERS ===== */}
      <div className="filters">
        <input
          placeholder="Category"
          value={filters.category}
          onChange={(e) =>
            setFilters({ ...filters, category: e.target.value })
          }
        />

        <input
          placeholder="Location"
          value={filters.location}
          onChange={(e) =>
            setFilters({ ...filters, location: e.target.value })
          }
        />

        <select
          value={filters.status}
          onChange={(e) =>
            setFilters({ ...filters, status: e.target.value })
          }
        >
          <option value="">All</option>
          <option value="active">Active</option>
          <option value="under_review">Under Review</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {/* ===== PETITION GRID ===== */}
      <div className="petition-grid">
        {petitions.map((p) => {
          const pct = Math.min(
            100,
            Math.round(
              (p.signatures.length / (p.totalSignatures || 1)) * 100
            )
          );

          return (
            <div key={p._id} className="petition-card">

              <div className="petition-header">
                <h3>{p.title}</h3>

                <span
                  className={`status-badge status-${p.status.replace(
                    "_",
                    "-"
                  )}`}
                >
                  {getStatusLabel(p.status)}
                </span>
              </div>

              <p className="petition-description">{p.description}</p>

             
              <div className="signature-bar">
                <div
                  className="signature-fill"
                  style={{ width: `${pct}%` }}
                />
              </div>

              <p className="signature-text">
                {p.signatures.length} of {p.totalSignatures} signatures
              </p>

              <div className="petition-buttons">
                <button
                  onClick={() =>
                    navigate(`/dashboard/petitions/${p._id}`)
                  }
                >
                  View Details
                </button>

                <button
                  onClick={() => handleSign(p._id)}
                 disabled={
  p.signed ||
  !(p.status === "active" || p.status === "approved") ||
  p.creator_id?._id === userId
}
                >
                  {p.creator_id?._id === userId
                    ? "Your Petition"
                    : p.signed
                    ? "Signed"
                    : "Sign Petition"}
                </button>

                <button
                  className="edit-btn"
                  onClick={() =>
                    navigate(`/dashboard/petitions/edit/${p._id}`)
                  }
                >
                  Edit
                </button>
                <button
  className="response-btn"
  onClick={() =>
    setOpenResponseId(openResponseId === p._id ? null : p._id)
  }
>
  {openResponseId === p._id ? "Hide Response" : "View Response"}
</button>

{openResponseId === p._id && (
  <div className="response-box">
    <h4>Official Response</h4>

    {p.response ? (
      <>
        <p className="response-text">{p.response}</p>

        <small className="response-meta">
          — {p.respondedBy?.name} •{" "}
          {new Date(p.respondedAt).toLocaleString()}
        </small>
      </>
    ) : (
      <p className="no-response">No official response yet</p>
    )}
  </div>
)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PetitionList;