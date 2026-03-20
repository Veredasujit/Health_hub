"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, Search, Plus } from "lucide-react";

export default function AppointmentsPage() {
  const [view, setView] = useState<"list" | "calendar">("list");

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Appointments
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Manage your appointments and schedule
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            <Plus className="w-4 h-4" />
            New Appointment
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search appointments..."
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <select className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
            <option>All Status</option>
            <option>Confirmed</option>
            <option>Pending</option>
            <option>Completed</option>
            <option>Cancelled</option>
          </select>
          <select className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
            <option>Today</option>
            <option>Tomorrow</option>
            <option>This Week</option>
            <option>Next Week</option>
            <option>This Month</option>
          </select>
          <div className="flex gap-2">
            <button
              onClick={() => setView("list")}
              className={`px-4 py-2 rounded-lg transition ${
                view === "list"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
              }`}
            >
              List View
            </button>
            <button
              onClick={() => setView("calendar")}
              className={`px-4 py-2 rounded-lg transition ${
                view === "calendar"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
              }`}
            >
              Calendar View
            </button>
          </div>
        </div>
      </div>

      {/* Content based on view */}
      {view === "list" ? (
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date & Time</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                <AppointmentRow
                  patient="John Doe"
                  time="Today, 09:30 AM"
                  type="General Checkup"
                  status="confirmed"
                />
                <AppointmentRow
                  patient="Emma Wilson"
                  time="Today, 10:30 AM"
                  type="Cardiology"
                  status="waiting"
                />
                <AppointmentRow
                  patient="Michael Brown"
                  time="Today, 02:00 PM"
                  type="Follow-up"
                  status="confirmed"
                />
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-6">
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">Calendar View</h3>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Interactive calendar view coming soon
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
type Status = "confirmed" | "waiting" | "pending";
interface AppointmentRowProps {
  patient: string;
  time: string;
  type: string;
  status: Status;
}
function AppointmentRow({ patient, time, type, status }: AppointmentRowProps) {
  const statusColors :Record<Status, string>= {
    confirmed: "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400",
    waiting: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400",
    pending: "bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400"
  };

  return (
    <tr className="hover:bg-gray-50 dark:hover:bg-gray-800 transition">
      <td className="px-6 py-4">
        <div className="font-medium text-gray-900 dark:text-white">{patient}</div>
      </td>
      <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{time}</td>
      <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{type}</td>
      <td className="px-6 py-4">
        <span className={`inline-block px-2 py-1 text-xs rounded-full ${statusColors[status]}`}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </td>
      <td className="px-6 py-4">
        <Link
          href={`/doctor/appointments/${patient.toLowerCase().replace(" ", "-")}`}
          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
        >
          View Details →
        </Link>
      </td>
    </tr>
  );
}