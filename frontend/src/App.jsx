import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "./components/Landing/LandingPage";
import CitizenLogin from "./components/Auth/CitizenLogin";
import OfficialLogin from "./components/Auth/OfficialLogin";
import CitizenRegister from "./components/Auth/CitizenRegister";
import OfficialRegister from "./components/Auth/OfficialRegister";
import Dashboard from "./components/Dashboard/Dashboard";
import PetitionList from "./pages/PetitionList";
import CreatePetition from "./pages/CreatePetition";
import PetitionDetails from "./pages/PetitionDetails";
import DashboardHome from "./pages/DashboardHome";

function App() {
  return (
    <Router>
      <Routes>
        
        {/* Landing Page First */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Authentication Pages */}
        <Route path="/login" element={<Navigate to="/login/citizen" replace />} />
        <Route path="/register" element={<Navigate to="/register/citizen" replace />} />
        <Route path="/login/citizen" element={<CitizenLogin />} />
        <Route path="/login/official" element={<OfficialLogin />} />
        <Route path="/register/citizen" element={<CitizenRegister />} />
        <Route path="/register/official" element={<OfficialRegister />} />
        
        {/* Dashboard layout with nested pages */}
        <Route element={<Dashboard />}>
          <Route path="dashboard" element={<DashboardHome />} />
          <Route path="petitions" element={<PetitionList />} />
          <Route path="petitions/new" element={<CreatePetition />} />
          <Route path="petitions/:id" element={<PetitionDetails />} />
        </Route>
      </Routes>
    </Router>
  );
}


export default App;
