import React, { useState } from "react";
import IQACSidebar from "../components/IQACSidebar";
import IQACHeader from "../components/IQACHeader";

export default function IQACLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen w-full flex bg-gradient-to-br from-[#DFFCEB] via-[#EDEBFF] to-[#FFE9F6]">

      {/* Sidebar fixed to left */}
      <IQACSidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* Main section shifted by sidebar width */}
      <div className="flex-1 flex flex-col ml-64">

        {/* Header aligned properly + color */}
        <IQACHeader 
          isSidebarOpen={isSidebarOpen} 
          setIsSidebarOpen={setIsSidebarOpen}
        />

        {/* Page Content */}
        <main className="p-6 overflow-y-auto h-[calc(100vh-80px)]">
          {children}
        </main>
      </div>
    </div>
  );
}
