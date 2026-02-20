import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/petition.css";
import { addPetition, CATEGORIES } from "../data/dummyPetitions";

function CreatePetition() {
  const navigate = useNavigate();
  const currentUser =
    JSON.parse(localStorage.getItem("user")) || {
      firstName: "Shivani",
      lastName: "Bande",
    };
  const createdBy = `${currentUser.firstName} ${currentUser.lastName}`;

  const [form, setForm] = useState({
    title: "",
    category: "",
    location: "",
    goal: "",
    description: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.category) e.category = "Please select a category";
    if (!form.location.trim()) e.location = "Location is required";
    if (!String(form.goal).trim() || Number(form.goal) <= 0)
      e.goal = "Enter a valid signature goal";
    if (!form.description.trim()) e.description = "Description is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    addPetition({
      title: form.title.trim(),
      category: form.category,
      location: form.location.trim(),
      goal: Number(form.goal),
      signatures: 0,
      description: form.description.trim(),
      status: "Active",
      createdBy,
    });
    navigate("/petitions");
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Create a New Petition</h1>
        <p>Complete the form below to create a petition in your community.</p>
      </div>

      <form className="form-card" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label>Petition Title</label>
          <input
            name="title"
            type="text"
            value={form.title}
            onChange={handleChange}
            placeholder="Give your petition a clear, specific title"
          />
          <div className="helper-text">
            Choose a title that clearly states what change you want to see.
          </div>
          {errors.title && <div className="error-text">{errors.title}</div>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option value="">Select a category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {errors.category && (
              <div className="error-text">{errors.category}</div>
            )}
          </div>

          <div className="form-group">
            <label>Location</label>
            <input
              name="location"
              type="text"
              value={form.location}
              onChange={handleChange}
              placeholder="The area this petition concerns (e.g., Portland, OR)"
            />
            {errors.location && (
              <div className="error-text">{errors.location}</div>
            )}
          </div>
        </div>

        <div className="form-group">
          <label>Signature Goal</label>
          <input
            name="goal"
            type="number"
            min="1"
            value={form.goal}
            onChange={handleChange}
            placeholder="100"
          />
          <div className="helper-text">
            How many signatures are you aiming to collect?
          </div>
          {errors.goal && <div className="error-text">{errors.goal}</div>}
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            rows="6"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe the issue and the change you’d like to see..."
          />
          <div className="helper-text">
            Clearly explain the issue, why it matters, and what specific action
            you’re requesting.
          </div>
          {errors.description && (
            <div className="error-text">{errors.description}</div>
          )}
        </div>

        <div className="info-box">
          <strong>Important Information</strong>
          <div>
            By submitting this petition, you acknowledge that the content is
            factual to the best of your knowledge and does not contain
            misleading information. Civix reserves the right to remove petitions
            that violate our community guidelines.
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
          <button className="btn btn-outline" type="button" onClick={() => navigate("/petitions")}>
            Cancel
          </button>
          <button className="btn btn-primary" type="submit">
            Create Petition
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreatePetition;

