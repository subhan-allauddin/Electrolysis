"use client"

import { useEffect, useRef, useState } from "react"

export default function TheHook() {
  const sectionRef = useRef<HTMLElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const sectionHeight = rect.height
      const viewportHeight = window.innerHeight

      // Calculate progress based on section position
      const start = rect.top - viewportHeight
      const end = rect.bottom
      const total = end - start
      const current = -start
      const prog = Math.max(0, Math.min(1, current / total))
      setProgress(prog)
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const isSplit = progress > 0.5

  return (
    <section ref={sectionRef} className="min-h-screen flex flex-col items-center justify-center py-20 px-4">
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-8 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
        What if you could unravel water?
      </h2>
      <p className="text-lg md:text-xl text-muted-foreground text-center max-w-2xl mb-16">
        Water seems simple, but it holds the building blocks of the universe. With just a spark of electricity, we can
        tear apart these molecules and reveal the gases that power rockets and sustain life.
      </p>

      {/* Animated molecule */}
      <div className="relative h-64 w-full max-w-lg flex items-center justify-center">
        {/* H2O molecule */}
        <div
          className={`flex items-center gap-2 transition-all duration-700 ${
            isSplit ? "opacity-0 scale-50" : "opacity-100 scale-100"
          }`}
        >
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-accent flex items-center justify-center text-background font-bold text-xl shadow-lg shadow-accent/50">
            H
          </div>
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-secondary flex items-center justify-center text-background font-bold text-2xl shadow-lg shadow-secondary/50">
            O
          </div>
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-accent flex items-center justify-center text-background font-bold text-xl shadow-lg shadow-accent/50">
            H
          </div>
        </div>

        {/* Split molecules */}
        <div
          className={`absolute inset-0 flex items-center justify-between px-8 transition-all duration-700 ${
            isSplit ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* H2 */}
          <div className="flex flex-col items-center gap-2">
            <div className="flex gap-1">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-accent flex items-center justify-center text-background font-bold shadow-lg shadow-accent/50">
                H
              </div>
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-accent flex items-center justify-center text-background font-bold shadow-lg shadow-accent/50">
                H
              </div>
            </div>
            <span className="text-accent font-bold text-lg">2H₂</span>
          </div>

          <span className="text-3xl text-muted-foreground">+</span>

          {/* O2 */}
          <div className="flex flex-col items-center gap-2">
            <div className="flex gap-1">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-secondary flex items-center justify-center text-background font-bold shadow-lg shadow-secondary/50">
                O
              </div>
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-secondary flex items-center justify-center text-background font-bold shadow-lg shadow-secondary/50">
                O
              </div>
            </div>
            <span className="text-secondary font-bold text-lg">O₂</span>
          </div>
        </div>
      </div>

      <p className="text-center text-muted-foreground mt-8 text-lg">
        {isSplit ? "2H₂O → 2H₂ + O₂" : "H₂O (Water Molecule)"}
      </p>
    </section>
  )
}
