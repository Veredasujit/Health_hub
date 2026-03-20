// components/ServicesSection.tsx
'use client'

import { motion } from 'framer-motion'
import { 
  Heart, 
  Brain, 
  Bone, 
  Eye, 
  Baby, 
  Stethoscope,
  Activity,
  Microscope
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const services = [
  {
    icon: Heart,
    title: 'Cardiology',
    description: 'Expert heart care with modern diagnostic techniques and treatments.',
    color: 'from-red-500 to-pink-500',
    doctors: 25,
  },
  {
    icon: Brain,
    title: 'Neurology',
    description: 'Comprehensive care for brain, spine, and nervous system disorders.',
    color: 'from-purple-500 to-indigo-500',
    doctors: 18,
  },
  {
    icon: Bone,
    title: 'Orthopedics',
    description: 'Specialized treatment for bone, joint, and muscle conditions.',
    color: 'from-blue-500 to-cyan-500',
    doctors: 22,
  },
  {
    icon: Eye,
    title: 'Ophthalmology',
    description: 'Complete eye care services from routine checkups to surgery.',
    color: 'from-green-500 to-emerald-500',
    doctors: 15,
  },
  {
    icon: Baby,
    title: 'Pediatrics',
    description: 'Compassionate healthcare for children from infancy to adolescence.',
    color: 'from-yellow-500 to-orange-500',
    doctors: 30,
  },
  {
    icon: Stethoscope,
    title: 'General Medicine',
    description: 'Primary care and preventive health services for all ages.',
    color: 'from-teal-500 to-cyan-500',
    doctors: 40,
  },
]

export function Service() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Medical Services
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            We offer a wide range of specialized healthcare services to meet all your medical needs
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="group relative overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer">
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.color} p-2.5 mb-4`}>
                    <service.icon className="w-full h-full text-white" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-400">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Activity className="h-4 w-4 text-blue-600" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {service.doctors} Specialists
                      </span>
                    </div>
                    <Button variant="ghost" size="sm" className="group/btn" asChild>
                      <Link href={`/services/${service.title.toLowerCase()}`}>
                        Learn More
                        <span className="ml-2 group-hover/btn:translate-x-1 transition-transform">→</span>
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button size="lg" variant="outline" asChild>
            <Link href="/services">
              View All Services
              <Microscope className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}