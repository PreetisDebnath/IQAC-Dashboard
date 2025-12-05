import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ShieldAlert,
  MessageSquare,
  Users,
  Bell
} from "lucide-react";

export default function IQACSidebar() {
  const navItems = [
    { label: "Dashboard", icon: LayoutDashboard, path: "/iqac/dashboard" },
    { label: "Student Care", icon: ShieldAlert, path: "/iqac/student-care" },
    { label: "Community Insights", icon: MessageSquare, path: "/iqac/community" },
    { label: "Counsellors", icon: Users, path: "/iqac/counsellors" },
    { label: "Notifications", icon: Bell, path: "/iqac/notifications" },
  ];

  return (
    <aside className="w-64 h-screen bg-[#DFFCEB] border-r border-gray-300 p-6 fixed top-0 left-0">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 bg-gradient-to-br from-[#00D856] to-[#00B849] rounded-lg text-white flex items-center justify-center font-bold">
          JEC
        </div>
        <h2 className="text-lg font-bold">IQAC Dashboard</h2>
      </div>

      <nav className="space-y-2">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  isActive
                    ? "bg-gradient-to-r from-[#00D856] to-[#00B849] text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              <Icon size={20} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
