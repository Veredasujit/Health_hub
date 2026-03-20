"use client";

import {  useState } from "react";

import PatientSidebar from "@/components/patient/PatientSidebar";
import PatientHeader from "@/components/patient/PatientHeader";


export default function PatientLayout({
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
      <PatientSidebar
        isCollapsed={isSidebarCollapsed} 
        setIsCollapsed={setIsSidebarCollapsed} 
      />
      
      {/* Right Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <PatientHeader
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