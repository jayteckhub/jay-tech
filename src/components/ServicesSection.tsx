'use client'

import { Code2, BarChart3, Zap, BookOpen, Shield, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const services = [
  {
    icon: Code2,
    title: 'Web Development',
    description: 'Modern, responsive websites and web applications using latest technologies and best practices.',
    features: ['Frontend', 'Backend', 'Full Stack', 'Mobile Apps'],
  },
  {
    icon: BarChart3,
    title: 'Data Analysis',
    description: 'Transform raw data into actionable insights with advanced analytics and visualization.',
    features: ['Analytics', 'Visualization', 'Reporting', 'BI Solutions'],
  },
  {
    icon: Zap,
    title: 'AI Modeling',
    description: 'Machine learning and AI solutions tailored to solve your business challenges.',
    features: ['ML Models', 'Deep Learning', 'NLP', 'Computer Vision'],
  },
  {
    icon: BookOpen,
    title: 'Training Programs',
    description: 'Comprehensive training programs to upskill your team on latest technologies.',
    features: ['Web Dev', 'Data Science', 'AI/ML', 'Cloud Computing'],
  },
  {
    icon: Shield,
    title: 'Cybersecurity',
    description: 'Protect your digital assets with cutting-edge security solutions and consulting.',
    features: ['Security Audit', 'Penetration Testing', 'Compliance', 'Risk Management'],
  },
]

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive tech solutions designed to accelerate your business growth and digital transformation.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-slate-200"
              >
                {/* Icon */}
                <div className="inline-flex p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg mb-6 group-hover:shadow-lg transition-all">
                  <Icon className="text-white" size={28} />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Learn More Link */}
                <Link
                  href="#contact"
                  className="inline-flex items-center text-blue-600 font-semibold hover:text-purple-600 transition-colors group/link"
                >
                  Learn More <ArrowRight size={16} className="ml-2 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="#contact"
            className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all hover:scale-105"
          >
            Start Your Project Today
          </Link>
        </div>
      </div>
    </section>
  )
}
