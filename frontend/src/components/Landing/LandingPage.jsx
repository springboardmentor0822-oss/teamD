import React from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";
import civixLogo from "../../assets/civix-logo.jpeg";


function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">

      {/* Header */}
      <header className="landing-header">
        <div className="logo-section">
  <img 
    src={civixLogo} 
    alt="Civix Logo" 
    className="logo-image"
  />
  <span className="logo-text">CIVIX</span>
</div>


        <div className="nav-buttons">
          <button
            className="nav-btn login-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>

          <button
            className="nav-btn register-btn"
            onClick={() => navigate("/register")}
          >
            Register
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <h1>Empowering Digital Civic Engagement</h1>
        <p>
          CIVIX enables citizens to raise petitions, participate in public polls,
          and track governance transparency with accountability.
        </p>

        <button
          className="get-started-btn"
          onClick={() => navigate("/register")}
        >
          Get Started
        </button>
      </section>

      {/* Platform Highlights */}
      <section className="highlights-section">
        <h2>Platform Highlights</h2>

        <div className="highlights-container">

          <div className="highlight-card">
            <h3>Create Petitions</h3>
            <p>Raise and support community-driven initiatives easily.</p>
          </div>

          <div className="highlight-card">
            <h3>Geo-Tagged Issues</h3>
            <p>Target local governance concerns effectively.</p>
          </div>

          <div className="highlight-card">
            <h3>Public Polling</h3>
            <p>Participate in opinion polls and civic discussions.</p>
          </div>

          <div className="highlight-card">
            <h3>Transparent Reporting</h3>
            <p>Track responses from officials with accountability.</p>
          </div>

        </div>
      </section>

    
     {/* Footer */}
<footer className="landing-footer">
  <div className="footer-content">
    <h3>CIVIX</h3>
    <p>
      Digital Civic Engagement & Petition Platform empowering citizens
      to participate in governance and promote transparency.
    </p>

    <p className="footer-copy">
      © 2026 CIVIX. All rights reserved.
    </p>
  </div>
</footer>

    </div>
  );
}

export default LandingPage;
