import React from "react";
import { Eye, UserX, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Counsellors() {
  const navigate = useNavigate();

  const counsellors = [
    { id: "CNS101", name: "Asha Verma", gender: "Female", status: "Active" },
    { id: "CNS102", name: "Rohan Sen", gender: "Male", status: "Active" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header Row */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-3xl font-bold text-gray-800">Counsellors</h1>

        <button
          onClick={() => navigate("/iqac/add-counsellor")}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#00D856] to-[#00B849] text-white rounded-lg hover:shadow-lg transition"
        >
          <Plus size={20} />
          Add Counsellor
        </button>
      </div>

      {/* Table */}
      <div className="bg-white/70 backdrop-blur-xl rounded-xl border border-gray-200 overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr className="text-left text-sm text-gray-600">
              <th className="p-4">ID</th>
              <th className="p-4">Name</th>
              <th className="p-4">Gender</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {counsellors.map((c) => (
              <tr
                key={c.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition"
              >
                <td className="p-4">{c.id}</td>
                <td className="p-4 font-medium">{c.name}</td>
                <td className="p-4">{c.gender}</td>

                <td className="p-4">
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    {c.status}
                  </span>
                </td>

                <td className="p-4">
                  <div className="flex gap-2 flex-wrap">
                    <button
                      onClick={() => navigate(`/iqac/counsellor/${c.id}`)}
                      className="flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-sm hover:bg-blue-100"
                    >
                      <Eye size={16} />
                      View
                    </button>

                    <button className="flex items-center gap-1 px-3 py-1 bg-red-50 text-red-600 rounded-lg text-sm hover:bg-red-100">
                      <UserX size={16} />
                      Deactivate
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}
