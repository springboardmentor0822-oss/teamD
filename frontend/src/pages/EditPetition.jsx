import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/editPetition.css";

function EditPetition() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [petition, setPetition] = useState({
    title: "",
    category: "",
    location: "",
    description: "",
    goal: ""
  });

  useEffect(() => {
    fetch(`http://localhost:5000/api/petitions/${id}`)
      .then(res => res.json())
      .then(data => setPetition(data))
      .catch(err => console.error(err));
  }, [id]);

  const handleChange = (e) => {
    setPetition({
      ...petition,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch(`http://localhost:5000/api/petitions/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(petition)
    });

    alert("Petition updated successfully");
    navigate("/dashboard/petitions");
  };

  return (
    <div className="edit-page">

      <h2 className="edit-title">Edit Petition</h2>

      <form className="edit-form" onSubmit={handleSubmit}>

        <div className="form-grid">

          <div>
            <label>Title</label>
            <input
              type="text"
              name="title"
              value={petition.title}
              onChange={handleChange}
            />
          </div>

          <div>
            <label>Category</label>
            <input
              type="text"
              name="category"
              value={petition.category}
              onChange={handleChange}
            />
          </div>

          <div>
            <label>Location</label>
            <input
              type="text"
              name="location"
              value={petition.location}
              onChange={handleChange}
            />
          </div>

          <div>
            <label>Goal</label>
            <input
              type="number"
              name="goal"
              value={petition.goal}
              onChange={handleChange}
            />
          </div>

          <div className="full-width">
            <label>Description</label>
            <textarea
              name="description"
              value={petition.description}
              onChange={handleChange}
            />
          </div>

        </div>

        <div className="form-buttons">
          <button className="btn-primary">Update Petition</button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate("/dashboard/petitions")}
          >
            Cancel
          </button>
        </div>

      </form>

    </div>
  );
}

export default EditPetition;