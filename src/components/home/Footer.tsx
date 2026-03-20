// components/Footer.tsx
'use client'

import Link from 'next/link'
import { 
  Stethoscope, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Clock
} from 'lucide-react'


export function Footer() {
  const quickLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Find a Doctor', href: '/doctors' },
    { name: 'Services', href: '/services' },
    { name: 'Contact', href: '/contact' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Blog', href: '/blog' },
  ]

  const forPatients = [
    { name: 'Book Appointment', href: '/appointments' },
    { name: 'Patient Portal', href: '/patient' },
    { name: 'Insurance Info', href: '/insurance' },
    { name: 'Medical Records', href: '/records' },
    { name: 'Prescriptions', href: '/prescriptions' },
  ]

  const forDoctors = [
    { name: 'Doctor Portal', href: '/doctor' },
    { name: 'Careers', href: '/careers' },
    { name: 'Partner With Us', href: '/partner' },
    { name: 'Resources', href: '/resources' },
  ]

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ]

  const contactInfo = [
    { icon: MapPin, text: '123 Healthcare Ave, Medical District, NY 10001' },
    { icon: Phone, text: '+1 (555) 123-4567' },
    { icon: Mail, text: 'info@medicare.com' },
    { icon: Clock, text: '24/7 Emergency Care' },
  ]

  return (
    <footer className="bg-gray-900 text-gray-300">
      
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Stethoscope className="h-8 w-8 text-blue-500" />
              <span className="font-bold text-xl text-white">
                Medi<span className="text-blue-500">Care</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 mb-4">
              Providing quality healthcare with compassion and expertise. Your trusted partner in health and wellness.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  className="text-gray-400 hover:text-blue-500 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-blue-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Patients */}
          <div>
            <h4 className="text-white font-semibold mb-4">For Patients</h4>
            <ul className="space-y-2">
              {forPatients.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-blue-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Doctors */}
          <div>
            <h4 className="text-white font-semibold mb-4">For Doctors</h4>
            <ul className="space-y-2">
              {forDoctors.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-blue-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              {contactInfo.map((item, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <item.icon className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-400">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>
              © {new Date().getFullYear()} MediCare. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="hover:text-blue-500 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-blue-500 transition-colors">
                Terms of Service
              </Link>
              <Link href="/cookies" className="hover:text-blue-500 transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}