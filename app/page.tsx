"use client"
import Hero from "@/components/hero"
import TheHook from "@/components/the-hook"
import SimpleDefinition from "@/components/simple-definition"
import MySetup from "@/components/my-setup"
import AnimatedProcess from "@/components/animated-process"
import Results from "@/components/results"
import Applications from "@/components/applications"
import FAQ from "@/components/faq"
import Conclusion from "@/components/conclusion"

export default function Home() {
  return (
    <main className="bg-background text-foreground">
      <Hero />
      <TheHook />
      <SimpleDefinition />
      <MySetup />
      <AnimatedProcess />
      <Results />
      <Applications />
      <FAQ />
      <Conclusion />
    </main>
  )
}
 