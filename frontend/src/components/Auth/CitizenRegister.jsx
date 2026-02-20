import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function CitizenRegister() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    state: "",
    district: "",
  });

  const [errors, setErrors] = useState({});

  const isEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  const isMobile = (val) => /^[6-9]\d{9}$/.test(val);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const e = {};
    if (!formData.fullName.trim()) e.fullName = "Full name is required";
    if (!isEmail(formData.email)) e.email = "Enter a valid email";
    if (!isMobile(formData.phone)) e.phone = "Enter a valid 10-digit mobile";
    if (formData.password.length < 6) e.password = "Minimum 6 characters";
    if (formData.password !== formData.confirmPassword)
      e.confirmPassword = "Passwords do not match";
    if (!formData.state.trim()) e.state = "State is required";
    if (!formData.district.trim()) e.district = "District is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (evt) => {
    evt.preventDefault();
    if (!validate()) return;
    alert("Citizen registration successful");
    navigate("/login/citizen");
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
          <h2>Citizen Register</h2>
          <div className="role-toggle" style={{ marginBottom: 12 }}>
            <button
              type="button"
              className="role-btn active"
              onClick={() => navigate("/register/citizen")}
            >
              Citizen
            </button>
            <button
              type="button"
              className="role-btn"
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
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            {errors.email && <small>{errors.email}</small>}

            <div className="input-group">
              <input
                type="tel"
                name="phone"
                placeholder="Mobile Number"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
            {errors.phone && <small>{errors.phone}</small>}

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

            <div className="input-group">
              <input
                type="text"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={handleChange}
              />
            </div>
            {errors.state && <small>{errors.state}</small>}

            <div className="input-group">
              <input
                type="text"
                name="district"
                placeholder="District"
                value={formData.district}
                onChange={handleChange}
              />
            </div>
            {errors.district && <small>{errors.district}</small>}

            <button type="submit" className="auth-btn">
              Register
            </button>
          </form>
          <p className="switch-role" onClick={() => navigate("/login/citizen")}>
            Already have an account? <span>Sign in</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default CitizenRegister;
