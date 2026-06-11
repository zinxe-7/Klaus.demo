"use client"
import { Landmark } from "lucide-react"
import { Reveal } from "@/components/ui/Reveal"
import { useQuoteModal } from "@/components/ui/QuoteModal"

export function FinancingStrip() {
  const { openModal } = useQuoteModal()
  return (
    <section className="bg-surface-container-highest border-y border-outline-variant py-8">
      <Reveal className="max-w-[1280px] mx-auto px-4 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="bg-amber-accent p-3 rounded-full shrink-0">
            <Landmark className="w-5 h-5 text-navy-deep" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-on-surface">Need Flexible Payment Options?</h4>
            <p className="text-on-surface-variant text-sm">Ask About Our Hero Financing Program — 0% Down for Qualified Homeowners.</p>
          </div>
        </div>
        <button
          onClick={openModal}
          className="bg-navy-deep text-white px-8 py-4 font-bold rounded-lg hover:bg-navy-deep/80 transition-colors uppercase tracking-wider whitespace-nowrap"
        >
          CHECK ELIGIBILITY
        </button>
      </Reveal>
    </section>
  )
}
