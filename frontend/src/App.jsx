import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import LandingPage from "./components/Landing/LandingPage";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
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
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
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
