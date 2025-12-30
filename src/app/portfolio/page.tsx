'use client'

import { ExternalLink, Github } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with React, Node.js, and MongoDB. Features include payment gateway integration, inventory management, and real-time analytics.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    gradient: 'from-blue-600 to-cyan-500',
    icon: '🛒',
    category: 'Web Development',
  },
  {
    title: 'Data Analytics Dashboard',
    description: 'Interactive dashboard for real-time business intelligence. Built with React, D3.js, and Python backend for data processing and ML predictions.',
    tech: ['React', 'D3.js', 'Python', 'PostgreSQL'],
    gradient: 'from-purple-600 to-pink-500',
    icon: '📊',
    category: 'Data Analysis',
  },
  {
    title: 'AI Chatbot Solution',
    description: 'Intelligent chatbot powered by GPT and custom NLP models. Integrated with customer support systems for 24/7 assistance.',
    tech: ['Python', 'TensorFlow', 'React', 'FastAPI'],
    gradient: 'from-yellow-500 to-orange-500',
    icon: '🤖',
    category: 'AI Modeling',
  },
  {
    title: 'Cloud Security Suite',
    description: 'Comprehensive security monitoring and threat detection system for cloud infrastructure with real-time alerts and compliance reporting.',
    tech: ['AWS', 'Python', 'React', 'Docker'],
    gradient: 'from-red-600 to-pink-600',
    icon: '🔒',
    category: 'Cybersecurity',
  },
  {
    title: 'Mobile Banking App',
    description: 'Secure mobile banking application with biometric authentication, fund transfers, and investment portfolio management.',
    tech: ['React Native', 'Node.js', 'PostgreSQL', 'Firebase'],
    gradient: 'from-green-600 to-teal-500',
    icon: '💳',
    category: 'Web Development',
  },
  {
    title: 'Predictive Analytics Engine',
    description: 'Machine learning system for demand forecasting and trend analysis. Helps businesses make data-driven decisions.',
    tech: ['Python', 'Scikit-learn', 'FastAPI', 'Plotly'],
    gradient: 'from-indigo-600 to-blue-500',
    icon: '🔮',
    category: 'Data Analysis',
  },
]

export default function PortfolioPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const projectVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  }

  return (
    <main className="w-full pt-20 bg-white">
      {/* Hero */}
      <section className="min-h-80 bg-white py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              Our <span className="text-blue-900">Portfolio</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
              Showcase of successful projects that transformed businesses through innovative technology solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={projectVariants}
                whileHover={{ y: -15 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 flex flex-col h-full"
              >
                {/* Gradient Header with Icon */}
                <div className={`relative h-48 overflow-hidden bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ duration: 0.4 }}
                    className="text-7xl"
                  >
                    {project.icon}
                  </motion.div>
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  {/* Category Badge */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold mb-3 w-fit"
                  >
                    {project.category}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm mb-4 flex-grow">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, idx) => (
                      <motion.span
                        key={idx}
                        whileHover={{ scale: 1.05 }}
                        className="px-3 py-1 text-xs font-semibold bg-gradient-to-r from-blue-100 to-yellow-100 text-blue-700 rounded-full"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 flex items-center justify-center px-4 py-2 bg-gradient-to-r from-blue-600 to-yellow-500 text-white rounded-lg hover:shadow-lg transition-all text-sm font-semibold"
                    >
                      <ExternalLink size={16} className="mr-2" />
                      View
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 flex items-center justify-center px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-all text-sm font-semibold"
                    >
                      <Github size={16} className="mr-2" />
                      Code
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  )
}
