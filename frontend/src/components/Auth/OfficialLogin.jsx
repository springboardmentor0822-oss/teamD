import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";
import { setAuthUser } from "../../utils/auth";

function OfficialLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    governmentId: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotStep, setForgotStep] = useState(1);
  const [otp, setOtp] = useState("");
  const [forgotData, setForgotData] = useState({
    phone: "",
    otpInput: "",
    newPassword: "",
    confirmNewPassword: "",
  });
  const [forgotError, setForgotError] = useState("");

  const isEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  const isMobile = (val) => /^[6-9]\d{9}$/.test(val);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const e = {};
    if (!isEmail(formData.email)) {
      e.email = "Enter a valid official email";
    }
    if (!formData.governmentId.trim()) {
      e.governmentId = "Government ID is required";
    }
    if (formData.password.length < 6) {
      e.password = "Password must be at least 6 characters";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (evt) => {
    evt.preventDefault();
    if (!validate()) return;
    setAuthUser({
      role: "official",
      fullName: "Official User",
      email: formData.email,
      governmentId: formData.governmentId,
    });
    alert("Logged in as Official");
    navigate("/dashboard");
  };

  const handleForgotChange = (e) => {
    setForgotData({ ...forgotData, [e.target.name]: e.target.value });
  };

  const handleSendOtp = () => {
    if (!isMobile(forgotData.phone)) {
      setForgotError("Enter a valid 10-digit mobile");
      return;
    }
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setOtp(code);
    setForgotError("");
    alert(`Your OTP is: ${code}`);
    setForgotStep(2);
  };

  const handleVerifyOtp = () => {
    if (forgotData.otpInput !== otp) {
      setForgotError("Invalid OTP");
      return;
    }
    setForgotError("");
    setForgotStep(3);
  };

  const handleResetPassword = () => {
    if (forgotData.newPassword.length < 6) {
      setForgotError("Password must be at least 6 characters");
      return;
    }
    if (forgotData.newPassword !== forgotData.confirmNewPassword) {
      setForgotError("Passwords do not match");
      return;
    }
    alert("Password reset successful");
    setForgotMode(false);
    setForgotStep(1);
    setForgotData({ phone: "", otpInput: "", newPassword: "", confirmNewPassword: "" });
    setOtp("");
    setForgotError("");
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
          <h2>{forgotMode ? "Forgot Password" : "Official Login"}</h2>
          <div className="role-toggle" style={{ marginBottom: 12 }}>
            <button
              type="button"
              className="role-btn"
              onClick={() => navigate("/login/citizen")}
            >
              Citizen
            </button>
            <button
              type="button"
              className="role-btn active"
              onClick={() => navigate("/login/official")}
            >
              Public Official
            </button>
          </div>
          {!forgotMode ? (
            <>
              <form onSubmit={handleSubmit} noValidate>
                <div className="input-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Official Email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                {errors.email && <small>{errors.email}</small>}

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
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                  />
                </div>
                {errors.password && <small>{errors.password}</small>}

                <p
                  className="switch-role"
                  onClick={() => {
                    setForgotMode(true);
                    setForgotStep(1);
                    setForgotError("");
                  }}
                >
                  <span>Forgot Password?</span>
                </p>

                <button type="submit" className="auth-btn">
                  Login as Official
                </button>
              </form>
              <p className="switch-role" onClick={() => navigate("/register/official")}>
                Don’t have an account? <span>Create one</span>
              </p>
            </>
          ) : (
            <>
              {forgotStep === 1 && (
                <>
                  <div className="input-group">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Mobile Number"
                      value={forgotData.phone}
                      onChange={handleForgotChange}
                    />
                  </div>
                  {forgotError && <small>{forgotError}</small>}
                  <button type="button" className="auth-btn" onClick={handleSendOtp}>
                    Send OTP
                  </button>
                </>
              )}
              {forgotStep === 2 && (
                <>
                  <div className="input-group">
                    <input
                      type="text"
                      name="otpInput"
                      placeholder="Enter OTP"
                      value={forgotData.otpInput}
                      onChange={handleForgotChange}
                    />
                  </div>
                  {forgotError && <small>{forgotError}</small>}
                  <button type="button" className="auth-btn" onClick={handleVerifyOtp}>
                    Verify OTP
                  </button>
                </>
              )}
              {forgotStep === 3 && (
                <>
                  <div className="input-group">
                    <input
                      type="password"
                      name="newPassword"
                      placeholder="New Password"
                      value={forgotData.newPassword}
                      onChange={handleForgotChange}
                    />
                  </div>
                  <div className="input-group">
                    <input
                      type="password"
                      name="confirmNewPassword"
                      placeholder="Confirm Password"
                      value={forgotData.confirmNewPassword}
                      onChange={handleForgotChange}
                    />
                  </div>
                  {forgotError && <small>{forgotError}</small>}
                  <button type="button" className="auth-btn" onClick={handleResetPassword}>
                    Reset Password
                  </button>
                </>
              )}
              <p
                className="switch-role"
                onClick={() => {
                  setForgotMode(false);
                  setForgotStep(1);
                  setForgotError("");
                }}
              >
                <span>Back to Login</span>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default OfficialLogin;
