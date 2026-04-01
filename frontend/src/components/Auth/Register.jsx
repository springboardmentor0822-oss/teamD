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
    department: "",
    employeeId: "",
    designation: "",
    officeLocation: "",
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!/^[6-9]\d{9}$/.test(formData.phone))
      newErrors.phone = "Enter a valid 10-digit phone number";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Enter a valid email address";
    if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    if (!formData.location.trim()) newErrors.location = "Location is required";

    if (formData.role === "official") {
      if (!formData.department?.trim()) newErrors.department = "Department is required";
      if (!formData.employeeId?.trim()) newErrors.employeeId = "Employee ID is required";
      if (!formData.designation?.trim()) newErrors.designation = "Designation is required";
      if (!formData.officeLocation?.trim())
        newErrors.officeLocation = "Office location is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const response = await fetch(`${backendURL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          password: formData.password,
          location: formData.location,
          role: formData.role,
          department: formData.department,
          employeeId: formData.employeeId,
          designation: formData.designation,
          officeLocation: formData.officeLocation,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setMessage(data.message || "Registration failed");
        return;
      }

      setMessage(data.message);
      alert(`Welcome ${formData.email}!\n${data.message}`);
      navigate("/login");
    } catch (error) {
      console.error(error);
      setMessage("Something went wrong. Try again.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-left">
        <h1>CIVIX</h1>
        <p className="tagline">Your voice matters. Register to participate.</p>
        <ul className="left-points">
          <li>✔ Raise and support public petitions</li>
          <li>✔ Vote in transparent civic polls</li>
          <li>✔ Track governance decisions</li>
        </ul>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <h2>Create Account</h2>
          {message && <p className="success">{message}</p>}

          <form onSubmit={handleSubmit}>
            {/* Full Name */}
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

            {/* Phone */}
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

            {/* Email */}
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

            {/* Password */}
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

            {/* Confirm Password */}
            <div className="input-group">
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              {errors.confirmPassword && <small>{errors.confirmPassword}</small>}
            </div>

            {/* Location */}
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

            <div className="input-group">
  <label className="input-label">Role</label>

  <select
    name="role"
    className="role-select"
    value={formData.role}
    onChange={handleChange}
  >
    <option value="citizen">Citizen</option>
    <option value="official">Official</option>
  </select>
</div>
            {/* Official Fields */}
            {formData.role === "official" && (
              <>
                <div className="input-group">
                  <input
                    type="text"
                    name="department"
                    placeholder="Department Name"
                    value={formData.department}
                    onChange={handleChange}
                  />
                  {errors.department && <small>{errors.department}</small>}
                </div>

                <div className="input-group">
                  <input
                    type="text"
                    name="employeeId"
                    placeholder="Employee ID"
                    value={formData.employeeId}
                    onChange={handleChange}
                  />
                  {errors.employeeId && <small>{errors.employeeId}</small>}
                </div>

                <div className="input-group">
                  <input
                    type="text"
                    name="designation"
                    placeholder="Designation"
                    value={formData.designation}
                    onChange={handleChange}
                  />
                  {errors.designation && <small>{errors.designation}</small>}
                </div>

                <div className="input-group">
                  <input
                    type="text"
                    name="officeLocation"
                    placeholder="Office Location"
                    value={formData.officeLocation}
                    onChange={handleChange}
                  />
                  {errors.officeLocation && <small>{errors.officeLocation}</small>}
                </div>
              </>
            )}

            <button type="submit" className="auth-btn">
              Register
            </button>
          </form>

         <p className="switch-auth">
  Already have an account?{" "}
  <span onClick={() => navigate("/")}>
    Login
  </span>
</p>
        </div>
      </div>
    </div>
  );
};

export default Register;