import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddCounsellor() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    gender: "Male",
    password: "",
    confirm: "",
  });

  const handleSubmit = () => {
    if (form.password !== form.confirm) {
      alert("Passwords do not match.");
      return;
    }

    alert("Counsellor created successfully!");
    navigate("/iqac/counsellors");
  };

  return (
    <div className="p-6 flex items-center justify-center min-h-[calc(100vh-80px)]">
      <div className="bg-white/70 backdrop-blur-xl rounded-xl p-8 border border-gray-200 w-full max-w-md shadow">

        <h1 className="text-2xl font-bold text-gray-800 mb-6">Create Counsellor</h1>

        <div className="space-y-4">
          {/* Name */}
          <input
            type="text"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg"
          />

          {/* Gender */}
          <select
            value={form.gender}
            onChange={(e) => setForm({ ...form, gender: e.target.value })}
            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg"
          >
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg"
          />

          {/* Confirm */}
          <input
            type="password"
            placeholder="Confirm Password"
            value={form.confirm}
            onChange={(e) => setForm({ ...form, confirm: e.target.value })}
            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg"
          />

          {/* Submit */}
          <button
            onClick={handleSubmit}
            className="w-full py-3 bg-gradient-to-r from-[#00D856] to-[#00B849] text-white rounded-lg font-semibold hover:shadow-lg transition"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
}
