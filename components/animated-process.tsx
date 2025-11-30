"use client"

import { useEffect, useRef, useState } from "react"

export default function AnimatedProcess() {
  const sectionRef = useRef<HTMLElement>(null)
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const sectionHeight = rect.height
      const viewportHeight = window.innerHeight

      const scrollProgress = Math.max(0, Math.min(1, (viewportHeight - rect.top) / (sectionHeight + viewportHeight)))
      const step = Math.min(4, Math.floor(scrollProgress * 5))
      setCurrentStep(step)
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const steps = [
    { title: "Power On", description: "Battery provides electrical current to the electrodes" },
    { title: "Ion Movement", description: "H⁺ ions move to cathode, OH⁻ ions move to anode" },
    { title: "Gas Formation", description: "Hydrogen bubbles at cathode, oxygen at anode" },
    { title: "Collection", description: "Gases collect in inverted test tubes" },
  ]

  return (
    <section
      ref={sectionRef}
      className="min-h-[200vh] relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"
    >
      <div className="sticky top-0 min-h-screen flex flex-col items-center justify-center py-20 px-4">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4 text-white">
          The <span className="text-cyan-400">Process</span>
        </h2>

        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-7xl w-full mt-8">
          <div className="relative w-full lg:w-1/2 max-w-md aspect-square rounded-2xl border border-cyan-500/30 p-8 bg-slate-800/40 backdrop-blur-sm">
            <svg viewBox="0 0 400 400" className="w-full h-full">
              <defs>
                <linearGradient id="processBatteryGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ff6600" />
                  <stop offset="100%" stopColor="#ffaa00" />
                </linearGradient>
                <linearGradient id="processWaterGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#00d9ff" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#0099cc" stopOpacity="0.4" />
                </linearGradient>
                <filter id="processGlow">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Container */}
              <rect
                x="100"
                y="100"
                width="240"
                height="200"
                rx="10"
                fill="none"
                stroke="#00d9ff"
                strokeWidth="2.5"
                opacity="0.6"
              />
              <rect x="105" y="140" width="230" height="150" fill="url(#processWaterGradient)" rx="5" />

              {/* Battery */}
              <g filter="url(#processGlow)">
                <rect
                  x="140"
                  y="25"
                  width="80"
                  height="50"
                  rx="6"
                  fill="url(#processBatteryGradient)"
                  strokeWidth="2"
                  stroke="#ffff00"
                  opacity={currentStep >= 1 ? 1 : 0.4}
                  className={currentStep >= 1 ? "animate-pulse" : ""}
                />
                <text
                  x="180"
                  y="58"
                  textAnchor="middle"
                  fill="white"
                  fontSize="18"
                  fontWeight="bold"
                  opacity={currentStep >= 1 ? 1 : 0.5}
                >
                  9V
                </text>
              </g>

              {/* Positive wire (right) - Orange with animation */}
              <line
                x1="180"
                y1="75"
                x2="180"
                y2="95"
                stroke={currentStep >= 1 ? "#ff6600" : "#666"}
                strokeWidth="3"
                strokeLinecap="round"
                className={currentStep >= 1 ? "animate-pulse" : ""}
              />
              <line
                x1="180"
                y1="95"
                x2="280"
                y2="95"
                stroke={currentStep >= 1 ? "#ff6600" : "#666"}
                strokeWidth="3"
                strokeLinecap="round"
                className={currentStep >= 1 ? "animate-pulse" : ""}
              />
              <line
                x1="280"
                y1="95"
                x2="280"
                y2="140"
                stroke={currentStep >= 1 ? "#ff6600" : "#666"}
                strokeWidth="3"
                strokeLinecap="round"
                className={currentStep >= 1 ? "animate-pulse" : ""}
              />

              {/* Negative wire (left) - Cyan with animation */}
              <line
                x1="200"
                y1="75"
                x2="200"
                y2="95"
                stroke={currentStep >= 1 ? "#00d9ff" : "#666"}
                strokeWidth="3"
                strokeLinecap="round"
                className={currentStep >= 1 ? "animate-pulse" : ""}
              />
              <line
                x1="200"
                y1="95"
                x2="120"
                y2="95"
                stroke={currentStep >= 1 ? "#00d9ff" : "#666"}
                strokeWidth="3"
                strokeLinecap="round"
                className={currentStep >= 1 ? "animate-pulse" : ""}
              />
              <line
                x1="120"
                y1="95"
                x2="120"
                y2="140"
                stroke={currentStep >= 1 ? "#00d9ff" : "#666"}
                strokeWidth="3"
                strokeLinecap="round"
                className={currentStep >= 1 ? "animate-pulse" : ""}
              />

              {/* Cathode (Negative) - Left electrode */}
              <rect
                x="110"
                y="140"
                width="20"
                height="140"
                rx="3"
                fill="none"
                stroke="#00d9ff"
                strokeWidth="3"
                opacity={currentStep >= 1 ? 1 : 0.5}
              />
              <circle cx="120" cy="135" r="6" fill="#00d9ff" opacity={currentStep >= 1 ? 1 : 0.3} />

              {/* Anode (Positive) - Right electrode */}
              <rect
                x="270"
                y="140"
                width="20"
                height="140"
                rx="3"
                fill="none"
                stroke="#ff6600"
                strokeWidth="3"
                opacity={currentStep >= 1 ? 1 : 0.5}
              />
              <circle cx="280" cy="135" r="6" fill="#ff6600" opacity={currentStep >= 1 ? 1 : 0.3} />

              {/* Ion movement animations */}
              {currentStep >= 2 && (
                <>
                  <text x="160" y="170" fill="#00d9ff" fontSize="12" fontWeight="bold" className="animate-pulse">
                    H⁺→
                  </text>
                  <text x="220" y="200" fill="#ff6600" fontSize="12" fontWeight="bold" className="animate-pulse">
                    ←OH⁻
                  </text>
                </>
              )}

              {/* Hydrogen bubbles at cathode (Step 3) */}
              {currentStep >= 3 && (
                <>
                  <circle cx="120" cy="160" r="4" fill="#00d9ff" opacity="0.8" className="animate-ping" />
                  <circle
                    cx="115"
                    cy="185"
                    r="3"
                    fill="#00d9ff"
                    opacity="0.6"
                    className="animate-ping"
                    style={{ animationDelay: "0.3s" }}
                  />
                  <circle
                    cx="125"
                    cy="210"
                    r="3.5"
                    fill="#00d9ff"
                    opacity="0.7"
                    className="animate-ping"
                    style={{ animationDelay: "0.6s" }}
                  />
                </>
              )}

              {/* Oxygen bubbles at anode (Step 3) */}
              {currentStep >= 3 && (
                <>
                  <circle
                    cx="280"
                    cy="175"
                    r="3"
                    fill="#ff6600"
                    opacity="0.8"
                    className="animate-ping"
                    style={{ animationDelay: "0.15s" }}
                  />
                  <circle
                    cx="285"
                    cy="200"
                    r="2.5"
                    fill="#ff6600"
                    opacity="0.6"
                    className="animate-ping"
                    style={{ animationDelay: "0.45s" }}
                  />
                  <circle
                    cx="275"
                    cy="220"
                    r="3"
                    fill="#ff6600"
                    opacity="0.7"
                    className="animate-ping"
                    style={{ animationDelay: "0.75s" }}
                  />
                </>
              )}

              {/* Test tubes */}
              <rect x="100" y="115" width="35" height="80" rx="6" fill="none" stroke="#00d9ff" strokeWidth="2.5" />
              <rect x="265" y="115" width="35" height="80" rx="6" fill="none" stroke="#ff6600" strokeWidth="2.5" />

              {/* Gas collection (Step 4) */}
              {currentStep >= 4 && (
                <>
                  <rect x="102" y="135" width="31" height="35" fill="#00d9ff" opacity="0.35" rx="4" />
                  <rect x="267" y="160" width="31" height="20" fill="#ff6600" opacity="0.35" rx="4" />
                </>
              )}

              {/* Labels */}
              <text x="117" y="290" textAnchor="middle" fill="#00d9ff" fontSize="14" fontWeight="bold" opacity="0.9">
                H₂
              </text>
              <text x="282" y="290" textAnchor="middle" fill="#ff6600" fontSize="14" fontWeight="bold" opacity="0.9">
                O₂
              </text>
            </svg>
          </div>

          <div className="flex flex-col gap-4 w-full lg:w-1/2 max-w-md">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`relative group flex items-start gap-4 p-5 rounded-xl border backdrop-blur-sm transition-all duration-500 overflow-hidden ${
                  currentStep > index
                    ? "bg-cyan-500/15 border-cyan-400/60 scale-100"
                    : currentStep === index
                      ? "bg-cyan-500/20 border-cyan-400 scale-100"
                      : "bg-slate-800/40 border-slate-700/50 opacity-50 scale-95"
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/0 to-orange-500/0 group-hover:from-cyan-500/10 group-hover:to-orange-500/10 transition-all duration-500" />
                <div
                  className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold shrink-0 transition-all duration-300 ${
                    currentStep > index
                      ? "bg-cyan-500 text-slate-950"
                      : currentStep === index
                        ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-white animate-pulse"
                        : "bg-slate-700 text-slate-400"
                  }`}
                >
                  {index + 1}
                </div>
                <div className="relative z-10">
                  <h4
                    className={`font-bold mb-1 transition-colors ${
                      currentStep >= index ? "text-white" : "text-slate-400"
                    }`}
                  >
                    {step.title}
                  </h4>
                  <p
                    className={`text-sm transition-colors ${
                      currentStep >= index ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`mt-16 text-center transition-all duration-700 ${
            currentStep >= 4 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-lg text-slate-300 mb-6 font-semibold">Chemical Equations:</p>
          <div className="flex flex-col md:flex-row gap-4 justify-center max-w-3xl">
            <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-500/5 border border-cyan-500/30 px-6 py-4 rounded-lg backdrop-blur-sm">
              <code className="text-cyan-300 font-mono text-sm">Cathode: 2H₂O + 2e⁻ → H₂ + 2OH⁻</code>
            </div>
            <div className="bg-gradient-to-br from-orange-500/10 to-orange-500/5 border border-orange-500/30 px-6 py-4 rounded-lg backdrop-blur-sm">
              <code className="text-orange-300 font-mono text-sm">Anode: 2OH⁻ → ½O₂ + H₂O + 2e⁻</code>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
