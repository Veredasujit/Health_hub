// components/HeroSection.tsx
'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Calendar, Video, Shield, Clock } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export function Hero() {
  const stats = [
    { label: 'Expert Doctors', value: '500+' },
    { label: 'Happy Patients', value: '50K+' },
    { label: 'Years Experience', value: '15+' },
    { label: '24/7 Support', value: 'Always' },
  ]

  const features = [
    { icon: Calendar, text: 'Easy Booking' },
    { icon: Video, text: 'Video Consultation' },
    { icon: Shield, text: 'Secure & Private' },
    { icon: Clock, text: 'Quick Response' },
  ]

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-[#142c5c] dark:text-blue-300 text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-[#142c5c] rounded-full mr-2"></span>
              Trusted Healthcare Platform
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#142c5c] dark:text-white leading-tight">
              Your Health,{' '}
              <span className="text-transparent bg-clip-text bg-[#1aa6b7]">
                Our Priority
              </span>
            </h1>
            
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-300 max-w-xl">
              Connect with top doctors, book appointments instantly, and manage your health records all in one place. Experience healthcare reimagined.
            </p>

            {/* Features */}
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-md mb-2">
                    <feature.icon className="h-5 w-5 text-blue-600" />
                  </div>
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                    {feature.text}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Button size="lg" className="group bg-[#1aa6b7]" asChild>
                <Link href="/appointments">
                  Book Appointment
                  <Calendar className="ml-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className='bg-[#142c5c] text-white'>
                <Link href="/doctors">
                  Find a Doctor
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative z-10">
                <Image
                  src="/images/doctorp.jpg"
                  alt="Doctor consulting with patient"
                  width={600}
                  height={600}
                  className="rounded-2xl shadow-2xl"
                />
              </div>
              
              

              
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}