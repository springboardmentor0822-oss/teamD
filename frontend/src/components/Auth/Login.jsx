import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

const backendURL = "http://localhost:5000";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "citizen",
  });

  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotMode, setForgotMode] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [resetData, setResetData] = useState({
    token: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [message, setMessage] = useState({ text: "", type: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleForgotChange = (e) => {
    setForgotEmail(e.target.value);
  };

  const handleResetChange = (e) => {
    setResetData({ ...resetData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage({ text: "", type: "" });

    try {
      const res = await fetch(`${backendURL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          role: formData.role,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage({ text: data.message || "Login failed", type: "error" });
        return;
      }

      setMessage({
        text: `Welcome ${data.user.email} to CIVIX!`,
        type: "success",
      });

      // Store login info
      localStorage.setItem("token", data.token);
localStorage.setItem("role", data.role);
localStorage.setItem("user", JSON.stringify(data.user));

      // ⭐ Redirect based on role
      if (data.role === "official") {
  navigate("/official-dashboard");
} else if (data.role === "citizen") {
  navigate("/dashboard");
} else if (data.role === "admin") {
  navigate("/admin/dashboard");
} else {
  navigate("/dashboard");
}

    } catch (err) {
      console.error(err);
      setMessage({ text: "Login failed. Try again.", type: "error" });
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setMessage({ text: "", type: "" });

    if (!forgotEmail) {
      setMessage({ text: "Enter your email", type: "error" });
      return;
    }

    try {
      const res = await fetch(`${backendURL}/api/auth/forgot-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: forgotEmail }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage({
          text: data.message || "Send reset token failed",
          type: "error",
        });
        return;
      }

      setMessage({
        text: `Reset token sent to your email!`,
        type: "success",
      });
      setOtpSent(true);

    } catch (err) {
      console.error(err);
      setMessage({ text: "Something went wrong", type: "error" });
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setMessage({ text: "", type: "" });

    if (resetData.newPassword !== resetData.confirmPassword) {
      setMessage({ text: "Passwords do not match", type: "error" });
      return;
    }

    try {
      const res = await fetch(`${backendURL}/api/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: forgotEmail,
          token: resetData.token,
          newPassword: resetData.newPassword
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage({ text: data.message || "Failed to reset password", type: "error" });
        return;
      }

      setMessage({ text: "Password reset successfully! Please login.", type: "success" });
      
      // Reset flow and go back to login after short delay
      setTimeout(() => {
        setForgotMode(false);
        setOtpSent(false);
        setForgotEmail("");
        setResetData({ token: "", newPassword: "", confirmPassword: "" });
        setMessage({ text: "", type: "" });
      }, 3000);

    } catch (err) {
      console.error(err);
      setMessage({ text: "Something went wrong", type: "error" });
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-left">
        <h1>CIVIX</h1>
        <p className="tagline">
          Your voice matters. Participate in civic actions.
        </p>
        <ul className="left-points">
          <li>✔ Raise and support public petitions</li>
          <li>✔ Vote in transparent civic polls</li>
          <li>✔ Track governance decisions</li>
        </ul>
      </div>

      <div className="auth-right">
        <div className="auth-card">

          {!forgotMode ? (
            <>
              <h2>Login</h2>

              <form onSubmit={handleLogin}>

                <div className="input-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <p className="role-label">Select Role:</p>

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
                    Official
                  </button>
                </div>

                <div className="forgot-link">
                  <span onClick={() => setForgotMode(true)}>
                    Forgot Password?
                  </span>
                </div>

                <button type="submit" className="auth-btn">
                  Login
                </button>

                <p className="switch-auth">
  Don’t have an account?{" "}
  <span onClick={() => navigate("/register")}>
    Sign Up
  </span>
</p>

              </form>

              {message.text && (
                <p className={message.type === "success" ? "success" : "error"}>
                  {message.text}
                </p>
              )}
            </>
          ) : (
            <>
              <h2>Forgot Password</h2>

              {!otpSent ? (
                <form onSubmit={handleForgotPassword}>
                  <div className="input-group">
                    <input
                      type="email"
                      placeholder="Enter your registered email"
                      value={forgotEmail}
                      onChange={handleForgotChange}
                      required
                    />
                  </div>

                  <button type="submit" className="auth-btn">
                    Send Reset Token
                  </button>

                  <p
                    style={{
                      marginTop: "10px",
                      cursor: "pointer",
                      color: "#2563eb",
                    }}
                    onClick={() => {
                      setForgotMode(false);
                      setMessage({ text: "", type: "" });
                    }}
                  >
                    Back to Login
                  </p>
                </form>
              ) : (
                <form onSubmit={handleResetPassword}>
                  <div className="input-group">
                    <input
                      type="text"
                      name="token"
                      placeholder="Enter OTP / Reset Token"
                      value={resetData.token}
                      onChange={handleResetChange}
                      required
                    />
                  </div>
                  <div className="input-group">
                    <input
                      type="password"
                      name="newPassword"
                      placeholder="New Password"
                      value={resetData.newPassword}
                      onChange={handleResetChange}
                      required
                    />
                  </div>
                  <div className="input-group">
                    <input
                      type="password"
                      name="confirmPassword"
                      placeholder="Confirm New Password"
                      value={resetData.confirmPassword}
                      onChange={handleResetChange}
                      required
                    />
                  </div>

                  <button type="submit" className="auth-btn">
                    Reset Password
                  </button>

                  <p
                    style={{
                      marginTop: "10px",
                      cursor: "pointer",
                      color: "#2563eb",
                    }}
                    onClick={() => {
                      setOtpSent(false);
                      setMessage({ text: "", type: "" });
                    }}
                  >
                    Change Email
                  </p>
                </form>
              )}

              {message.text && (
                <p className={message.type === "success" ? "success" : "error"}>
                  {message.text}
                </p>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
};

export default Login;