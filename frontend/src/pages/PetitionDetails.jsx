import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/petition.css";

function PetitionDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [petition, setPetition] = useState(null);
  const [signatures, setSignatures] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?._id;

 useEffect(() => {
  const fetchPetition = async () => {
    try {
      // fetch single petition
      const res = await fetch(`http://localhost:5000/api/petitions/${id}`);
      const data = await res.json();

      if (!res.ok) {
        setPetition(null);
        setLoading(false);
        return;
      }

      setPetition(data);

      // fetch signatures
      const sigRes = await fetch(
        `http://localhost:5000/api/petitions/${id}/signatures`
      );
      const sigData = await sigRes.json();

      setSignatures(sigData || []);
      setLoading(false);
    } catch (err) {
      console.error("Error loading petition:", err);
      setLoading(false);
    }
  };

  fetchPetition();
}, [id]);
const handleSign = async () => {
  if (!userId) {
    alert("Please login first");
    return;
  }

  // Prevent creator from signing their own petition
  if (petition.creator_id?._id === userId) {
    alert("You cannot sign your own petition");
    return;
  }

  try {
    const res = await fetch(
      `http://localhost:5000/api/petitions/${id}/sign`,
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

    const sigRes = await fetch(
      `http://localhost:5000/api/petitions/${id}/signatures`
    );
    const sigData = await sigRes.json();

    setSignatures(sigData || []);

    alert("Signed successfully!");
  } catch (error) {
    console.error("Sign error:", error);
  }
};


/* ⭐ ADD DELETE FUNCTION HERE */
const handleDelete = async () => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this petition?"
  );

  if (!confirmDelete) return;

  try {
    const res = await fetch(
      `http://localhost:5000/api/petitions/${id}`,
      {
        method: "DELETE",
      }
    );

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Error deleting petition");
      return;
    }

    alert("Petition deleted successfully");
    navigate("/dashboard/petitions");
  } catch (error) {
    console.error("Delete error:", error);
  }
};

  if (loading) return <div>Loading...</div>;

  if (!petition) {
    return (
      <div className="page-container">
        <div className="form-card">
          <h2>Petition Not Found</h2>
          <button
            className="btn btn-outline"
            onClick={() => navigate("/dashboard/petitions")}
          >
            Back to Petitions
          </button>
        </div>
      </div>
    );
  }

  const pct = Math.min(
    100,
    Math.round((signatures.length / (petition.goal || 100)) * 100)
  );

  const hasSigned = signatures.some(
    (s) => s.user_id === userId || s.user_id?._id === userId
  );

  const canSign =
  petition.status === "active" &&
  !hasSigned &&
  petition.creator_id?._id !== userId;

  return (
    <div className="page-container">
      <div className="form-card">
        <h2 style={{ marginTop: 0 }}>{petition.title}</h2>

        <div style={{ display: "flex", gap: 12, marginBottom: 10 }}>
          <span>{petition.category}</span>
          <span>•</span>
          <span>{petition.location}</span>
        </div>

        {/* Creator */}
        {petition.creator_id && (
  <p style={{ color: "#6b7280" }}>
    Created by: {petition.creator_id?.name}
  </p>
)}

<p style={{ color: "#4b5563" }}>{petition.description}</p>

{/* Message if the creator opens their own petition */}
{petition.creator_id?._id === userId && (
  <p style={{ color: "#ef4444", marginTop: 10 }}>
    You created this petition.
  </p>
)}

<div className="progress" style={{ marginTop: 8 }}>
  <div
    className="progress-bar"
    style={{ width: `${pct}%` }}
  />
</div>

        <div className="progress-text">
          {signatures.length} of {petition.goal || 100} signatures
        </div>

    <div style={{ display: "flex", gap: 8, marginTop: 15 }}>
  <button
    className="btn btn-outline"
    onClick={() => navigate("/dashboard/petitions")}
  >
    Back
  </button>

  <button
    className="btn btn-primary"
    onClick={handleSign}
    disabled={!canSign}
  >
    {hasSigned ? "Signed" : "Sign Petition"}
  </button>

  {/* Delete button visible only for creator */}
  {petition.creator_id?._id === userId && (
    <button
      className="btn btn-danger"
      onClick={handleDelete}
    >
      Delete Petition
    </button>
  )}
</div>

        {signatures.length > 0 && (
          <div style={{ marginTop: 20 }}>
            <h4>Signed by {signatures.length} user(s)</h4>

            <ul>
              {signatures.map((s, idx) => (
                <li key={idx}>
                  {s.user_id?.name || s.user_id || "Anonymous"}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default PetitionDetails;