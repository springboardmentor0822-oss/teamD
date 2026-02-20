import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function OfficialRegister() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    officialEmail: "",
    departmentName: "",
    governmentId: "",
    designation: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const isEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const e = {};
    if (!formData.fullName.trim()) e.fullName = "Full name is required";
    if (!isEmail(formData.officialEmail)) e.officialEmail = "Enter a valid official email";
    if (!formData.departmentName.trim()) e.departmentName = "Department is required";
    if (!formData.governmentId.trim()) e.governmentId = "Government ID is required";
    if (!formData.designation.trim()) e.designation = "Designation is required";
    if (formData.password.length < 6) e.password = "Minimum 6 characters";
    if (formData.password !== formData.confirmPassword)
      e.confirmPassword = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (evt) => {
    evt.preventDefault();
    if (!validate()) return;
    alert("Official registration successful");
    navigate("/login/official");
  };

  return (
    <div className="auth-container">
      <div className="auth-left">
        <h1>CIVIX</h1>
        <p>
          A digital platform for civic participation, transparency,
          and public governance.
        </p>
        <ul className="left-points">
          <li>✔ Raise & sign petitions</li>
          <li>✔ Participate in public polls</li>
          <li>✔ Transparent governance</li>
        </ul>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <h2>Official Register</h2>
          <div className="role-toggle" style={{ marginBottom: 12 }}>
            <button
              type="button"
              className="role-btn"
              onClick={() => navigate("/register/citizen")}
            >
              Citizen
            </button>
            <button
              type="button"
              className="role-btn active"
              onClick={() => navigate("/register/official")}
            >
              Public Official
            </button>
          </div>
          <form onSubmit={handleSubmit} noValidate>
            <div className="input-group">
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
              />
            </div>
            {errors.fullName && <small>{errors.fullName}</small>}

            <div className="input-group">
              <input
                type="email"
                name="officialEmail"
                placeholder="Official Email"
                value={formData.officialEmail}
                onChange={handleChange}
              />
            </div>
            {errors.officialEmail && <small>{errors.officialEmail}</small>}

            <div className="input-group">
              <input
                type="text"
                name="departmentName"
                placeholder="Department Name"
                value={formData.departmentName}
                onChange={handleChange}
              />
            </div>
            {errors.departmentName && <small>{errors.departmentName}</small>}

            <div className="input-group">
              <input
                type="text"
                name="governmentId"
                placeholder="Government ID"
                value={formData.governmentId}
                onChange={handleChange}
              />
            </div>
            {errors.governmentId && <small>{errors.governmentId}</small>}

            <div className="input-group">
              <input
                type="text"
                name="designation"
                placeholder="Designation"
                value={formData.designation}
                onChange={handleChange}
              />
            </div>
            {errors.designation && <small>{errors.designation}</small>}

            <div className="input-group">
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
              />
            </div>
            {errors.password && <small>{errors.password}</small>}

            <div className="input-group">
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>
            {errors.confirmPassword && <small>{errors.confirmPassword}</small>}

            <button type="submit" className="auth-btn">
              Register
            </button>
          </form>
          <p className="switch-role" onClick={() => navigate("/login/official")}>
            Already have an account? <span>Sign in</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default OfficialRegister;
