
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function HeroSection() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    setVisible(true)
  }, [])

  return (
    <section
      className="relative min-h-screen flex items-center justify-center bg-black"
      style={{
        backgroundImage: 'url(/hero-bg.jpg)', // Place your image in public/hero-bg.jpg
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70" />
      {/* Content */}
      <div
        className={`relative z-10 flex flex-col items-center justify-center text-center px-4 py-24 transition-opacity duration-1000 ${visible ? 'opacity-100' : 'opacity-0'}`}
      >
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg">
          Unleash Your Digital Potential
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl">
          Innovative web solutions, creative design, and expert strategy for your business success.
        </p>
        <Link href="/contact">
          <button className="px-10 py-4 bg-blue-700 text-white rounded-full font-bold shadow-xl hover:bg-blue-900 transition-all text-lg">
            Start Your Project
          </button>
        </Link>
      </div>
    </section>
  )
}
