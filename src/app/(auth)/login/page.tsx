"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Phone, ArrowRight, User, Stethoscope } from "lucide-react";
import Image from "next/image";
import { Navbar } from "@/components/home/Navbar";

export default function LoginPage() {
  const router = useRouter();
  const [selectedType, setSelectedType] = useState<"doctor" | "patient" | null>(null);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleTypeSelect = (type: "doctor" | "patient") => {
    setSelectedType(type);
  };

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!phoneNumber || phoneNumber.length < 10) {
      // Show error toast
      return;
    }

    setIsLoading(true);
    
    // Store phone and user type in session storage for OTP verification
    sessionStorage.setItem("loginPhone", phoneNumber);
    sessionStorage.setItem("userType", selectedType!);
    
    // Simulate API call to send OTP
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsLoading(false);
    router.push(`/verify-otp?phone=${phoneNumber}&type=${selectedType}`);
  };

  return (
    <>
   <Navbar/>

    <div className="min-h-screen mt-15 flex bg-gradient-to-br from-blue-50 via-white to-purple-50">
      
     {/* LEFT SIDE - BRAND SECTION */}
<div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-white to-[#1aa6b7] items-center justify-center p-10">
  
  {/* Overlay (optional for premium look) */}
  <div className="absolute inset-0 bg-black/20" />

  {/* Content Wrapper */}
  <div className="relative z-10 text-center text-white max-w-md">
    
    {/* Image */}
    <div className="mb-6">
      <Image
        src="/images/doctorp.jpg"
        alt="Doctor consulting with patient"
        width={500}
        height={500}
        className="rounded-2xl shadow-2xl object-cover"
      />
    </div>

    {/* Branding Text */}
    <h1 className="text-3xl font-bold mb-2">
      Welcome to HealthCare
    </h1>
    <p className="text-sm opacity-90">
      Smart, secure & seamless patient management system.
    </p>
  </div>
</div>
      {/* RIGHT SIDE - LOGIN FORM */}
      <div className="flex w-full lg:w-1/2 items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <div className="inline-flex items-center gap-2 mb-2">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                <span className="text-xl">🏥</span>
              </div>
              <span className="text-xl font-bold text-gray-900">HealthCare Pro</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
            <p className="text-gray-600 mt-2">Login to access your healthcare dashboard</p>
          </div>

          {/* User Type Selection */}
          {!selectedType ? (
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
                Choose Your Role
              </h2>
              <p className="text-gray-600 text-center mb-8">
                Select how you want to login
              </p>
              
              <div className="space-y-4">
                <button
                  onClick={() => handleTypeSelect("patient")}
                  className="w-full group relative overflow-hidden rounded-xl border-2 border-gray-200 p-6 hover:border-[#1aa6b7] transition-all duration-300 hover:shadow-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-[#1aa6b7] transition-colors duration-300">
                      <User className="w-7 h-7 text-[#142c5c] group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div className="flex-1 text-left">
                      <h3 className="text-lg font-semibold text-gray-900">Patient</h3>
                      <p className="text-sm text-gray-600">Book appointments, view records, manage health</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#142c5c] group-hover:translate-x-1 transition-all" />
                  </div>
                </button>

                <button
                  onClick={() => handleTypeSelect("doctor")}
                  className="w-full group relative overflow-hidden rounded-xl border-2 border-gray-200 p-6 hover:border-purple-500 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center group-hover:bg-purple-500 transition-colors duration-300">
                      <Stethoscope className="w-7 h-7 text-purple-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div className="flex-1 text-left">
                      <h3 className="text-lg font-semibold text-gray-900">Doctor</h3>
                      <p className="text-sm text-gray-600">Manage appointments, write prescriptions</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-500 group-hover:translate-x-1 transition-all" />
                  </div>
                </button>
              </div>
            </div>
          ) : (
            // Phone Number Input Form
            <div className="bg-white rounded-2xl shadow-xl p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Back Button */}
              <button
                onClick={() => setSelectedType(null)}
                className="mb-6 text-gray-500 hover:text-gray-700 flex items-center gap-2 text-sm"
              >
                ← Back to role selection
              </button>

              <div className="text-center mb-8">
                <div className={`inline-flex p-3 rounded-full mb-4 ${
                  selectedType === "patient" ? "bg-blue-100" : "bg-purple-100"
                }`}>
                  {selectedType === "patient" ? (
                    <User className={`w-6 h-6 text-blue-600`} />
                  ) : (
                    <Stethoscope className={`w-6 h-6 text-purple-600`} />
                  )}
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedType === "patient" ? "Patient Login" : "Doctor Login"}
                </h2>
                <p className="text-gray-600 mt-2">
                  Enter your phone number to receive OTP
                </p>
              </div>

              <form onSubmit={handleSendOTP}>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      required
                      pattern="[0-9+\s]{10,}"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    We&apos;ll send a verification code to this number
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 bg-gradient-to-r from-[#6dc9d3] to-[#1aa6b7] text-white rounded-xl font-medium hover:from-[#1aa6b7] hover:to-[#1aa6b7] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending OTP...
                    </div>
                  ) : (
                    "Send OTP"
                  )}
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-xs text-gray-500">
                  By continuing, you agree to our Terms of Service and Privacy Policy
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
        </>
  );
}