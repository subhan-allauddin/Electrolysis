"use client"

import { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"

export default function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Animated background bubbles */}
      <div className="absolute inset-0 overflow-hidden">
        {mounted &&
          [...Array(20)].map((_, i) => (
            <div
              key={i}
              className="bubble absolute rounded-full bg-accent/20 animate-float"
              style={{
                width: `${Math.random() * 60 + 20}px`,
                height: `${Math.random() * 60 + 20}px`,
                left: `${Math.random() * 100}%`,
                bottom: `-100px`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${Math.random() * 10 + 10}s`,
              }}
            />
          ))}
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <h1
          className={`text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-bold bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent mb-6 transition-all duration-1000 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          ELECTROLYSIS
        </h1>
        <p
          className={`text-xl md:text-2xl lg:text-3xl text-muted-foreground max-w-3xl mx-auto transition-all duration-1000 delay-300 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          Splitting Water with Electricity
        </p>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-10 flex flex-col items-center gap-2 transition-all duration-1000 delay-700 ${
          mounted ? "opacity-100" : "opacity-0"
        }`}
      >
        <span className="text-sm text-muted-foreground">Scroll to explore</span>
        <ChevronDown className="w-6 h-6 text-accent animate-bounce" />
      </div>
    </section>
  )
}
