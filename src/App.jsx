import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Dashboard from "./components/Dashboard";
import Settings from "./components/Settings";
import Reports from "./components/Reports";

const App = () => {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/setting" element={<Settings />} />
          <Route path="/report" element={<Reports />} />
        </Routes>
        <Home />
      </Router>
    </>
  );
};

export default App;
