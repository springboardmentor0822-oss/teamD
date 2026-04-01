import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import LandingPage from "./components/Landing/LandingPage";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import Dashboard from "./components/Dashboard/Dashboard";

import PetitionList from "./pages/PetitionList";
import CreatePetition from "./pages/CreatePetition";
import PetitionDetails from "./pages/PetitionDetails";
import EditPetition from "./pages/EditPetition";

import OfficialDashboard from "./pages/OfficialDashboard";

import ReportsDashboard from "./pages/ReportsDashboard";

/* Poll Pages */
import PollList from "./pages/PollList";
import CreatePoll from "./pages/CreatePoll";
import PollVote from "./pages/PollVote";
import PollResults from "./pages/PollResults";


/* ✅ ADD THIS */
import Profile from "./pages/Profile";
import Officials from "./pages/Officials";
import HelpSupport from "./pages/HelpSupport";

function App() {
  return (
    <Router>
      <Routes>

        {/* Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ===============================
            Citizen Dashboard
        =============================== */}

        <Route path="/dashboard" element={<Dashboard />}>

          <Route path="profile" element={<Profile />} />

          {/* Petition Routes */}
          <Route path="petitions" element={<PetitionList />} />
          <Route path="petitions/new" element={<CreatePetition />} />
          <Route path="petitions/:id" element={<PetitionDetails />} />
          <Route path="petitions/edit/:id" element={<EditPetition />} />

          {/* Poll Routes */}
          <Route path="polls" element={<PollList />} />
          <Route path="polls/new" element={<CreatePoll />} />
          <Route path="polls/:id" element={<PollVote />} />
          <Route path="polls/results/:id" element={<PollResults />} />

          {/* ✅ ADD THIS */}
          <Route path="reports" element={<ReportsDashboard />} />
          <Route path="officials" element={<Officials />} />

        </Route>

        {/* ===============================
            Official Dashboard
        =============================== */}

        <Route path="/official-dashboard" element={<OfficialDashboard />} />

        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="help" element={<HelpSupport />} />
        </Route>

      </Routes>
    </Router>
  );
}

export default App;