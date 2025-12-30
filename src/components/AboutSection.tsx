'use client'

import { CheckCircle2 } from 'lucide-react'

const teamMembers = [
  {
    name: 'Sarah Johnson',
    role: 'CEO & Founder',
    bio: '15+ years in tech, passionate about innovation',
    image: '👩‍💼',
  },
  {
    name: 'Michael Chen',
    role: 'CTO',
    bio: 'Expert in cloud architecture and AI/ML',
    image: '👨‍💻',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Lead Designer',
    bio: 'Award-winning UX/UI designer',
    image: '👩‍🎨',
  },
  {
    name: 'James Wilson',
    role: 'Security Head',
    bio: 'Certified cybersecurity specialist',
    image: '👨‍🔬',
  },
]

const achievements = [
  { number: '500+', label: 'Projects Completed' },
  { number: '150+', label: 'Happy Clients' },
  { number: '75+', label: 'Team Members' },
  { number: '10+', label: 'Years Experience' },
]

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            About Jay Tech
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            We are a team of passionate technologists dedicated to delivering innovative solutions that drive business success.
          </p>
        </div>

        {/* Company Story */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Story</h3>
            <p className="text-gray-600 mb-4">
              Founded in 2014, Jay Tech started with a simple vision: to bring cutting-edge technology solutions to businesses of all sizes. What began as a small team of passionate developers has grown into a comprehensive tech powerhouse.
            </p>
            <p className="text-gray-600 mb-4">
              Today, we specialize in five core areas: web development, data analysis, AI modeling, professional training, and cybersecurity. Our diverse portfolio showcases successful transformations across industries.
            </p>
            <p className="text-gray-600">
              We believe in building long-term partnerships with our clients, understanding their unique challenges, and delivering solutions that exceed expectations.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-8 text-center border border-blue-200"
              >
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {achievement.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {achievement.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-12 mb-20 border border-blue-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Why Choose Jay Tech?</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              'Expert team with 10+ years of industry experience',
              'Cutting-edge technologies and best practices',
              'Transparent communication and agile methodology',
              'Proven track record with 150+ satisfied clients',
              '24/7 support and maintenance services',
              'Cost-effective solutions without compromising quality',
            ].map((reason, index) => (
              <div key={index} className="flex items-start space-x-4">
                <CheckCircle2 className="text-green-500 mt-1 flex-shrink-0" size={24} />
                <span className="text-gray-700 font-medium">{reason}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-12 text-center">Our Leadership Team</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="text-center bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-8 border border-slate-200"
              >
                <div className="text-5xl mb-4">{member.image}</div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">
                  {member.name}
                </h4>
                <p className="text-blue-600 font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
