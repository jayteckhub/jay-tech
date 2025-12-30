'use client'

import Image from 'next/image'
import { ExternalLink, Github } from 'lucide-react'
import Link from 'next/link'

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with React, Node.js, and MongoDB. Features include payment gateway integration, inventory management, and real-time analytics.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    image: 'https://images.unsplash.com/photo-1460925895917-adf4ee868e4e?w=500&h=300&fit=crop',
    link: '#',
    github: '#',
  },
  {
    title: 'Data Analytics Dashboard',
    description: 'Interactive dashboard for real-time business intelligence. Built with React, D3.js, and Python backend for data processing and ML predictions.',
    tech: ['React', 'D3.js', 'Python', 'PostgreSQL'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop',
    link: '#',
    github: '#',
  },
  {
    title: 'AI Chatbot Solution',
    description: 'Intelligent chatbot powered by GPT and custom NLP models. Integrated with customer support systems for 24/7 assistance.',
    tech: ['Python', 'TensorFlow', 'React', 'FastAPI'],
    image: 'https://images.unsplash.com/photo-1677442d019cecf3d4f3039390c53e7f992c0c12?w=500&h=300&fit=crop',
    link: '#',
    github: '#',
  },
  {
    title: 'Cloud Security Suite',
    description: 'Comprehensive security monitoring and threat detection system for cloud infrastructure with real-time alerts and compliance reporting.',
    tech: ['AWS', 'Python', 'React', 'Docker'],
    image: 'https://images.unsplash.com/photo-1614694267537-b85ca80c69c7?w=500&h=300&fit=crop',
    link: '#',
    github: '#',
  },
  {
    title: 'Mobile Banking App',
    description: 'Secure mobile banking application with biometric authentication, fund transfers, and investment portfolio management.',
    tech: ['React Native', 'Node.js', 'PostgreSQL', 'Firebase'],
    image: 'https://images.unsplash.com/photo-1512941691920-25bac120e8b8?w=500&h=300&fit=crop',
    link: '#',
    github: '#',
  },
  {
    title: 'Predictive Analytics Engine',
    description: 'Machine learning system for demand forecasting and trend analysis. Helps businesses make data-driven decisions.',
    tech: ['Python', 'Scikit-learn', 'FastAPI', 'Plotly'],
    image: 'https://images.unsplash.com/photo-1599507593887-5b169286ba5a?w=500&h=300&fit=crop',
    link: '#',
    github: '#',
  },
]

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Our Portfolio
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Showcase of successful projects that transformed businesses through innovative technology solutions.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-200 group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-600 to-purple-600">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={500}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-4">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-xs font-semibold bg-blue-100 text-blue-800 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex space-x-4">
                  <Link
                    href={project.link}
                    className="flex-1 flex items-center justify-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all text-sm font-semibold"
                  >
                    <ExternalLink size={16} className="mr-2" />
                    View Project
                  </Link>
                  <Link
                    href={project.github}
                    className="flex-1 flex items-center justify-center px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-all text-sm font-semibold"
                  >
                    <Github size={16} className="mr-2" />
                    Code
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
