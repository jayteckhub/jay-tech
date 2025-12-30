interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  withText?: boolean
}

export default function Logo({ size = 'md', withText = false }: LogoProps) {
  const sizes = {
    sm: { svg: 'w-8 h-8', text: 'text-base' },
    md: { svg: 'w-10 h-10', text: 'text-lg' },
    lg: { svg: 'w-12 h-12', text: 'text-xl' },
  }

  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`${sizes[size].svg} drop-shadow-lg`}
        >
          {/* Outer gradient circle background */}
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e40af" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
          
          {/* Main Circle Background with gradient */}
          <circle cx="20" cy="20" r="18" fill="url(#logoGradient)" />
          
          {/* Inner accent circle */}
          <circle cx="20" cy="20" r="16" fill="none" stroke="#fbbf24" strokeWidth="0.8" opacity="0.8" />
          
          {/* Tech circuit pattern - forming a modern "H" shape */}
          {/* Left vertical line */}
          <path
            d="M 12 15 L 12 25"
            stroke="#fbbf24"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          
          {/* Right vertical line */}
          <path
            d="M 28 15 L 28 25"
            stroke="#fbbf24"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          
          {/* Center horizontal connector */}
          <path
            d="M 12 20 L 28 20"
            stroke="#fbbf24"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          
          {/* Decorative nodes */}
          <circle cx="12" cy="15" r="1.2" fill="#fbbf24" />
          <circle cx="12" cy="25" r="1.2" fill="#fbbf24" />
          <circle cx="28" cy="15" r="1.2" fill="#fbbf24" />
          <circle cx="28" cy="25" r="1.2" fill="#fbbf24" />
          <circle cx="20" cy="20" r="1.5" fill="#fbbf24" />
          
          {/* Corner accent dots */}
          <circle cx="14" cy="12" r="0.6" fill="#fbbf24" opacity="0.6" />
          <circle cx="26" cy="12" r="0.6" fill="#fbbf24" opacity="0.6" />
          <circle cx="14" cy="28" r="0.6" fill="#fbbf24" opacity="0.6" />
          <circle cx="26" cy="28" r="0.6" fill="#fbbf24" opacity="0.6" />
        </svg>
      </div>
      
      {withText && (
        <div className="flex flex-col">
          <span className={`font-black bg-gradient-to-r from-blue-900 to-purple-900 bg-clip-text text-transparent leading-tight ${
            size === 'sm' ? 'text-xs' :
            size === 'md' ? 'text-lg' :
            'text-xl'
          }`}>
            JayTech
          </span>
          <span className={`font-semibold text-yellow-600 tracking-wide leading-tight ${
            size === 'sm' ? 'text-[0.55rem]' :
            size === 'md' ? 'text-xs' :
            'text-xs'
          }`}>Hub</span>
        </div>
      )}
    </div>
  )
}
