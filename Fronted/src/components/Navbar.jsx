import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../utils/auth";

export default function Navbar() {
  const user = getCurrentUser();
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="font-semibold text-lg text-indigo-600">Joineazy</Link>
        {user ? (
          <div className="flex gap-3 items-center">
            <span className="text-sm text-gray-600">{user.name} ({user.role})</span>
            <button onClick={handleLogout} className="px-3 py-1 bg-red-50 text-red-600 rounded">Logout</button>
          </div>
        ) : (
          <div className="flex gap-2">
            <Link to="/login" className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded">Login</Link>
            <Link to="/register" className="px-3 py-1 bg-gray-100 text-gray-700 rounded">Register</Link>
          </div>
        )}
      </div>
    </header>
  );
}
