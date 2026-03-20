"use client";

import { Calendar, Users, Clock, Activity, TrendingUp, TrendingDown, Stethoscope, Pill, MessageSquare, CheckCircle, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function DoctorDashboard() {
  const stats = {
    todayAppointments: 8,
    totalPatients: 156,
    pendingReports: 4,
    satisfactionRate: 94
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#1aa6b7] to-[#1aa6b7] rounded-2xl p-8 text-white">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold mb-2">Good Morning, Dr. Sarah! 👋</h1>
            <p className="text-white/90 text-lg">
              Ready to make a difference today? You have {stats.todayAppointments} appointments scheduled.
            </p>
            <div className="flex gap-3 mt-4">
              <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition">
                Start Consultation
              </button>
              <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition">
                View Schedule
              </button>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="bg-white/10 rounded-full p-4 backdrop-blur-sm">
              <Stethoscope className="w-16 h-16" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Calendar}
          title="Today's Appointments"
          value={stats.todayAppointments}
          change="+2"
          trend="up"
          color="blue"
          subtext="3 pending, 5 completed"
        />
        <StatCard
          icon={Users}
          title="Total Patients"
          value={stats.totalPatients}
          change="+12"
          trend="up"
          color="green"
          subtext="8 new this month"
        />
        <StatCard
          icon={Clock}
          title="Pending Reports"
          value={stats.pendingReports}
          change="-2"
          trend="down"
          color="orange"
          subtext="4 awaiting review"
        />
        <StatCard
          icon={Activity}
          title="Patient Satisfaction"
          value={`${stats.satisfactionRate}%`}
          change="+5%"
          trend="up"
          color="purple"
          subtext="Based on 45 reviews"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Appointments Section */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-2xl shadow-sm">
          <div className="p-6 border-b border-gray-200 dark:border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Today&apos;s Schedule
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  March 15, 2024 - You have {stats.todayAppointments} appointments
                </p>
              </div>
              <Link 
                href="/doctor/appointments/calendar"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                View Full Schedule →
              </Link>
            </div>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-gray-800">
            <AppointmentItem
              patientName="John Doe"
              age={45}
              time="09:30 AM"
              type="General Checkup"
              status="confirmed"
              duration="30 min"
            />
            <AppointmentItem
              patientName="Emma Wilson"
              age={32}
              time="10:30 AM"
              type="Cardiology Follow-up"
              status="waiting"
              duration="45 min"
            />
            <AppointmentItem
              patientName="Michael Brown"
              age={58}
              time="02:00 PM"
              type="ECG Report Review"
              status="confirmed"
              duration="30 min"
            />
            <AppointmentItem
              patientName="Lisa Anderson"
              age={29}
              time="03:30 PM"
              type="New Patient Consultation"
              status="pending"
              duration="45 min"
            />
          </div>
        </div>

        {/* Quick Actions & Recent Activity */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Quick Actions
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <QuickActionButton
                icon={Users}
                label="New Patient"
                description="Add patient record"
                href="/doctor/patients/new"
                color="blue"
              />
              <QuickActionButton
                icon={Pill}
                label="Prescription"
                description="Write prescription"
                href="/doctor/prescriptions/create"
                color="green"
              />
              <QuickActionButton
                icon={MessageSquare}
                label="Send Message"
                description="Reply to patients"
                href="/doctor/messages"
                color="purple"
              />
              <QuickActionButton
                icon={Activity}
                label="View Reports"
                description="Check lab results"
                href="/doctor/reports"
                color="orange"
              />
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Recent Activity
            </h3>
            <div className="space-y-4">
              <ActivityItem
                icon={CheckCircle}
                title="Appointment Completed"
                description="John Doe's consultation completed"
                time="10 minutes ago"
                color="green"
              />
              <ActivityItem
                icon={AlertCircle}
                title="Lab Report Received"
                description="Emma Wilson's blood test results ready"
                time="1 hour ago"
                color="blue"
              />
              <ActivityItem
                icon={MessageSquare}
                title="New Message"
                description="Michael Brown sent a question"
                time="2 hours ago"
                color="orange"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
type Color = "blue" | "green" | "orange" | "purple";

interface StatCardProps {
  icon: React.ElementType;
  title: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down";
  color: Color;
  subtext?: string;
}
// Helper Components
function StatCard({ icon: Icon, title, value, change, trend, color, subtext }: StatCardProps) {
  const colors:Record<Color, string>  = {
    blue: "bg-blue-50 dark:bg-blue-900/20 text-blue-600",
    green: "bg-green-50 dark:bg-green-900/20 text-green-600",
    orange: "bg-orange-50 dark:bg-orange-900/20 text-orange-600",
    purple: "bg-purple-50 dark:bg-purple-900/20 text-purple-600",
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2 rounded-lg ${colors[color]}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className={`flex items-center gap-1 text-sm ${
          trend === "up" ? "text-green-600" : "text-red-600"
        }`}>
          {trend === "up" ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span>{change}</span>
        </div>
      </div>
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{value}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{title}</p>
      <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">{subtext}</p>
    </div>
  );
}
type Status = "confirmed" | "waiting" | "pending";

interface AppointmentItemProps {
  patientName: string;
  age: number;
  time: string;
  type: string;
  status: Status;
  duration: string;
}

function AppointmentItem({ patientName, age, time, type, status, duration }: AppointmentItemProps) {
  const statusColors:Record<Status, string> = {
    confirmed: "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400",
    waiting: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400",
    pending: "bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400"
  };

  return (
    <div className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition cursor-pointer">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white">{patientName}</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">Age: {age} • {type}</p>
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="font-medium text-gray-900 dark:text-white">{time}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{duration}</p>
          <span className={`inline-block mt-1 text-xs px-2 py-1 rounded-full ${statusColors[status]}`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        </div>
      </div>
    </div>
  );
}
type Colorr = "blue" | "green" | "purple" | "orange";
interface QuickActionButtonProps {
  icon: React.ElementType;
  label: string;
  description?: string;
  href: string;
  color: Color;
}
function QuickActionButton({ icon: Icon, label, description, href, color }: QuickActionButtonProps) {
  const colors :Record<Colorr, string> = {
    blue: "bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/30",
    green: "bg-green-50 hover:bg-green-100 dark:bg-green-900/20 dark:hover:bg-green-900/30",
    purple: "bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/20 dark:hover:bg-purple-900/30",
    orange: "bg-orange-50 hover:bg-orange-100 dark:bg-orange-900/20 dark:hover:bg-orange-900/30"
  };

  return (
    <Link href={href} className={`p-4 rounded-xl text-left transition ${colors[color]}`}>
      <Icon className="w-6 h-6 text-gray-700 dark:text-gray-300 mb-2" />
      <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{label}</h4>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{description}</p>
    </Link>
  );
}

type ActivityColor = "green" | "blue" | "orange";
interface ActivityItemProps {
  icon: React.ElementType;
  title: string;
  description?: string;
  time: string;
  color: ActivityColor;
}

function ActivityItem({ icon: Icon, title, description, time, color }: ActivityItemProps) {
  const colors = {
    green: "bg-green-100 text-green-600 dark:bg-green-900/20",
    blue: "bg-blue-100 text-blue-600 dark:bg-blue-900/20",
    orange: "bg-orange-100 text-orange-600 dark:bg-orange-900/20"
  };

  return (
    <div className="flex gap-3">
      <div className={`p-2 rounded-lg ${colors[color]}`}>
        <Icon className="w-4 h-4" />
      </div>
      <div className="flex-1">
        <p className="font-medium text-gray-900 dark:text-white">{title}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{time}</p>
      </div>
    </div>
  );
}