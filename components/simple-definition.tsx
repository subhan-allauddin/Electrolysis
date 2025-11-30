"use client"

import { useEffect, useRef, useState } from "react"
import { Zap, FlaskConical } from "lucide-react"

export default function SimpleDefinition() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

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

  return (
    <section ref={sectionRef} className="min-h-screen flex flex-col items-center justify-center py-20 px-4 bg-card/30">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-6">
        What is <span className="text-accent">Electrolysis</span>?
      </h2>

      <p className="text-lg md:text-xl text-muted-foreground text-center max-w-3xl mb-16">
        Electrolysis is a chemical process that uses electrical energy to drive a non-spontaneous reaction. When applied
        to water, it breaks down H₂O molecules into hydrogen and oxygen gases.
      </p>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl w-full">
        {/* Input Card */}
        <div
          className={`bg-card border border-border rounded-2xl p-8 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-20"
          }`}
        >
          <div className="w-16 h-16 rounded-xl bg-accent/20 flex items-center justify-center mb-6">
            <Zap className="w-8 h-8 text-accent" />
          </div>
          <h3 className="text-2xl font-bold mb-4 text-accent">Input</h3>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent" />
              Water (H₂O)
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent" />
              Electrical Energy (DC)
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent" />
              Electrolyte (e.g., salt)
            </li>
          </ul>
        </div>

        {/* Output Card */}
        <div
          className={`bg-card border border-border rounded-2xl p-8 transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20"
          }`}
        >
          <div className="w-16 h-16 rounded-xl bg-secondary/20 flex items-center justify-center mb-6">
            <FlaskConical className="w-8 h-8 text-secondary" />
          </div>
          <h3 className="text-2xl font-bold mb-4 text-secondary">Output</h3>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary" />
              Hydrogen Gas (H₂)
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary" />
              Oxygen Gas (O₂)
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary" />
              2:1 Volume Ratio
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
