"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Calendar,
  Users,
  FileText,
  Settings,
  LogOut,
  Stethoscope,
  Clock,
  MessageSquare,
  Activity,
  ChevronRight,
  Moon,
  Sun,
  Video,
  TrendingUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,

  Menu,
  X,
  Pill,
  FileHeart,
  Plus,
} from "lucide-react";

interface DoctorSidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

interface SubMenuItem {
  name: string;
  href: string;
  icon?: React.ElementType;
}

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
  subItems?: SubMenuItem[];
  badge?: number;
}

export default function DoctorSidebar({ isCollapsed, setIsCollapsed }: DoctorSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Navigation items with sub-menus
  const navItems: NavItem[] = [
    {
      name: "Dashboard",
      href: "/doctor",
      icon: LayoutDashboard,
    },
    {
      name: "Appointments",
      href: "/doctor/appointments",
      icon: Calendar,
    },
    {
      name: "Patients",
      href: "/doctor/patients",
      icon: Users,
      subItems: [
        { name: "All Patients", href: "/doctor/patients" },
        { name: "New Patients", href: "/doctor/patients/new" },
        { name: "Follow-ups", href: "/doctor/patients/followups" },
        { name: "Critical Cases", href: "/doctor/patients/critical" },
      ],
      badge: 5,
    },
    {
      name: "Medical Records",
      href: "/doctor/records",
      icon: FileText,
      subItems: [
        { name: "Patient Records", href: "/doctor/records/patients" },
        { name: "Lab Reports", href: "/doctor/records/lab-reports" },
        { name: "Imaging", href: "/doctor/records/imaging" },
        { name: "Prescriptions", href: "/doctor/records/prescriptions" },
      ],
    },
    {
      name: "Prescriptions",
      href: "/doctor/prescriptions",
      icon: Pill,
      subItems: [
        { name: "Active", href: "/doctor/prescriptions/active" },
        { name: "History", href: "/doctor/prescriptions/history" },
        { name: "Create New", href: "/doctor/prescriptions/create" },
        { name: "Refill Requests", href: "/doctor/prescriptions/refills" },
      ],
      badge: 2,
    },
    {
      name: "Clinical Tools",
      href: "/doctor/clinical",
      icon: Stethoscope,
      subItems: [
        { name: "Vital Signs", href: "/doctor/clinical/vitals" },
        { name: "Lab Tests", href: "/doctor/clinical/lab-tests" },
        { name: "Diagnosis", href: "/doctor/clinical/diagnosis" },
        { name: "Treatment Plans", href: "/doctor/clinical/treatment" },
      ],
    },
    {
      name: "Schedule",
      href: "/doctor/schedule",
      icon: Clock,
      subItems: [
        { name: "Weekly Schedule", href: "/doctor/schedule/weekly" },
        { name: "Monthly View", href: "/doctor/schedule/monthly" },
        { name: "Set Availability", href: "/doctor/schedule/availability" },
        { name: "Time Off", href: "/doctor/schedule/time-off" },
      ],
    },
    {
      name: "Video Calls",
      href: "/doctor/video-calls",
      icon: Video,
      subItems: [
        { name: "Upcoming Calls", href: "/doctor/video-calls/upcoming" },
        { name: "Past Calls", href: "/doctor/video-calls/past" },
        { name: "Start New Call", href: "/doctor/video-calls/start" },
      ],
      badge: 1,
    },
    {
      name: "Messages",
      href: "/doctor/messages",
      icon: MessageSquare,
      subItems: [
        { name: "Inbox", href: "/doctor/messages" },
        { name: "Sent", href: "/doctor/messages/sent" },
        { name: "Archived", href: "/doctor/messages/archived" },
      ],
      badge: 8,
    },
    {
      name: "Reports",
      href: "/doctor/reports",
      icon: Activity,
      subItems: [
        { name: "Patient Reports", href: "/doctor/reports/patients" },
        { name: "Financial", href: "/doctor/reports/financial" },
        { name: "Analytics", href: "/doctor/reports/analytics" },
      ],
    },
    {
      name: "Analytics",
      href: "/doctor/analytics",
      icon: TrendingUp,
      subItems: [
        { name: "Overview", href: "/doctor/analytics/overview" },
        { name: "Patient Demographics", href: "/doctor/analytics/demographics" },
        { name: "Performance", href: "/doctor/analytics/performance" },
      ],
    },
    {
      name: "Settings",
      href: "/doctor/settings",
      icon: Settings,
      subItems: [
        { name: "Profile", href: "/doctor/settings/profile" },
        { name: "Account", href: "/doctor/settings/account" },
        { name: "Notifications", href: "/doctor/settings/notifications" },
        { name: "Privacy", href: "/doctor/settings/privacy" },
      ],
    },
  ];

  // Check if a route is active
  const isRouteActive = (item: NavItem): boolean => {
    if (pathname === item.href) return true;
    if (item.subItems) {
      return item.subItems.some(subItem => pathname === subItem.href);
    }
    return false;
  };

  // Check if sub-item is active
  const isSubItemActive = (href: string): boolean => {
    return pathname === href;
  };

  // Toggle sub-menu expansion
  const toggleExpand = (itemName: string) => {
    if (isCollapsed) {
      // If sidebar is collapsed, expand it first
      setIsCollapsed(false);
    }
    setExpandedItems(prev =>
      prev.includes(itemName)
        ? prev.filter(name => name !== itemName)
        : [...prev, itemName]
    );
  };

  const handleLogout = () => {
    localStorage.clear();
    router.push("/");
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:relative z-50 h-full bg-white dark:bg-gray-900 
          border-r border-gray-200 dark:border-gray-800 
          transition-all duration-300 ease-in-out
          ${isCollapsed ? "w-20" : "w-80"}
          ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Logo Section */}
          <div className={`p-4 border-b border-gray-200 dark:border-gray-800 ${isCollapsed ? "px-2" : "px-4"}`}>
            <div className="flex items-center justify-between">
              <Link href="/doctor" className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-[#1aa6b7] to-[#1aa6b7] rounded-xl flex items-center justify-center shadow-lg shrink-0">
                  <Stethoscope className="w-5 h-5 text-white" />
                </div>
                {!isCollapsed && (
                  <div>
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                      HealthCare Pro
                    </h1>
                    <p className="text-xs text-[#1aa6b7] dark:text-blue-400 font-medium">
                      Doctor Portal
                    </p>
                  </div>
                )}
              </Link>
              
              {/* Collapse Button */}
              <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="hidden lg:flex p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                {isCollapsed ? (
                  <ChevronRightIcon className="w-4 h-4 text-gray-600" />
                ) : (
                  <ChevronLeft className="w-4 h-4 text-gray-600" />
                )}
              </button>

              {/* Mobile Close Button */}
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4 px-2">
            <div className="space-y-1">
              {navItems.map((item) => {
                const isActive = isRouteActive(item);
                const isExpanded = expandedItems.includes(item.name);
                const hasSubItems = item.subItems && item.subItems.length > 0;
                const Icon = item.icon;

                return (
                  <div key={item.name}>
                    {/* Main Menu Item */}
                    <div
                      className={`
                        relative group
                        ${!isCollapsed ? "w-full" : "flex justify-center"}
                      `}
                    >
                      <Link
                        href={item.href}
                        onClick={(e) => {
                          if (hasSubItems && !isCollapsed) {
                            e.preventDefault();
                            toggleExpand(item.name);
                          }
                        }}
                        className={`
                          flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200
                          ${isActive
                            ? "bg-gradient-to-r from-[#1aa6b7] to-[#1aa6b7] text-white shadow-md"
                            : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                          }
                          ${isCollapsed ? "justify-center" : ""}
                        `}
                      >
                        <Icon className={`w-5 h-5 shrink-0 ${isActive ? "text-white" : ""}`} />
                        
                        {!isCollapsed && (
                          <>
                            <span className="flex-1 font-medium text-left">
                              {item.name}
                            </span>
                            {item.badge && (
                              <span className={`text-xs px-2 py-0.5 rounded-full ${
                                isActive
                                  ? "bg-white/20 text-white"
                                  : "bg-red-100 text-red-600"
                              }`}>
                                {item.badge}
                              </span>
                            )}
                            {hasSubItems && (
                              <ChevronDown
                                className={`w-4 h-4 transition-transform duration-200 ${
                                  isExpanded ? "rotate-180" : ""
                                }`}
                              />
                            )}
                          </>
                        )}
                      </Link>

                      {/* Tooltip for collapsed mode */}
                      {isCollapsed && (
                        <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
                          {item.name}
                          {item.badge && ` (${item.badge})`}
                        </div>
                      )}
                    </div>

                    {/* Sub Menu Items */}
                    {!isCollapsed && hasSubItems && isExpanded && (
                      <div className="ml-9 mt-1 space-y-1 border-l-2 border-gray-200 dark:border-gray-700 pl-3">
                        {item.subItems?.map((subItem) => {
                          const isSubActive = isSubItemActive(subItem.href);
                          
                          return (
                            <Link
                              key={subItem.name}
                              href={subItem.href}
                              className={`
                                flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 text-sm
                                ${isSubActive
                                  ? "bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 font-medium"
                                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                                }
                              `}
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                              <span>{subItem.name}</span>
                              {isSubActive && (
                                <ChevronRight className="w-3 h-3 ml-auto" />
                              )}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </nav>

          {/* Footer Actions */}
          <div className={`p-4 border-t border-gray-200 dark:border-gray-800 space-y-2 ${isCollapsed ? "px-2" : ""}`}>
            {!isCollapsed && (
              <div className="grid grid-cols-2 gap-2 mb-3">
                <button className="flex items-center justify-center gap-2 px-3 py-2 text-sm bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-lg hover:bg-blue-100 transition">
                  <Plus className="w-4 h-4" />
                  New Patient
                </button>
                <button className="flex items-center justify-center gap-2 px-3 py-2 text-sm bg-purple-50 dark:bg-purple-900/20 text-purple-600 rounded-lg hover:bg-purple-100 transition">
                  <FileHeart className="w-4 h-4" />
                  New Report
                </button>
              </div>
            )}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`
                w-full flex items-center gap-3 px-3 py-3 rounded-xl text-gray-700 dark:text-gray-300 
                hover:bg-gray-100 dark:hover:bg-gray-800 transition-all
                ${isCollapsed ? "justify-center" : ""}
              `}
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 shrink-0" />
              ) : (
                <Moon className="w-5 h-5 shrink-0" />
              )}
              {!isCollapsed && (
                <span className="font-medium">{isDarkMode ? "Light Mode" : "Dark Mode"}</span>
              )}
            </button>
            
            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className={`
                w-full flex items-center gap-3 px-3 py-3 rounded-xl text-red-600 
                hover:bg-red-50 dark:hover:bg-red-900/20 transition-all
                ${isCollapsed ? "justify-center" : ""}
              `}
            >
              <LogOut className="w-5 h-5 shrink-0" />
              {!isCollapsed && <span className="font-medium">Logout</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(true)}
        className="lg:hidden fixed bottom-4 right-4 z-50 p-3 bg-blue-600 text-white rounded-full shadow-lg"
      >
        <Menu className="w-5 h-5" />
      </button>
    </>
  );
}