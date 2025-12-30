'use client'

import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { Menu, X, ChevronRight, Sparkles, Zap, Grid3x3, Circle, Hexagon } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from './Logo'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hoveredLink, setHoveredLink] = useState<string | null>(null)
  const [activeLink, setActiveLink] = useState('/')
  const [scrollProgress, setScrollProgress] = useState(0)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
      
      const scrollTop = window.scrollY
      const docHeight = document.body.scrollHeight - window.innerHeight
      const progress = (scrollTop / docHeight) * 100
      setScrollProgress(progress)
    }
    
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setActiveLink(window.location.pathname)
    }
  }, [])

  const navLinks = [
    { href: '/', label: 'Home', icon: Sparkles },
    { href: '/services', label: 'Services', icon: Zap },
    { href: '/portfolio', label: 'Portfolio', icon: Grid3x3 },
    { href: '/about', label: 'About', icon: Circle },
    { href: '/contact', label: 'Contact', icon: Hexagon },
  ]

  return (
    <>
      {/* Main Navbar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/80 backdrop-blur-xl shadow-2xl border-b border-white/20'
            : 'bg-gradient-to-b from-white/95 to-white/80 backdrop-blur-md'
        }`}
      >
        {/* Top Accent Line */}
        <motion.div
          animate={{ width: scrolled ? '100%' : '30%' }}
          transition={{ duration: 0.5 }}
          className="h-1 bg-gradient-to-r from-blue-900 via-purple-900 to-yellow-500 mx-auto"
        />

        <div className="w-full px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            {/* Logo */}
            <Link href="/" className="group relative flex-shrink-0">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center"
              >
                <Logo size="sm" withText={true} />
              </motion.div>
            </Link>

            {/* Spacer for Desktop Navigation */}
            <div className="hidden md:flex items-center justify-center flex-1">
              <div className="flex items-center gap-1 lg:gap-2">
                {navLinks.map((link, index) => {
                  const Icon = link.icon
                  const isActive = activeLink === link.href
                  
                  return (
                    <Link key={link.href} href={link.href}>
                      <motion.div
                        whileHover={{ y: -2 }}
                        onClick={() => setActiveLink(link.href)}
                        className={`relative px-3 lg:px-4 py-2 rounded-lg transition-all ${
                          isActive ? 'text-blue-900 bg-blue-50' : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <div className="flex items-center gap-1 lg:gap-2">
                          <Icon size={16} />
                          <span className="text-xs lg:text-sm font-medium whitespace-nowrap">{link.label}</span>
                        </div>
                        {isActive && (
                          <motion.div
                            layoutId="activeIndicator"
                            className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-blue-900 rounded-full"
                          />
                        )}
                      </motion.div>
                    </Link>
                  )
                })}
              </div>
            </div>

            {/* Desktop CTA Button */}
            <div className="hidden md:block flex-shrink-0">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative overflow-hidden group px-4 lg:px-6 py-2 lg:py-2.5 rounded-xl text-xs lg:text-sm font-semibold bg-gradient-to-r from-blue-900 to-purple-900 text-white hover:shadow-lg transition-all"
                >
                  <span className="relative flex items-center justify-center gap-2">
                    Start
                    <ChevronRight size={14} />
                  </span>
                </motion.button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="md:hidden relative flex-shrink-0 p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X size={24} className="text-gray-800" />
              ) : (
                <Menu size={24} className="text-gray-800" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden bg-white border-t border-gray-200"
              ref={menuRef}
            >
              <div className="px-3 py-3 space-y-2 max-h-[calc(100vh-4rem)] overflow-y-auto">
                {navLinks.map((link) => {
                  const Icon = link.icon
                  const isActive = activeLink === link.href
                  
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => {
                        setIsOpen(false)
                        setActiveLink(link.href)
                      }}
                    >
                      <motion.div
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.98 }}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                          isActive
                            ? 'bg-blue-50 text-blue-900'
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <Icon size={18} className="flex-shrink-0" />
                        <span className="text-sm font-medium flex-grow">{link.label}</span>
                        <ChevronRight size={16} className="flex-shrink-0 opacity-50" />
                      </motion.div>
                    </Link>
                  )
                })}
                
                {/* Mobile CTA */}
                <div className="pt-2 mt-2 border-t border-gray-200">
                  <Link href="/contact" onClick={() => setIsOpen(false)}>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-2.5 bg-gradient-to-r from-blue-900 to-purple-900 text-white rounded-lg font-semibold text-sm hover:shadow-lg transition-all"
                    >
                      Start Project
                    </motion.button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll Progress */}
        {typeof window !== 'undefined' && (
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: `${scrollProgress}%` }}
            transition={{ duration: 0.1 }}
            className="h-0.5 bg-gradient-to-r from-blue-900 to-purple-900 absolute bottom-0 left-0"
          />
        )}
      </motion.nav>
    </>
  )
}