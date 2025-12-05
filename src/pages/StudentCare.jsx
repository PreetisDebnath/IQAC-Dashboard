import React from "react";

export default function StudentCare() {
  const criticalStudents = [
    {
      name: "ShadowTiger",
      phq9: 21,
      gad7: 17,
      trend: [15, 17, 19, 21, 23, 21, 19, 17],
    },
  ];

  const appointments = [
    {
      counsellor: "Asha Verma",
      alias: "ShadowTiger",
      severity: "Critical",
      date: "2025-10-10",
      time: "15:30",
      mode: "Call",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Student Care</h1>
      <p className="text-gray-600">Critical students + appointments</p>

      {/* Critical Students Card */}
      <div className="bg-white/70 backdrop-blur-xl rounded-xl p-6 border border-gray-200 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Critical Students</h2>

        {criticalStudents.map((s, i) => (
          <div
            key={i}
            className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-200 py-4 last:border-none gap-4"
          >
            <div>
              <div className="text-lg font-semibold">{s.name}</div>
              <div className="flex gap-6 mt-2">
                <span className="text-sm">
                  PHQ-9: <span className="text-red-600 font-bold">{s.phq9}</span>
                </span>
                <span className="text-sm">
                  GAD-7: <span className="text-red-600 font-bold">{s.gad7}</span>
                </span>
              </div>
            </div>

            {/* 🔥 REPLACED GRAPH WITH BUTTON */}
            <button
              className="px-6 py-2 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 text-white font-semibold shadow hover:opacity-90 transition"
            >
              View Analytics
            </button>
          </div>
        ))}
      </div>

      {/* Appointments List */}
      <div className="bg-white/70 backdrop-blur-xl rounded-xl p-6 border border-gray-200 shadow-sm overflow-x-auto">
        <h2 className="text-xl font-semibold mb-4">Appointments for Critical Students</h2>

        <table className="w-full text-left">
          <thead className="border-b border-gray-300 text-gray-600 text-sm">
            <tr>
              <th className="pb-3">Counsellor</th>
              <th className="pb-3">Alias</th>
              <th className="pb-3">Severity</th>
              <th className="pb-3">Date</th>
              <th className="pb-3">Time</th>
              <th className="pb-3">Mode</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((a, i) => (
              <tr key={i} className="border-b border-gray-100 text-sm">
                <td className="py-3">{a.counsellor}</td>
                <td className="py-3">{a.alias}</td>
                <td className="py-3 text-red-600 font-semibold">{a.severity}</td>
                <td className="py-3">{a.date}</td>
                <td className="py-3">{a.time}</td>
                <td className="py-3">{a.mode}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
