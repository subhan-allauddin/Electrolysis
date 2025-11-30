"use client"

import { useEffect, useRef, useState } from "react"
import { Fuel, Factory, Sparkles } from "lucide-react"

export default function Applications() {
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

  const applications = [
    {
      icon: Fuel,
      title: "Green Hydrogen",
      description:
        "Electrolysis powered by renewable energy produces clean hydrogen fuel for vehicles and power generation, with zero carbon emissions.",
      color: "accent",
    },
    {
      icon: Factory,
      title: "Metal Extraction",
      description:
        "Industrial electrolysis extracts pure metals like aluminum and copper from their ores, essential for manufacturing.",
      color: "secondary",
    },
    {
      icon: Sparkles,
      title: "Electroplating",
      description:
        "Coating objects with thin metal layers for protection, decoration, or improved conductivity in electronics.",
      color: "primary",
    },
  ]

  return (
    <section ref={sectionRef} className="min-h-screen flex flex-col items-center justify-center py-20 px-4">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-6">
        Real-World <span className="text-accent">Applications</span>
      </h2>

      <p className="text-lg text-muted-foreground text-center max-w-2xl mb-12">
        Electrolysis isn&apos;t just a science experiment - it powers industries and could help save our planet.
      </p>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl w-full">
        {applications.map((app, index) => (
          <div
            key={app.title}
            className={`group bg-card border border-border rounded-2xl p-6 transition-all duration-500 hover:border-accent hover:scale-105 hover:shadow-xl hover:shadow-accent/10 cursor-pointer ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: `${index * 150}ms` }}
          >
            <div
              className={`w-14 h-14 rounded-xl bg-${app.color}/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
            >
              <app.icon className={`w-7 h-7 text-${app.color}`} />
            </div>
            <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">{app.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{app.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
