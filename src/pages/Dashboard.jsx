import React, { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function Dashboard() {
  const [gender, setGender] = useState("All");
  const [semester, setSemester] = useState("All");

  const weeklyData = [
    { day: "Mon", mood: -2 },
    { day: "Tue", mood: -1 },
    { day: "Wed", mood: 0 },
    { day: "Thu", mood: 1 },
    { day: "Fri", mood: 0 },
    { day: "Sat", mood: -1 },
    { day: "Sun", mood: -2 },
  ];

  const monthlyData = [
    { week: "W1", mood: -1.5 },
    { week: "W2", mood: -1.6 },
    { week: "W3", mood: -1.2 },
    { week: "W4", mood: -1.7 },
  ];

  const moodCounts = [
    { label: "Very Sad (-2)", count: 1, emoji: "😢", color: "text-red-500" },
    { label: "Sad (-1)", count: 0, emoji: "😔", color: "text-orange-500" },
    { label: "Neutral (0)", count: 0, emoji: "😐", color: "text-gray-500" },
    { label: "Happy (+1)", count: 0, emoji: "🙂", color: "text-green-500" },
    { label: "Very Happy (+2)", count: 0, emoji: "😄", color: "text-green-700" },
  ];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Mood Analytics</h1>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* Gender */}
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="w-full px-4 py-2 bg-white/70 backdrop-blur-sm border border-gray-200 rounded-lg"
          >
            <option>All</option>
            <option>Male</option>
            <option>Female</option>
          </select>
        </div>

        {/* Semester */}
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">Semester</label>
          <select
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            className="w-full px-4 py-2 bg-white/70 backdrop-blur-sm border border-gray-200 rounded-lg"
          >
            <option>All</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Mood Counts */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {moodCounts.map((m, i) => (
          <div
            key={i}
            className="bg-white/70 backdrop-blur-xl p-4 rounded-xl border border-gray-200 shadow-sm"
          >
            <div className="text-sm text-gray-600">{m.label}</div>
            <div className={`text-4xl font-bold ${m.color}`}>{m.count}</div>
            <div className="text-3xl">{m.emoji}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Mood */}
        <div className="bg-white/70 backdrop-blur-xl px-6 py-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Weekly Mood (Avg)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis domain={[-2, 2]} />
              <Tooltip />
              <Line type="monotone" dataKey="mood" stroke="#00D856" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Mood */}
        <div className="bg-white/70 backdrop-blur-xl px-6 py-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Monthly Mood (Avg)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis domain={[-2, 0]} />
              <Tooltip />
              <Line type="monotone" dataKey="mood" stroke="#00B849" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
