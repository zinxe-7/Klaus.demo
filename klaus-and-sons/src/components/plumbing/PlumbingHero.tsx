"use client"
import Link from "next/link"
import { Phone, ArrowRight } from "lucide-react"
import { Reveal } from "@/components/ui/Reveal"
import { useQuoteModal } from "@/components/ui/QuoteModal"

export function PlumbingHero() {
  const { openModal } = useQuoteModal()
  return (
    <section className="relative bg-navy-deep py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 technical-texture opacity-30"></div>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:20px_20px]"></div>
      </div>
      <Reveal className="max-w-[1280px] mx-auto px-4 lg:px-16 relative z-10">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-6">
            <span className="h-px w-12 bg-amber-accent"></span>
            <span className="text-amber-accent text-xs font-bold tracking-widest uppercase">Trusted Heritage Since 1973</span>
          </div>
          <h1 className="text-white text-5xl md:text-6xl font-bold leading-tight mb-6">
            Expert Plumbing Services in the Inland Empire
          </h1>
          <p className="text-white/70 text-lg mb-10 max-w-2xl">
            Available 24/7 · Licensed & Insured · Serving Since 1973. From leak detection to full copper repiping, we provide precise plumbing solutions for generations of Inland Empire families.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:9099825698"
              className="flex items-center justify-center gap-2 bg-amber-accent text-navy-deep px-8 py-4 font-bold uppercase tracking-wider text-sm rounded-lg hover:brightness-110 transition-all shadow-lg active:scale-95"
            >
              <Phone className="w-5 h-5" /> Call 909-982-5698
            </a>
            <button
              onClick={openModal}
              className="flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-4 font-bold uppercase tracking-wider text-sm rounded-lg hover:bg-white/10 transition-all"
            >
              Schedule Service <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
