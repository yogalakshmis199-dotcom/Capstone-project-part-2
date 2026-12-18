import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./components/home";
import AdminDashboard from "./components/admisdashboard";
import AddResource from "./components/addresource";
import EditResource from "./components/editresource";
import ViewAllResource from "./components/viewallresource";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/add-resource" element={<AddResource />} />
        <Route path="/edit-resource" element={<EditResource />} />
        <Route path="/view-resources" element={<ViewAllResource />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;