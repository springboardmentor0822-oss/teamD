import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/petition.css";
import {
  getPetitionById,
  signPetition,
} from "../data/dummyPetitions";
import StatusBadge from "../components/StatusBadge";

function PetitionDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user =
    JSON.parse(localStorage.getItem("user")) || {
      firstName: "Shivani",
      lastName: "Bande",
    };
  const userName = `${user.firstName} ${user.lastName}`;

  const petition = getPetitionById(id);
  if (!petition) {
    return (
      <div className="page-container">
        <div className="form-card">
          <h2>Petition Not Found</h2>
          <p>The requested petition could not be found.</p>
          <button className="btn btn-outline" onClick={() => navigate("/petitions")}>
            Back to Petitions
          </button>
        </div>
      </div>
    );
  }

  const pct = Math.min(100, Math.round((petition.signatures / Math.max(1, petition.goal)) * 100));
  const canSign = petition.status === "Active" && petition.signatures < petition.goal;

  const handleSign = () => {
    signPetition(petition.id, userName);
    navigate(0);
  };

  return (
    <div className="page-container">
      <div className="form-card">
        <h2 style={{ marginTop: 0 }}>{petition.title}</h2>
        <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 8 }}>
          <StatusBadge status={petition.status} />
          <span>{petition.category}</span>
          <span>•</span>
          <span>{petition.location}</span>
        </div>
        <p style={{ color: "#4b5563" }}>{petition.description}</p>

        <div className="progress" style={{ marginTop: 8 }}>
          <div className="progress-bar" style={{ width: `${pct}%` }} />
        </div>
        <div className="progress-text">
          {petition.signatures} of {petition.goal} signatures
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          <button className="btn btn-outline" onClick={() => navigate("/petitions")}>
            Back
          </button>
          <button className="btn btn-primary" onClick={handleSign} disabled={!canSign}>
            Sign Petition
          </button>
        </div>
      </div>
    </div>
  );
}

export default PetitionDetails;
