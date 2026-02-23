import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

const backendURL = "http://localhost:5000";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
    location: "",
    role: "citizen",
  });

  const [errors, setErrors] = useState({});

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Validation
  const validate = () => {
    let newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!formData.location.trim()) {
      newErrors.location = "Location is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ UPDATED SUBMIT LOGIC
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const response = await fetch(
        `${backendURL}/api/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fullName: formData.fullName,
            phoneNumber: formData.phone,
            email: formData.email,
            password: formData.password,
            location: formData.location,
            role: formData.role,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Registration failed");
        return;
      }

      alert("Registration Successful!");

      // Redirect to login page
      navigate("/");
    } catch (error) {
      console.error("Registration error:", error);
      alert("Something went wrong. Try again.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-left">
        <h1>CIVIX</h1>

        <p className="tagline">
          Your voice matters. Register to participate.
        </p>

        <ul className="left-points">
          <li>✔ Raise and support public petitions</li>
          <li>✔ Vote in transparent civic polls</li>
          <li>✔ Track governance decisions</li>
        </ul>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <h2>Create Account</h2>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
              />
              {errors.fullName && <small>{errors.fullName}</small>}
            </div>

            <div className="input-group">
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
              />
              {errors.phone && <small>{errors.phone}</small>}
            </div>

            <div className="input-group">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <small>{errors.email}</small>}
            </div>

            <div className="input-group">
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
              />
              {errors.password && <small>{errors.password}</small>}
            </div>

            <div className="input-group">
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              {errors.confirmPassword && (
                <small>{errors.confirmPassword}</small>
              )}
            </div>

            <div className="input-group">
              <input
                type="text"
                name="location"
                placeholder="Enter Your Location"
                value={formData.location}
                onChange={handleChange}
              />
              {errors.location && <small>{errors.location}</small>}
            </div>

            <p className="role-label">I am registering as:</p>

            <div className="role-toggle">
              <button
                type="button"
                className={`role-btn ${
                  formData.role === "citizen" ? "active" : ""
                }`}
                onClick={() =>
                  setFormData({ ...formData, role: "citizen" })
                }
              >
                Citizen
              </button>

              <button
                type="button"
                className={`role-btn ${
                  formData.role === "official" ? "active" : ""
                }`}
                onClick={() =>
                  setFormData({ ...formData, role: "official" })
                }
              >
                Public Official
              </button>
            </div>

            <button type="submit" className="auth-btn">
              Register
            </button>
          </form>

          <p className="switch-role">
            Already have an account?{" "}
            <span onClick={() => navigate("/")}>Sign in</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;