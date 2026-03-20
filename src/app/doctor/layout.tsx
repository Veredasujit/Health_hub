"use client";

import {  useState } from "react";

import DoctorSidebar from "@/components/doctor/DoctorSidebar";
import DoctorHeader from "@/components/doctor/DoctorHeader";

export default function DoctorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // const router = useRouter();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

//   useEffect(() => {
//     const isAuthenticated = localStorage.getItem("isAuthenticated");
//     const userType = localStorage.getItem("userType");
    
//     if (!isAuthenticated || userType !== "doctor") {
//       router.push("/");
//     }
//   }, []);

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950 overflow-hidden">
      {/* Left Sidebar */}
      <DoctorSidebar 
        isCollapsed={isSidebarCollapsed} 
        setIsCollapsed={setIsSidebarCollapsed} 
      />
      
      {/* Right Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <DoctorHeader 
          isSidebarCollapsed={isSidebarCollapsed} 
          setIsSidebarCollapsed={setIsSidebarCollapsed} 
        />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 lg:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}