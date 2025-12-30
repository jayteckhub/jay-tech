'use client'

import { Mail, Phone, Linkedin, Twitter, Github } from 'lucide-react'
import { motion } from 'framer-motion'
import Logo from './Logo'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center space-x-3 mb-6">
              <Logo size="md" withText={true} />
            </div>
            <p className="text-gray-400 text-sm">
              Innovative tech solutions that transform your business with cutting-edge technology.
            </p>
          </motion.div>

          {/* Services */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <h3 className="font-bold text-base mb-6 text-white">Services</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              {['Web Development', 'Data Analysis', 'AI Modeling', 'Cybersecurity', 'Training'].map((service, idx) => (
                <li key={idx}>
                  <motion.a
                    href="/"
                    whileHover={{ x: 5, color: '#FCD34D' }}
                    className="transition-colors inline-block"
                  >
                    {service}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <h3 className="font-bold text-base mb-6 text-white">Company</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              {['About Us', 'Portfolio', 'Contact', 'Blog'].map((item, idx) => (
                <li key={idx}>
                  <motion.a
                    href="/"
                    whileHover={{ x: 5, color: '#FCD34D' }}
                    className="transition-colors inline-block"
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
            <h3 className="font-bold text-base mb-6 text-white">Contact</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-center space-x-2 hover:text-yellow-500 transition-colors">
                <Mail size={16} />
                <span>info@jaytech.com</span>
              </li>
              <li className="flex items-center space-x-2 hover:text-yellow-500 transition-colors">
                <Phone size={16} />
                <span>+1 (555) 123-4567</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="border-t border-gray-800 py-8 origin-left">
          {/* Social Links */}
          <div className="flex justify-center space-x-8 mb-8">
            {[
              { icon: Linkedin, color: 'hover:text-yellow-500' },
              { icon: Twitter, color: 'hover:text-yellow-500' },
              { icon: Github, color: 'hover:text-yellow-500' },
            ].map((social, idx) => {
              const Icon = social.icon
              return (
                <motion.a
                  key={idx}
                  href="#"
                  whileHover={{ scale: 1.3, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className={`text-gray-400 transition-colors ${social.color}`}
                >
                  <Icon size={24} />
                </motion.a>
              )
            })}
          </div>

          {/* Copyright */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="text-center text-gray-600 text-sm">
            <p>&copy; {currentYear} Jay Tech. All rights reserved.</p>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  )
}
