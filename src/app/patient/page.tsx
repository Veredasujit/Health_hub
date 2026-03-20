"use client";

import { Calendar, TrendingUp, TrendingDown, Stethoscope, Pill, MessageSquare, CheckCircle, AlertCircle, FileText, Heart, Video, CreditCard, User } from "lucide-react";
import Link from "next/link";

export default function PatientDashboard() {
  const stats = {
    upcomingAppointments: 3,
    prescriptionsActive: 2,
    pendingReports: 1,
    healthScore: 85
  };

  const upcomingAppointments = [
    {
      id: 1,
      doctorName: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      date: "Today",
      time: "10:30 AM",
      type: "Follow-up Visit",
      status: "confirmed",
      duration: "30 min"
    },
    {
      id: 2,
      doctorName: "Dr. Michael Chen",
      specialty: "General Physician",
      date: "Mar 18, 2024",
      time: "02:00 PM",
      type: "Annual Checkup",
      status: "confirmed",
      duration: "45 min"
    },
    {
      id: 3,
      doctorName: "Dr. Emily Rodriguez",
      specialty: "Dermatologist",
      date: "Mar 20, 2024",
      time: "11:00 AM",
      type: "Skin Consultation",
      status: "pending",
      duration: "30 min"
    }
  ];

  const recentHealthData = {
    bloodPressure: "118/76",
    heartRate: 72,
    weight: "72 kg",
    lastCheckup: "Feb 28, 2024"
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#2aa2af] to-[#1aa6b7]  rounded-2xl p-8 text-white">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, John! 👋</h1>
            <p className="text-white/90 text-lg">
              Your health is our priority. You have {stats.upcomingAppointments} upcoming appointments.
            </p>
            <div className="flex gap-3 mt-4">
              <Link 
                href="/patient/appointments/request"
                className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition"
              >
                Book Appointment
              </Link>
              <Link 
                href="/patient/messages"
                className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition"
              >
                Message Doctor
              </Link>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="bg-white/10 rounded-full p-4 backdrop-blur-sm">
              <User className="w-16 h-16" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Calendar}
          title="Upcoming Appointments"
          value={stats.upcomingAppointments}
          change="+1"
          trend="up"
          color="blue"
          subtext="Next: Today at 10:30 AM"
        />
        <StatCard
          icon={Pill}
          title="Active Prescriptions"
          value={stats.prescriptionsActive}
          change="0"
          trend="neutral"
          color="green"
          subtext="2 need refill soon"
        />
        <StatCard
          icon={FileText}
          title="Pending Reports"
          value={stats.pendingReports}
          change="-1"
          trend="down"
          color="orange"
          subtext="1 lab report ready"
        />
        <StatCard
          icon={Heart}
          title="Health Score"
          value={stats.healthScore}
          change="+5"
          trend="up"
          color="purple"
          subtext="Excellent progress"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Appointments Section */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-2xl shadow-sm">
          <div className="p-6 border-b border-gray-200 dark:border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Upcoming Appointments
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Your scheduled medical appointments
                </p>
              </div>
              <Link 
                href="/patient/appointments"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                View All →
              </Link>
            </div>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-gray-800">
            {upcomingAppointments.map((appointment) => (
              <AppointmentItem
                key={appointment.id}
                doctorName={appointment.doctorName}
                specialty={appointment.specialty}
                date={appointment.date}
                time={appointment.time}
                type={appointment.type}
                
                duration={appointment.duration}
              />
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Health Summary */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Health Summary
            </h3>
            <div className="space-y-4">
              <HealthMetric 
                label="Blood Pressure" 
                value={recentHealthData.bloodPressure}
                status="normal"
                range="Normal: 90/60 - 120/80"
              />
              <HealthMetric 
                label="Heart Rate" 
                value={`${recentHealthData.heartRate} bpm`}
                status="normal"
                range="Normal: 60-100 bpm"
              />
              <HealthMetric 
                label="Weight" 
                value={recentHealthData.weight}
                status="stable"
                range="Last month: 73 kg"
              />
              <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Last Checkup</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {recentHealthData.lastCheckup}
                  </span>
                </div>
              </div>
            </div>
            <Link 
              href="/patient/health-metrics"
              className="mt-4 inline-block text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              View Detailed Metrics →
            </Link>
          </div>

          {/* Quick Actions */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Quick Actions
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <QuickActionButton
                icon={Calendar}
                label="Book Appointment"
                description="Schedule a visit"
                href="/patient/appointments/request"
                color="blue"
              />
              <QuickActionButton
                icon={MessageSquare}
                label="Send Message"
                description="Contact your doctor"
                href="/patient/messages"
                color="purple"
              />
              <QuickActionButton
                icon={FileText}
                label="View Reports"
                description="Check lab results"
                href="/patient/records"
                color="green"
              />
              <QuickActionButton
                icon={Video}
                label="Video Call"
                description="Start consultation"
                href="/patient/video-calls"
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
                title="Appointment Confirmed"
                description="Your appointment with Dr. Sarah Johnson for today at 10:30 AM"
                time="2 hours ago"
                color="green"
              />
              <ActivityItem
                icon={AlertCircle}
                title="Lab Report Ready"
                description="Blood test results are now available"
                time="Yesterday"
                color="blue"
              />
              <ActivityItem
                icon={CreditCard}
                title="Payment Processed"
                description="Payment of $150 for consultation completed"
                time="2 days ago"
                color="orange"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Prescriptions Section */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm">
        <div className="p-6 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Active Prescriptions
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Current medications and refill status
              </p>
            </div>
            <Link 
              href="/patient/prescriptions"
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              View All →
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
          <PrescriptionCard
            medication="Lisinopril"
            dosage="10mg"
            frequency="Once daily"
            prescribedBy="Dr. Sarah Johnson"
            refillsLeft={3}
            expiresAt="Jun 15, 2024"
          />
          <PrescriptionCard
            medication="Atorvastatin"
            dosage="20mg"
            frequency="Once daily at night"
            prescribedBy="Dr. Sarah Johnson"
            refillsLeft={1}
            expiresAt="Apr 30, 2024"
          />
        </div>
      </div>
    </div>
  );
}
// types/ui.ts
export type Color = "blue" | "green" | "orange" | "purple";
export type Trend = "up" | "down"|"neutral";
interface StatCardProps {
  icon: React.ElementType;
  title: string;
  value: string | number;
  change?: string;
  trend?: Trend;
  color: Color;
  subtext?: string;
}
// Helper Components
function StatCard({ icon: Icon, title, value, change, trend, color, subtext }: StatCardProps) {
  const colors :Record<Color, string> = {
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
        {trend && (
  <div
    className={`flex items-center gap-1 text-sm ${
      trend === "up" ? "text-green-600" : "text-red-600"
    }`}
  >
    {trend === "up" ? (
      <TrendingUp className="w-4 h-4" />
    ) : (
      <TrendingDown className="w-4 h-4" />
    )}
    <span>{change}</span>
  </div>
)}
      </div>
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{value}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{title}</p>
      <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">{subtext}</p>
    </div>
  );
}

interface AppointmentItemProps {
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  type: string;
  duration: string;
}
function AppointmentItem({ doctorName, specialty, date, time, type, duration }: AppointmentItemProps) {
  

  return (
    <div className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition cursor-pointer">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
              <Stethoscope className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white">{doctorName}</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">{specialty} • {type}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {date} at {time} • {duration}
              </p>
            </div>
          </div>
        </div>
       
      </div>
    </div>
  );
}
// types/ui.ts
export type Colorr = "blue" | "green" | "purple" | "orange";

interface QuickActionButtonProps {
  icon: React.ElementType;
  label: string;
  description?: string;
  href: string;
  color: Colorr;
}
function QuickActionButton({ icon: Icon, label, description, href, color }: QuickActionButtonProps) {
  const colors = {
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
// types/ui.ts
export type Colorrr = "blue" | "green"  | "orange";

interface QuickActionButtonPropss {
  icon: React.ElementType;
  description?: string;
  color: Colorrr;
  title:string;
  time:string;
}

function ActivityItem({ icon: Icon, title, description, time, color }: QuickActionButtonPropss) {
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
type HealthStatus = "normal" | "stable" | "warning";

interface HealthMetricProps {
  label: string;
  value: string | number;
  status: HealthStatus;
  range?: string;
}

function HealthMetric({ label, value, status, range }: HealthMetricProps) {
  const statusColors:Record<HealthStatus, string>  = {
    normal: "text-green-600 bg-green-50 dark:bg-green-900/20",
    stable: "text-blue-600 bg-blue-50 dark:bg-blue-900/20",
    warning: "text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20"
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm text-gray-600 dark:text-gray-400">{label}</span>
        <span className={`text-xs px-2 py-0.5 rounded-full ${statusColors[status]}`}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </div>
      <div className="flex justify-between items-baseline">
        <span className="text-xl font-semibold text-gray-900 dark:text-white">{value}</span>
        <span className="text-xs text-gray-400">{range}</span>
      </div>
    </div>
  );
}
interface PrescriptionCardProps {
  medication: string;
  dosage: string;
  frequency: string;
  prescribedBy: string;
  refillsLeft: number;
  expiresAt: string; // or Date if you prefer
}
function PrescriptionCard({ medication, dosage, frequency, prescribedBy, refillsLeft, expiresAt }: PrescriptionCardProps) {
  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 hover:shadow-md transition">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-semibold text-gray-900 dark:text-white">{medication}</h4>
          <p className="text-sm text-gray-500 dark:text-gray-400">{dosage} • {frequency}</p>
        </div>
        <Pill className="w-5 h-5 text-blue-600" />
      </div>
      <div className="space-y-2 text-sm">
        <p className="text-gray-600 dark:text-gray-400">
          Prescribed by: <span className="font-medium text-gray-900 dark:text-white">{prescribedBy}</span>
        </p>
        <div className="flex justify-between">
          <span className="text-gray-500">Refills left:</span>
          <span className={`font-medium ${refillsLeft <= 1 ? 'text-orange-600' : 'text-green-600'}`}>
            {refillsLeft}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Expires:</span>
          <span className="font-medium text-gray-900 dark:text-white">{expiresAt}</span>
        </div>
        {refillsLeft > 0 && (
          <Link 
            href="/patient/prescriptions/refills"
            className="inline-block mt-2 text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Request Refill →
          </Link>
        )}
      </div>
    </div>
  );
}