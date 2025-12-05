import React from "react";
import { Search, Bell } from "lucide-react";

export default function IQACHeader() {

  return (
    <header className="w-full bg-[#DFFCEB] border-b border-gray-300 px-6 py-4 flex items-center justify-between sticky top-0 z-40">
      <h1 className="text-xl font-bold text-gray-800">JEC – ALL IZZ WELL</h1>

      <div className="flex items-center gap-6">
        <div className="flex gap-6">
          <div className="text-center">
            <div className="text-xs text-gray-500">HEALTHY</div>
            <div className="text-2xl font-bold text-[#00D856]">1</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-500">MODERATE</div>
            <div className="text-2xl font-bold text-[#FFB800]">1</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-500">CRITICAL</div>
            <div className="text-2xl font-bold text-[#FF4444]">1</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Search className="text-gray-600" size={20} />
          <Bell className="text-gray-600" size={20} />
        </div>
      </div>
    </header>
  );
}
