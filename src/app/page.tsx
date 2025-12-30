'use client'

import { ArrowRight, Users, TrendingUp, Zap, Shield, Code2, BarChart3, Sparkles, Star, ChevronRight, Award, Globe, Target } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, MeshDistortMaterial, Float, OrbitControls, Environment } from '@react-three/drei'
import { Suspense, useRef } from 'react'
import { Mesh } from 'three'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

// Floating 3D Shapes Component
function FloatingShapes() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <Suspense fallback={null}>
        <Environment preset="city" />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <Sphere args={[1, 32, 32]} position={[-3, 0, 0]}>
            <MeshDistortMaterial
              color="#1e40af"
              attach="material"
              distort={0.3}
              speed={2}
              metalness={0.8}
              roughness={0.2}
            />
          </Sphere>
        </Float>

        <Float speed={3} rotationIntensity={0.5} floatIntensity={2}>
          <Sphere args={[0.8, 32, 32]} position={[3, 1, 0]}>
            <MeshDistortMaterial
              color="#fbbf24"
              attach="material"
              distort={0.2}
              speed={1.5}
              metalness={0.9}
              roughness={0.1}
            />
          </Sphere>
        </Float>
      </Suspense>
    </Canvas>
  )
}

// Animated 3D Cube Component
function AnimatedCube() {
  const meshRef = useRef<Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3
    }
  })

  return (
    <mesh ref={meshRef} scale={1.5}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color="#1e40af"
        metalness={0.9}
        roughness={0.1}
        emissive="#1e40af"
        emissiveIntensity={0.2}
      />
    </mesh>
  )
}

export default function Home() {
  const services = [
    {
      icon: Code2,
      title: 'Web Development',
      description: 'Full-stack web applications with modern technologies and best practices.',
      features: ['React/Next.js', 'Node.js', 'API Development', 'Database Design'],
      color: 'from-blue-900 to-blue-400',
    },
    {
      icon: BarChart3,
      title: 'Data Analytics',
      description: 'Turn your data into actionable insights with advanced analytics solutions.',
      features: ['Business Intelligence', 'Data Visualization', 'Predictive Analytics', 'Dashboards'],
      color: 'from-purple-900 to-purple-400',
    },
    {
      icon: Zap,
      title: 'AI Solutions',
      description: 'Implement AI and machine learning models to automate and optimize your business.',
      features: ['Machine Learning', 'NLP', 'Computer Vision', 'Chatbots'],
      color: 'from-yellow-600 to-yellow-400',
    },
    {
      icon: Users,
      title: 'Tech Training',
      description: 'Comprehensive training programs to upskill your team on latest technologies.',
      features: ['Web Dev', 'Data Science', 'AI/ML', 'Cloud Computing'],
      color: 'from-green-600 to-emerald-400',
    },
    {
      icon: Shield,
      title: 'Cybersecurity',
      description: 'Protect your digital assets with cutting-edge security solutions and consulting.',
      features: ['Security Audit', 'Penetration Testing', 'Compliance', 'Risk Management'],
      color: 'from-red-600 to-pink-500',
    },
    {
      icon: TrendingUp,
      title: 'IT Consulting',
      description: 'Strategic technology consulting to align IT with your business objectives.',
      features: ['Digital Strategy', 'Tech Stack', 'Architecture', 'Transformation'],
      color: 'from-indigo-600 to-indigo-400',
    },
  ];

  return (
    <main className="w-full bg-gradient-to-b from-white to-blue-50/30 overflow-hidden">
      {/* HERO SECTION */}
      <section className="min-h-screen relative pt-24 pb-20 flex items-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/20 to-purple-50/10" />
        
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-96 h-96 bg-gradient-to-r from-blue-200/10 to-purple-200/10 rounded-full blur-3xl"
              animate={{
                x: [0, 100, 0],
                y: [0, 50, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 20 + i * 5,
                repeat: Infinity,
                ease: "linear",
                delay: i * 2,
              }}
              style={{
                left: `${20 * i}%`,
                top: `${10 * i}%`,
              }}
            />
          ))}
        </div>

        {/* 3D Canvas Background */}
        <div className="hidden lg:block absolute right-0 top-0 w-1/2 h-full opacity-20">
          <Canvas>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />
            <Suspense fallback={null}>
              <AnimatedCube />
            </Suspense>
          </Canvas>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="space-y-6 sm:space-y-10"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-blue-900/10 to-purple-900/10 backdrop-blur-sm rounded-full border border-white/20 shadow-lg"
              >
                <div className="w-2 h-2 bg-blue-900 rounded-full animate-pulse" />
                <span className="text-sm font-semibold text-blue-900 tracking-wide">
                  ENTERPRISE-GRADE DIGITAL SOLUTIONS
                </span>
              </motion.div>

              {/* Headline */}
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-4"
                >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
                    Redefining
                  </h1>
                  <div className="relative">
                    <motion.h2
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="text-4xl md:text-5xl font-bold text-gray-900"
                    >
                      Digital Excellence
                      <motion.div
                        animate={{ width: ["0%", "100%"] }}
                        transition={{ delay: 0.8, duration: 1.5 }}
                        className="h-1 bg-gradient-to-r from-blue-900 to-purple-900 mt-4"
                      />
                    </motion.h2>
                  </div>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl"
                >
                  We architect digital experiences that transform businesses, 
                  powered by cutting-edge technology and visionary thinking.
                </motion.p>
              </div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-6 pt-8"
              >
                <Link href="/contact">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative px-10 py-5 bg-gradient-to-r from-blue-900 to-purple-900 text-white rounded-2xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="relative flex items-center justify-center gap-3">
                      Begin Transformation 
                      <ArrowRight className="group-hover:translate-x-2 transition-transform duration-300" size={20} />
                    </span>
                  </motion.button>
                </Link>
                
                <Link href="/portfolio">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-10 py-5 border-2 border-gray-800 text-gray-800 rounded-2xl font-bold hover:bg-gray-50/50 backdrop-blur-sm transition-all duration-300 group"
                  >
                    <span className="flex items-center justify-center gap-3">
                      Explore Work
                      <ChevronRight className="group-hover:translate-x-2 transition-transform duration-300" size={20} />
                    </span>
                  </motion.button>
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="grid grid-cols-3 gap-8 pt-12"
              >
                {[
                  { number: '500+', label: 'Global Projects', accent: 'text-blue-900' },
                  { number: '150+', label: 'Enterprise Clients', accent: 'text-purple-900' },
                  { number: '99%', label: 'Satisfaction Rate', accent: 'text-yellow-600' },
                ].map((stat, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -5 }}
                    className="text-center"
                  >
                    <div className={`text-3xl font-bold ${stat.accent} mb-2`}>{stat.number}</div>
                    <div className="text-sm text-gray-600 tracking-wide">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right 3D Visualization */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative h-[600px]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-blue-50/30 backdrop-blur-sm rounded-3xl border border-white/20 shadow-2xl" />
              
              {/* Floating 3D Sphere */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-96">
                  <FloatingShapes />
                </div>
              </div>

              {/* Floating Service Cards */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-8 left-8 w-64 bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border border-white/30"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-900 to-purple-900 rounded-lg flex items-center justify-center">
                    <Code2 className="text-white" size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Web Development</p>
                    <p className="text-sm text-gray-600">Enterprise Solutions</p>
                  </div>
                </div>
                <div className="h-2 bg-gradient-to-r from-blue-900 to-purple-900 rounded-full" />
              </motion.div>

              <motion.div
                animate={{ y: [0, -30, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-8 right-8 w-64 bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border border-white/30"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                    <Zap className="text-white" size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">AI Solutions</p>
                    <p className="text-sm text-gray-600">Intelligent Systems</p>
                  </div>
                </div>
                <div className="h-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="w-full pt-20 bg-white">
        {/* Hero */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Our <span className="text-blue-900">Services</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive tech solutions designed to accelerate your business growth and digital transformation.
            </p>
          </motion.div>
        </div>

        {/* Services Grid */}
        <section className="py-12 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            >
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ y: -10 }}
                    className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 border border-gray-200 hover:border-gray-300 overflow-hidden"
                  >
                    {/* Background Gradient */}
                    <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${service.color} rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity`} />

                    {/* Content */}
                    <div className="relative z-10">
                      {/* Icon */}
                      <motion.div
                        whileHover={{ rotate: 10, scale: 1.1 }}
                        className={`inline-flex p-3 bg-blue-900 rounded-xl mb-6 shadow-lg`}
                      >
                        {Icon && <Icon className="text-yellow-500" size={32} />}
                      </motion.div>

                      {/* Title */}
                      <h3 className="text-lg font-bold text-gray-900 mb-3">
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="text-gray-600 mb-6">
                        {service.description}
                      </p>

                      {/* Features */}
                      <ul className="space-y-2 mb-6">
                        {service.features && service.features.map((feature, idx) => (
                          <motion.li
                            key={idx}
                            whileHover={{ x: 5 }}
                            className="flex items-center text-sm text-gray-700"
                          >
                            <motion.span
                              className={`w-2 h-2 bg-yellow-500 rounded-full mr-3`}
                              animate={{ scale: [1, 1.5, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                            />
                            {feature}
                          </motion.li>
                        ))}
                      </ul>

                      {/* CTA */}
                      <Link href="/contact">
                        <motion.button
                          whileHover={{ scale: 1.05, x: 5 }}
                          whileTap={{ scale: 0.95 }}
                          className={`inline-flex items-center text-sm font-bold bg-gradient-to-r ${service.color} text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all`}
                        >
                          Learn More <ArrowRight size={16} className="ml-2" />
                        </motion.button>
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      </section>

      {/* CLIENT SHOWCASE */}
      <section className="py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Trusted by Industry Leaders</h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              Partnering with forward-thinking organizations worldwide
            </p>
          </motion.div>

          {/* Animated Client Logos */}
          <div className="relative">
            <motion.div
              animate={{ x: [0, -1000] }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="flex gap-16 py-8"
            >
              {[...Array(2)].map((_, setIdx) => (
                <div key={setIdx} className="flex gap-16">
                  {[
                    { name: 'TechCorp', color: 'blue' },
                    { name: 'DataSystems', color: 'purple' },
                    { name: 'SecureNet', color: 'green' },
                    { name: 'InnovateLabs', color: 'yellow' },
                    { name: 'CloudScale', color: 'indigo' },
                    { name: 'FutureTech', color: 'pink' },
                  ].map((client, idx) => (
                    <motion.div
                      key={`${setIdx}-${idx}`}
                      whileHover={{ scale: 1.1 }}
                      className="px-12 py-6 bg-white rounded-2xl shadow-lg border border-gray-100"
                    >
                      <div className="text-lg font-bold text-gray-900">{client.name}</div>
                    </motion.div>
                  ))}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-gray-900" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-8"
          >
            {[
              { value: '500+', label: 'Projects Delivered', icon: Target },
              { value: '99.7%', label: 'Client Satisfaction', icon: Star },
              { value: '150+', label: 'Global Clients', icon: Globe },
              { value: '10+', label: 'Years Excellence', icon: Award },
            ].map((stat, idx) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                  className="text-center"
                >
                  <motion.div
                    animate={{ rotateY: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="w-20 h-20 bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/20"
                  >
                    <Icon className="text-white" size={32} />
                  </motion.div>
                  <div className="text-4xl font-bold text-white mb-3">{stat.value}</div>
                  <div className="text-white/80 text-base">{stat.label}</div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50" />
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-64 h-64 bg-gradient-to-r from-blue-200/30 to-purple-200/30 rounded-full blur-3xl"
              animate={{
                x: [0, 100, 0],
                y: [0, -50, 0],
              }}
              transition={{
                duration: 15 + i * 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 2,
              }}
              style={{
                left: `${30 * i}%`,
                top: `${20 * i}%`,
              }}
            />
          ))}
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-900/10 to-purple-900/10 backdrop-blur-sm rounded-full border border-white/20">
              <Sparkles size={16} className="text-blue-900" />
              <span className="text-sm font-semibold text-blue-900">BEGIN YOUR JOURNEY</span>
            </div>

            <h2 className="text-6xl font-bold text-gray-900 mb-6">
              Ready to Transform Your{' '}
              <span className="bg-gradient-to-r from-blue-900 to-purple-900 bg-clip-text text-transparent">
                Digital Future?
              </span>
            </h2>

            <p className="text-base sm:text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
              Partner with us to create digital experiences that redefine what&apos;s possible for your business.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative px-12 py-6 bg-gradient-to-r from-blue-900 to-purple-900 text-white rounded-2xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300" />
                  <span className="relative flex items-center justify-center gap-3 text-base">
                    Schedule Consultation
                    <ArrowRight className="group-hover:translate-x-2 transition-transform duration-300" size={20} />
                  </span>
                </motion.button>
              </Link>

              <Link href="/case-studies">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-12 py-6 border-2 border-gray-800 text-gray-800 rounded-2xl font-bold hover:bg-gray-50/50 backdrop-blur-sm transition-all duration-300 group"
                >
                    <span className="flex items-center justify-center gap-3 text-base">
                      View Success Stories
                      <ArrowRight className="group-hover:translate-x-2 transition-transform duration-300" size={20} />
                    </span>
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}