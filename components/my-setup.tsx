"use client"

import { useEffect, useRef, useState } from "react"

export default function MySetup() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const components = [
    { name: "9V Battery", description: "Provides DC electrical current", color: "from-orange-500 to-orange-600" },
    { name: "Graphite Electrodes", description: "Conducts electricity into water", color: "from-cyan-400 to-blue-500" },
    { name: "Electrolyte Solution", description: "Salt water for conductivity", color: "from-blue-500 to-cyan-400" },
    { name: "Test Tubes", description: "Collects hydrogen and oxygen gases", color: "from-orange-400 to-amber-500" },
  ]

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex flex-col items-center justify-center py-20 px-4 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900"
    >
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4 text-white">
        My <span className="text-cyan-400">Setup</span>
      </h2>

      <p className="text-lg text-slate-300 text-center max-w-2xl mb-16">
        A simple apparatus to demonstrate the electrolysis of water using everyday materials.
      </p>

      <div
        className={`relative w-full max-w-3xl aspect-video rounded-2xl border border-cyan-500/30 p-8 transition-all duration-700 bg-slate-800/40 backdrop-blur-sm ${
          isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
        }`}
      >
        <svg viewBox="0 0 500 300" className="w-full h-full">
          <defs>
            <linearGradient id="waterGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#00d9ff" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#0099cc" stopOpacity="0.5" />
            </linearGradient>
            <linearGradient id="batteryGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ff6600" />
              <stop offset="100%" stopColor="#ffaa00" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <style>{`
              @keyframes flowUpCathode {
                0% { cy: 220; opacity: 0; }
                10% { opacity: 1; }
                90% { opacity: 1; }
                100% { cy: 100; opacity: 0; }
              }
              @keyframes flowUpAnode {
                0% { cy: 220; opacity: 0; }
                10% { opacity: 1; }
                90% { opacity: 1; }
                100% { cy: 100; opacity: 0; }
              }
            `}</style>
          </defs>

          <rect
            x="80"
            y="60"
            width="340"
            height="200"
            rx="10"
            fill="none"
            stroke="#00d9ff"
            strokeWidth="3"
            opacity="0.6"
          />
          <rect x="85" y="100" width="330" height="155" fill="url(#waterGradient)" rx="5" />
          <g filter="url(#glow)">
            <rect
              x="160"
              y="15"
              width="80"
              height="50"
              rx="6"
              fill="url(#batteryGradient)"
              strokeWidth="2"
              stroke="#ffff00"
            />
            <text x="200" y="48" textAnchor="middle" fill="white" fontSize="20" fontWeight="bold">
              9V
            </text>
          </g>
          <line x1="200" y1="65" x2="200" y2="85" stroke="#ff6600" strokeWidth="3" strokeLinecap="round" />
          <line x1="200" y1="85" x2="320" y2="85" stroke="#ff6600" strokeWidth="3" strokeLinecap="round" />
          <line x1="320" y1="85" x2="320" y2="100" stroke="#ff6600" strokeWidth="3" strokeLinecap="round" />
          <line x1="200" y1="65" x2="200" y2="85" stroke="#00d9ff" strokeWidth="3" strokeLinecap="round" />
          <line x1="200" y1="85" x2="180" y2="85" stroke="#00d9ff" strokeWidth="3" strokeLinecap="round" />
          <line x1="180" y1="85" x2="180" y2="100" stroke="#00d9ff" strokeWidth="3" strokeLinecap="round" />

          <rect x="310" y="100" width="20" height="140" rx="3" fill="none" stroke="#ff6600" strokeWidth="3" />
          <circle cx="320" cy="95" r="5" fill="#ff6600" />
          <rect x="170" y="100" width="20" height="140" rx="3" fill="none" stroke="#00d9ff" strokeWidth="3" />
          <circle cx="180" cy="95" r="5" fill="#00d9ff" />

          {isVisible && (
            <>
              {[0, 0.33, 0.66].map((delay) => (
                <circle
                  key={`cathode-${delay}`}
                  cx="180"
                  cy="220"
                  r="4"
                  fill="#00d9ff"
                  opacity="0.8"
                  style={{
                    animation: `flowUpCathode 2.5s ease-in infinite`,
                    animationDelay: `${delay * 2.5}s`,
                  }}
                />
              ))}
              {[0, 0.33, 0.66].map((delay) => (
                <circle
                  key={`anode-${delay}`}
                  cx="320"
                  cy="220"
                  r="3"
                  fill="#ff6600"
                  opacity="0.8"
                  style={{
                    animation: `flowUpAnode 2.5s ease-in infinite`,
                    animationDelay: `${delay * 2.5}s`,
                  }}
                />
              ))}
            </>
          )}

          <rect x="160" y="70" width="35" height="85" rx="6" fill="none" stroke="#00d9ff" strokeWidth="2.5" />
          <rect x="305" y="70" width="35" height="85" rx="6" fill="none" stroke="#ff6600" strokeWidth="2.5" />
          {isVisible && (
            <>
              <rect x="162" y="95" width="31" height="35" fill="#00d9ff" opacity="0.3" rx="4" />
              <rect x="307" y="130" width="31" height="15" fill="#ff6600" opacity="0.3" rx="4" />
            </>
          )}

          <text x="180" y="280" textAnchor="middle" fill="#00d9ff" fontSize="14" fontWeight="bold">
            H₂
          </text>
          <text x="320" y="280" textAnchor="middle" fill="#ff6600" fontSize="14" fontWeight="bold">
            O₂
          </text>
          <text x="170" y="250" textAnchor="end" fill="#00d9ff" fontSize="11" opacity="0.8">
            Cathode (−)
          </text>
          <text x="330" y="250" textAnchor="start" fill="#ff6600" fontSize="11" opacity="0.8">
            Anode (+)
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-16 max-w-5xl w-full">
        {components.map((component, index) => (
          <div
            key={component.name}
            className={`relative group bg-gradient-to-br rounded-xl p-5 border border-cyan-500/20 backdrop-blur-sm transition-all duration-500 hover:border-cyan-400/60 hover:scale-105 overflow-hidden ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{
              transitionDelay: `${index * 100}ms`,
              backgroundImage: `linear-gradient(135deg, rgba(0,217,255,0.1) 0%, rgba(255,102,0,0.05) 100%)`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-transparent to-orange-500/0 group-hover:from-cyan-500/10 group-hover:to-orange-500/10 transition-all duration-500" />
            <div className="relative z-10">
              <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${component.color} mx-auto mb-3 shadow-lg`} />
              <h4 className="font-bold text-white text-sm mb-1 text-center">{component.name}</h4>
              <p className="text-xs text-slate-300 text-center">{component.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
