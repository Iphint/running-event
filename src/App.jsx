import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React from "react";

import "./index.css";
import { Toaster } from "sonner";
import { AboutPage, DashboardPage, FAQPage, LandingPage, LoginPage, RegisterPage, RoutePage, SchedulePage } from "./pages";

export default function App() {
  return (
    <Router>
      <div className="App">
        <Toaster position="top-right" />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/route" element={<RoutePage />} />
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="/faq" element={<FAQPage />} />
        </Routes>
      </div>
    </Router>
  );
}
