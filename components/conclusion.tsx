"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

export default function Conclusion() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="min-h-screen flex flex-col items-center justify-center py-20 px-4 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 text-center max-w-2xl">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent">
          Thank You!
        </h2>

        <p className="text-xl text-muted-foreground mb-8">
          Through this experiment, I discovered how simple chemistry can split water into its fundamental elements - the
          same gases that could power our future!
        </p>

        <div className="bg-card/80 backdrop-blur border border-border rounded-2xl p-8 mb-8">
          <p className="text-lg mb-2">
            <span className="text-muted-foreground">Project by:</span> <span className="font-semibold">Your Name</span>
          </p>
          <p className="text-lg mb-2">
            <span className="text-muted-foreground">School:</span>{" "}
            <span className="font-semibold">Your School Name</span>
          </p>
          <p className="text-lg">
            <span className="text-muted-foreground">Grade:</span> <span className="font-semibold">Your Grade</span>
          </p>
        </div>

        {/* <Button
          size="lg"
          className="bg-accent hover:bg-accent/90 text-background font-semibold px-8 py-6 text-lg rounded-xl transition-all hover:scale-105"
        >
          <Download className="w-5 h-5 mr-2" />
          Download Project Report
        </Button> */}

        <p className="mt-12 text-muted-foreground text-sm">© 2025 Electrolysis Science Project</p>
      </div>
    </section>
  )
}
