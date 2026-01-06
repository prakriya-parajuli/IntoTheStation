// src/App.jsx
import { Routes, Route } from "react-router-dom";

import Home from "./components/home/Home.jsx";
import About from "./pages/About.jsx";
import MyJourney from "./pages/MyJourney.jsx";
import Login from "./pages/Login.jsx";

import ExploreStations from "./pages/ExploreStations.jsx";
import Privacy from "./pages/Privacy.jsx";
import ExportData from "./pages/ExportData.jsx";
import Terms from "./pages/Terms.jsx";
import Support from "./pages/Support";
import ContactSupport from "./pages/ContactSupport.jsx";
import CreateAccount from "./pages/CreateAccount";
import ForgotPassword from "./pages/ForgotPassword";
import ResetSuccess from "./pages/ResetSuccess";
import ResetPassword from "./pages/ResetPassword";
import Dashboard from "./pages/Dashboard.jsx";

import Profile from "./pages/Profile.jsx";          // <-- your full profile component

function App() {
  return (
    <div className="relative">
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/reset-success" element={<ResetSuccess />} />

        {/* Main pages */}
        <Route path="/about" element={<About />} />
        <Route path="/my-journey" element={<MyJourney />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Explore */}
        <Route path="/explore-stations" element={<ExploreStations />} />

        {/* Settings / Legal */}
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/export-data" element={<ExportData />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/support" element={<Support />} />
        <Route path="/contact-support" element={<ContactSupport />} />

        {/* Profile – THIS IS THE ONLY ONE THAT MATTERS */}
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  );
}

export default App;