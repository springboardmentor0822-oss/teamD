import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

const backendURL = "http://localhost:5000";

const Login = () => {
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState(null);
  const [loginMethod, setLoginMethod] = useState("email");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    phone: "",
    otp: "",
  });

  const [errors, setErrors] = useState({});
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    if (loginMethod === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = "Enter a valid email address";
      }
      if (formData.password.length < 6) {
        newErrors.password = "Password must be at least 6 characters";
      }
    }

    if (loginMethod === "otp") {
      if (!/^[6-9]\d{9}$/.test(formData.phone)) {
        newErrors.phone = "Enter valid 10-digit mobile number";
      }
      if (otpSent && formData.otp.length !== 6) {
        newErrors.otp = "OTP must be 6 digits";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ================= SEND OTP (Backend Connected) =================
  const handleSendOtp = async () => {
    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      setErrors({ phone: "Enter valid mobile number" });
      return;
    }

    try {
      setLoading(true);
      setErrors({});

      const response = await fetch(
        `${backendURL}/api/auth/login/otp/send`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            phoneNumber: formData.phone,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setErrors({ phone: data.message || "Failed to send OTP" });
        return;
      }

      setOtpSent(true);
      alert("OTP sent successfully: "+data.otp);
    } catch (error) {
      console.error("OTP Send Error:", error);
      alert("Server error while sending OTP");
    } finally {
      setLoading(false);
    }
  };

  // ================= LOGIN SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setLoading(true);
      setErrors({});

      // ================= EMAIL LOGIN =================
      if (loginMethod === "email") {
        const response = await fetch(
          `${backendURL}/api/auth/login/email`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email: formData.email,
              password: formData.password,
            }),
          }
        );

        const data = await response.json();

        if (!response.ok) {
          alert(data.message || "Login failed");
          return;
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem(
          "user",
          JSON.stringify({
            fullName: data.user?.fullName || "User",
            role: data.user?.role || selectedRole,
          })
        );

        alert("Login successful");
        navigate("/dashboard");
      }

      // ================= OTP VERIFY =================
      if (loginMethod === "otp") {
        const response = await fetch(
          `${backendURL}/api/auth/login/otp/verify`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              phoneNumber: formData.phone,
              otp: formData.otp,
            }),
          }
        );

        const data = await response.json();

        if (!response.ok) {
          setErrors({ otp: data.message || "Invalid OTP" });
          return;
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem(
          "user",
          JSON.stringify({
            fullName: data.user?.fullName || "User",
            role: data.user?.role || selectedRole,
          })
        );

        alert("OTP Login successful");
        navigate("/dashboard");
      }
    } catch (error) {
      console.error("Login Error:", error);
      alert("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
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
        {!selectedRole ? (
          <div className="role-card">
            <h2>Select Your Role</h2>
            <p className="role-subtitle">
              Choose how you want to use CIVIX
            </p>

            <div className="role-options">
              <div
                className="role-box citizen"
                onClick={() => setSelectedRole("citizen")}
              >
                <h3>Citizen</h3>
                <p>Raise petitions, vote in polls</p>
              </div>

              <div
                className="role-box official"
                onClick={() => setSelectedRole("official")}
              >
                <h3>Public Official</h3>
                <p>Review petitions, publish reports</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="auth-card">
            <h2>
              {selectedRole === "citizen"
                ? "Citizen Login"
                : "Official Login"}
            </h2>

            <div className="role-toggle">
              <button
                type="button"
                className={`role-btn ${
                  loginMethod === "email" ? "active" : ""
                }`}
                onClick={() => {
                  setLoginMethod("email");
                  setOtpSent(false);
                  setErrors({});
                }}
              >
                Email
              </button>

              <button
                type="button"
                className={`role-btn ${
                  loginMethod === "otp" ? "active" : ""
                }`}
                onClick={() => {
                  setLoginMethod("otp");
                  setOtpSent(false);
                  setErrors({});
                }}
              >
                Mobile OTP
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {loginMethod === "email" && (
                <>
                  <div className="input-group">
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                  {errors.email && <small>{errors.email}</small>}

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
                </>
              )}

              {loginMethod === "otp" && (
                <>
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

                  {!otpSent ? (
                    <button
                      type="button"
                      className="auth-btn"
                      onClick={handleSendOtp}
                      disabled={loading}
                    >
                      {loading ? "Sending..." : "Send OTP"}
                    </button>
                  ) : (
                    <>
                      <div className="input-group">
                        <input
                          type="text"
                          name="otp"
                          placeholder="Enter OTP"
                          value={formData.otp}
                          onChange={handleChange}
                        />
                      </div>
                      {errors.otp && <small>{errors.otp}</small>}
                    </>
                  )}
                </>
              )}

              {(loginMethod === "email" || otpSent) && (
                <button
                  type="submit"
                  className="auth-btn"
                  disabled={loading}
                >
                  {loading ? "Processing..." : `Login as ${selectedRole}`}
                </button>
              )}
            </form>

            <p className="switch-role" onClick={() => setSelectedRole(null)}>
              ← Change role
            </p>

            <p className="switch-role" onClick={() => navigate("/register")}>
              Don’t have an account? <span>Create one</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;