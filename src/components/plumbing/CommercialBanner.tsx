"use client"
import { Reveal } from "@/components/ui/Reveal"
import { useQuoteModal } from "@/components/ui/QuoteModal"

export function CommercialBanner() {
  const { openModal } = useQuoteModal()
  return (
    <section className="py-20 bg-navy-deep relative overflow-hidden">
      <div className="absolute inset-0 technical-texture opacity-20"></div>
      <Reveal className="max-w-[1280px] mx-auto px-4 lg:px-16 relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-white mb-4">Need Commercial Plumbing?</h2>
          <p className="text-white/70">
            We handle large-scale facilities and industrial plumbing needs across the Inland Empire. From commercial water heaters to main line maintenance, we keep your business running smoothly.
          </p>
        </div>
        <button
          onClick={openModal}
          className="bg-white text-navy-deep px-8 py-4 font-bold border-b-4 border-amber-accent hover:translate-y-1 hover:border-b-0 transition-all whitespace-nowrap uppercase tracking-wider rounded-lg"
        >
          GET A QUOTE
        </button>
      </Reveal>
    </section>
  )
}
