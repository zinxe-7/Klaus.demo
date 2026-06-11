"use client"

import { ArrowRight, Landmark } from "lucide-react"
import { Reveal } from "@/components/ui/Reveal"
import { useQuoteModal } from "@/components/ui/QuoteModal"

export function FinancingBanner() {
  const { openModal } = useQuoteModal()

  return (
    <section className="bg-service-blue py-16 relative overflow-hidden">
      <div className="absolute inset-0 technical-texture opacity-20"></div>
      
      <Reveal className="max-w-[1280px] mx-auto px-4 lg:px-16 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center shrink-0">
            <Landmark className="w-10 h-10 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white mb-2">Need a New System? Ask About Financing</h2>
            <p className="text-white/80 max-w-xl">
              We offer flexible payment options with approved credit so you can invest in your home's comfort today without breaking the bank.
            </p>
          </div>
        </div>
        
        <button
          onClick={openModal}
          className="border-2 border-white text-white whitespace-nowrap px-8 py-4 font-bold rounded-lg hover:bg-white/10 transition-all flex items-center gap-2 group"
        >
          View Financing Options <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </Reveal>
    </section>
  )
}
