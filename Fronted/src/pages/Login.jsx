import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginMock, getCurrentUser } from "../utils/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("student");
  const navigate = useNavigate();

  React.useEffect(() => {
    if (getCurrentUser()) navigate("/dashboard");
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = loginMock({ email, password: "123456", role });
    if (user) navigate("/dashboard");
  };

  return (
    <div className="max-w-md mx-auto mt-16 bg-white p-6 rounded shadow">
      <h2 className="text-lg font-semibold mb-4">Login</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="text-sm text-gray-600">Email</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
            className="w-full mt-1 px-3 py-2 border rounded" placeholder="example@gmail.com" />
        </div>
        <div>
          <label className="text-sm text-gray-600">Role</label>
          <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full mt-1 px-3 py-2 border rounded">
            <option value="student">Student</option>
            <option value="professor">Professor</option>
          </select>
        </div>
        <button className="w-full py-2 bg-indigo-600 text-white rounded">Continue</button>
      </form>
    </div>
  );
}
