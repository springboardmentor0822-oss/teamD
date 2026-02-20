import React, { useMemo, useState, useCallback } from "react";
import "../styles/petition.css";
import PetitionCard from "../components/PetitionCard";
import PetitionFilter from "../components/PetitionFilter";
import {
  loadPetitions,
  signPetition,
  CATEGORIES,
  getUserSignedIds,
} from "../data/dummyPetitions";
import { useNavigate } from "react-router-dom";
import { FaPlus } from "react-icons/fa";

function PetitionList() {
  const navigate = useNavigate();
  const user =
    JSON.parse(localStorage.getItem("user")) || {
      firstName: "Shivani",
      lastName: "Bande",
      role: "Citizen",
    };
  const userName = `${user.firstName} ${user.lastName}`;

  const [filters, setFilters] = useState({
    location: "All",
    category: "All",
    status: "All",
    tab: "all",
  });

  const allPetitions = loadPetitions();
  const locations = useMemo(
    () => Array.from(new Set(allPetitions.map((p) => p.location))),
    [allPetitions]
  );

  const signedIds = useMemo(() => new Set(getUserSignedIds(userName)), [userName]);

  const filtered = useMemo(() => {
    let items = [...allPetitions];
    if (filters.tab === "mine") {
      items = items.filter((p) => p.createdBy === userName);
    } else if (filters.tab === "signed") {
      items = items.filter((p) => signedIds.has(p.id));
    }
    if (filters.location !== "All") {
      items = items.filter((p) => p.location === filters.location);
    }
    if (filters.category !== "All") {
      items = items.filter((p) => p.category === filters.category);
    }
    if (filters.status !== "All") {
      items = items.filter((p) => p.status === filters.status);
    }
    return items;
  }, [allPetitions, filters, signedIds, userName]);

  const handleSign = useCallback(
    (id) => {
      signPetition(id, userName);
      setFilters((f) => ({ ...f }));
    },
    [userName]
  );

  const handleView = (id) => navigate(`/petitions/${id}`);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Petitions</h1>
        <p>Browse, sign, and track petitions in your community.</p>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 12 }}>
        <button className="btn btn-primary" onClick={() => navigate("/petitions/new")}>
          <FaPlus />&nbsp;Create Petition
        </button>
      </div>

      <PetitionFilter
        filters={filters}
        onChange={setFilters}
        categories={CATEGORIES}
        locations={locations}
        onTabChange={(tab) => setFilters((f) => ({ ...f, tab }))}
      />

      <div className="petition-grid">
        {filtered.map((petition) => (
          <PetitionCard
            key={petition.id}
            petition={petition}
            signed={signedIds.has(petition.id)}
            onSign={handleSign}
            onView={handleView}
          />
        ))}
        {filtered.length === 0 && (
          <div className="form-card" style={{ gridColumn: "1 / -1", textAlign: "center" }}>
            No petitions match the current filters.
          </div>
        )}
      </div>
    </div>
  );
}

export default PetitionList;
