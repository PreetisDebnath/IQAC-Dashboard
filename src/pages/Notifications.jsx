import React, { useState } from "react";
import { Plus, Send } from "lucide-react";

export default function Notifications() {
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    audience: "All",
  });

  // Dummy notifications list
  const notifications = [
    {
      title: "Seminar on Mental Health",
      audience: "All",
      date: "2025-12-05",
      time: "12:30",
    },
  ];

  const handleSubmit = () => {
    alert("Notification Sent!");

    setShowModal(false);

    setFormData({
      title: "",
      description: "",
      date: "",
      time: "",
      audience: "All",
    });
  };

  return (
    <div className="p-6 space-y-6">

      {/* Header Bar */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-3xl font-bold text-gray-800">Notifications</h1>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#00D856] to-[#00B849] text-white rounded-lg hover:shadow-lg transition"
        >
          <Plus size={20} />
          Create Notification
        </button>
      </div>

      {/* Notification Table */}
      <div className="bg-white/70 backdrop-blur-xl rounded-xl border border-gray-200 overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr className="text-left text-sm text-gray-600">
              <th className="p-4">Title</th>
              <th className="p-4">Audience</th>
              <th className="p-4">Date</th>
              <th className="p-4">Time</th>
            </tr>
          </thead>

          <tbody>
            {notifications.map((n, i) => (
              <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-4 font-medium">{n.title}</td>
                <td className="p-4">{n.audience}</td>
                <td className="p-4">{n.date}</td>
                <td className="p-4">{n.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ---------- Modal ---------- */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">

            <h2 className="text-xl font-bold mb-4">Create Notification</h2>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-200 rounded-lg"
              />

              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-200 rounded-lg h-24"
              />

              <input
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-200 rounded-lg"
              />

              <input
                type="time"
                value={formData.time}
                onChange={(e) =>
                  setFormData({ ...formData, time: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-200 rounded-lg"
              />

              <select
                value={formData.audience}
                onChange={(e) =>
                  setFormData({ ...formData, audience: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-200 rounded-lg"
              >
                <option>All</option>
                <option>To Counsellors</option>
                <option>To Students</option>
              </select>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  onClick={handleSubmit}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-[#00D856] to-[#00B849] text-white rounded-lg hover:shadow-lg transition flex items-center justify-center gap-2"
                >
                  <Send size={16} />
                  Send
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
