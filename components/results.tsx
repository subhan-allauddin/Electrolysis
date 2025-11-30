"use client"

import { useEffect, useRef, useState } from "react"

export default function Results() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [animatedH2, setAnimatedH2] = useState(0)
  const [animatedO2, setAnimatedO2] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (isVisible) {
      const duration = 1500
      const steps = 60
      const stepDuration = duration / steps
      let step = 0

      const interval = setInterval(() => {
        step++
        const progress = step / steps
        setAnimatedH2(Math.round(20 * progress))
        setAnimatedO2(Math.round(10 * progress))

        if (step >= steps) {
          clearInterval(interval)
        }
      }, stepDuration)

      return () => clearInterval(interval)
    }
  }, [isVisible])

  return (
    <section ref={sectionRef} className="min-h-screen flex flex-col items-center justify-center py-20 px-4 bg-card/30">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-6">
        My <span className="text-accent">Results</span>
      </h2>

      <p className="text-lg text-muted-foreground text-center max-w-2xl mb-12">
        After running the experiment for 10 minutes, I observed the following gas volumes collected in the test tubes.
      </p>

      {/* Bar Chart */}
      <div className="w-full max-w-2xl bg-card rounded-2xl border border-border p-8">
        <div className="flex items-end justify-center gap-12 h-64 mb-8">
          {/* Hydrogen bar */}
          <div className="flex flex-col items-center gap-4">
            <span className="text-2xl font-bold text-accent">{animatedH2} mL</span>
            <div className="w-24 bg-muted rounded-t-lg overflow-hidden" style={{ height: "200px" }}>
              <div
                className="w-full bg-gradient-to-t from-accent to-accent/70 transition-all duration-1000 ease-out rounded-t-lg"
                style={{ height: isVisible ? "100%" : "0%" }}
              />
            </div>
            <span className="text-lg font-semibold">Hydrogen (H₂)</span>
          </div>

          {/* Oxygen bar */}
          <div className="flex flex-col items-center gap-4">
            <span className="text-2xl font-bold text-secondary">{animatedO2} mL</span>
            <div className="w-24 bg-muted rounded-t-lg overflow-hidden" style={{ height: "200px" }}>
              <div
                className="w-full bg-gradient-to-t from-secondary to-secondary/70 transition-all duration-1000 ease-out delay-300 rounded-t-lg"
                style={{ height: isVisible ? "50%" : "0%" }}
              />
            </div>
            <span className="text-lg font-semibold">Oxygen (O₂)</span>
          </div>
        </div>

        {/* Ratio indicator */}
        <div
          className={`text-center p-4 bg-background/50 rounded-xl transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <p className="text-xl font-semibold">
            Volume Ratio: <span className="text-accent">2</span> : <span className="text-secondary">1</span>
          </p>
          <p className="text-muted-foreground mt-2">
            This confirms the chemical formula H₂O - two hydrogen atoms for every oxygen atom!
          </p>
        </div>
      </div>

      {/* Observations */}
      <div
        className={`mt-12 max-w-2xl w-full transition-all duration-700 delay-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h3 className="text-xl font-semibold mb-4">Key Observations:</h3>
        <ul className="space-y-3 text-muted-foreground">
          <li className="flex items-start gap-3">
            <span className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
            Bubbles appeared immediately at both electrodes when power was applied
          </li>
          <li className="flex items-start gap-3">
            <span className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
            Hydrogen bubbles formed faster and in greater volume than oxygen
          </li>
          <li className="flex items-start gap-3">
            <span className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
            The 2:1 ratio was consistent throughout the experiment
          </li>
        </ul>
      </div>
    </section>
  )
}
