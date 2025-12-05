import React from "react";
import { useParams } from "react-router-dom";

export default function CounsellorProfile() {
  const { id } = useParams();

  // In real backend, fetch using ID
  const counsellors = {
    CNS101: { name: "Asha Verma", gender: "Female", appointments: 4 },
    CNS102: { name: "Rohan Sen", gender: "Male", appointments: 2 },
  };

  const profile = counsellors[id] || {
    name: "Unknown",
    gender: "N/A",
    appointments: 0,
  };

  return (
    <div className="p-6 space-y-6">

      <h1 className="text-3xl font-bold text-gray-800">{profile.name}</h1>
      <p className="text-gray-600">ID: {id} • Gender: {profile.gender}</p>

      <div className="bg-white/70 backdrop-blur-xl rounded-xl p-6 border border-gray-200 shadow">
        <h2 className="text-xl font-semibold mb-4">Activity Summary</h2>

        <div className="space-y-2">
          <div className="text-sm text-gray-600">Appointments Taken</div>
          <div className="text-5xl font-bold text-gray-800">
            {profile.appointments}
          </div>
        </div>
      </div>

    </div>
  );
}
