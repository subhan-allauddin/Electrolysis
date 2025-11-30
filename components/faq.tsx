"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: "Why do we need an electrolyte?",
      answer:
        "Pure water is a poor conductor of electricity. Adding an electrolyte like salt (NaCl) or baking soda provides ions that carry the electrical current through the water, making the electrolysis process possible.",
    },
    {
      question: "Why is more hydrogen produced than oxygen?",
      answer:
        "Water (H₂O) contains two hydrogen atoms for every oxygen atom. When water molecules split, they release twice as much hydrogen gas as oxygen gas, resulting in the 2:1 volume ratio.",
    },
    {
      question: "Is the gas produced flammable?",
      answer:
        "Yes! Hydrogen is highly flammable and forms an explosive mixture with air. The oxygen produced supports combustion. Always perform this experiment with adult supervision and away from flames.",
    },
    {
      question: "What type of electricity is needed?",
      answer:
        "Electrolysis requires Direct Current (DC), not Alternating Current (AC). Batteries provide DC power. Using AC would cause the electrodes to constantly switch polarity, preventing gas collection.",
    },
    {
      question: "Can electrolysis be used to produce fuel?",
      answer:
        "Green hydrogen production uses electrolysis powered by renewable energy. This hydrogen can fuel vehicles, generate electricity, and store energy with zero carbon emissions.",
    },
  ]

  return (
    <section className="min-h-screen flex flex-col items-center justify-center py-20 px-4 bg-card/30">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12">
        Frequently Asked <span className="text-accent">Questions</span>
      </h2>

      <div className="w-full max-w-3xl space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-card border border-border rounded-xl overflow-hidden transition-all duration-300 hover:border-accent/50"
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full flex items-center justify-between p-6 text-left"
            >
              <span className="font-semibold text-lg pr-4">{faq.question}</span>
              <ChevronDown
                className={`w-5 h-5 text-accent shrink-0 transition-transform duration-300 ${
                  openIndex === index ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${openIndex === index ? "max-h-96" : "max-h-0"}`}
            >
              <p className="px-6 pb-6 text-muted-foreground leading-relaxed">{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
