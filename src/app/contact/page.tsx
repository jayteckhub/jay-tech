'use client'

import { useState, FormEvent } from 'react'
import { Mail, Phone, MapPin, Send, Check } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    await new Promise(resolve => setTimeout(resolve, 1500))

    setSubmitted(true)
    setFormData({ name: '', email: '', phone: '', service: '', message: '' })

    setTimeout(() => {
      setSubmitted(false)
    }, 5000)

    setIsSubmitting(false)
  }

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

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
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
              Get In <span className="text-blue-900">Touch</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
              Ready to start your next project? Let's talk about how we can help your business succeed.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12"
          >
            {[
              {
                icon: Mail,
                title: 'Email',
                items: ['info@jaytech.com', 'support@jaytech.com'],
                color: 'from-blue-600 to-blue-400',
              },
              {
                icon: Phone,
                title: 'Phone',
                items: ['+1 (555) 123-4567', '+1 (555) 987-6543'],
                color: 'from-yellow-500 to-orange-400',
              },
              {
                icon: MapPin,
                title: 'Location',
                items: ['123 Tech Street', 'San Francisco, CA 94105'],
                color: 'from-purple-600 to-pink-500',
              },
            ].map((contact, idx) => {
              const Icon = contact.icon
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                  className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-200"
                >
                  <motion.div
                    className={`inline-flex p-3 bg-gradient-to-r ${contact.color} rounded-xl mb-6 shadow-lg`}
                    whileHover={{ rotate: 10, scale: 1.1 }}
                  >
                    <Icon className="text-white" size={28} />
                  </motion.div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">
                    {contact.title}
                  </h3>
                  {contact.items.map((item, i) => (
                    <p key={i} className="text-gray-600 font-medium">
                      {item}
                    </p>
                  ))}
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-12 sm:py-20 bg-gradient-to-br from-white via-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-2xl p-8 shadow-2xl border border-gray-200"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Send us a Message</h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <motion.div whileHover={{ scale: 1.02 }}>
                  <label htmlFor="name" className="block text-sm font-bold text-gray-900 mb-3">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
                    placeholder="John Doe"
                  />
                </motion.div>

                {/* Email */}
                <motion.div whileHover={{ scale: 1.02 }}>
                  <label htmlFor="email" className="block text-sm font-bold text-gray-900 mb-3">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
                    placeholder="john@example.com"
                  />
                </motion.div>

                {/* Phone */}
                <motion.div whileHover={{ scale: 1.02 }}>
                  <label htmlFor="phone" className="block text-sm font-bold text-gray-900 mb-3">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
                    placeholder="+1 (555) 123-4567"
                  />
                </motion.div>

                {/* Service */}
                <motion.div whileHover={{ scale: 1.02 }}>
                  <label htmlFor="service" className="block text-sm font-bold text-gray-900 mb-3">
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all bg-white"
                  >
                    <option value="">Select a service</option>
                    <option value="web">Web Development</option>
                    <option value="data">Data Analysis</option>
                    <option value="ai">AI Modeling</option>
                    <option value="training">Training Programs</option>
                    <option value="cybersecurity">Cybersecurity</option>
                  </select>
                </motion.div>

                {/* Message */}
                <motion.div whileHover={{ scale: 1.02 }}>
                  <label htmlFor="message" className="block text-sm font-bold text-gray-900 mb-3">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </motion.div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-yellow-500 text-white rounded-xl font-bold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-base"
                >
                  {isSubmitting ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="inline-block mr-2"
                      >
                        ⏳
                      </motion.span>
                      Sending...
                    </>
                  ) : submitted ? (
                    <>
                      <Check size={24} className="mr-2" />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <Send size={20} className="mr-2" />
                      Send Message
                    </>
                  )}
                </motion.button>

                {/* Success Message */}
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-green-50 border-2 border-green-200 rounded-xl text-green-800 text-center font-bold flex items-center justify-center"
                  >
                    <Check size={20} className="mr-2" />
                    Message sent successfully! We'll get back to you soon.
                  </motion.div>
                )}
              </form>
            </motion.div>

            {/* Why Contact Us */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Why Work With Us?</h3>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-6"
              >
                {[
                  { number: '01', title: 'Expert Team', description: 'Work with seasoned professionals who have delivered 500+ successful projects.' },
                  { number: '02', title: 'Fast Response', description: 'We respond to inquiries within 24 hours and provide quick project estimates.' },
                  { number: '03', title: 'Quality Assured', description: 'Every project goes through rigorous quality assurance and testing.' },
                  { number: '04', title: 'Ongoing Support', description: 'Get continuous support and maintenance after project launch.' },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ x: 10 }}
                    className="flex space-x-4 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all border border-gray-200"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                      className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-600 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg"
                    >
                      <span className="text-white font-bold text-xl">{item.number}</span>
                    </motion.div>
                    <div>
                      <h4 className="text-base font-bold text-gray-900 mb-2">{item.title}</h4>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-yellow-50 border-2 border-blue-200 rounded-xl"
              >
                <p className="text-sm text-gray-700 mb-4">
                  <span className="font-bold">Average Response Time:</span> Less than 1 hour
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-bold">Client Satisfaction:</span> 98%
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  )
}
