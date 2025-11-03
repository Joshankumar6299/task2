import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";  // ✅ add this line
import Dashboard from "./pages/Dashboard";
import Assignments from "./pages/Assignments";
import { getCurrentUser } from "./utils/auth";

function Private({ children }) {
  const user = getCurrentUser();
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-6xl mx-auto p-6">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />  {/* ✅ new route */}
          <Route path="/dashboard" element={<Private><Dashboard /></Private>} />
          <Route path="/course/:courseId" element={<Private><Assignments /></Private>} />
        </Routes>
      </main>
    </div>
  );
}
