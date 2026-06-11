"use client"
import { useQuoteModal } from "@/components/ui/QuoteModal"
import { Reveal } from "@/components/ui/Reveal"

export function HvacHero() {
  const { openModal } = useQuoteModal()
  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          alt="HVAC technician at work"
          className="w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhswNJXGwxOOtUb45nYD7LOafe3F8aIi9TjJA-1A7rBhkABdw9p4L1mvX16gZE11qxHplmUEJU3dXiurdDWSF7E4cffJd1cYM2VGrlj2bHWttMg1TqIga-vdSbifjR5xir8lPiaZH3ExzgWJoM-F-OgJNCVSPyx08oL40V8AYAZY9NO8f5rV6w95dFV_hZpJsesD0C2wi8EJu6lJy8Q0HwgFbbcCFj6FXRsJdjWwq2BcHtHkfDF9KGgR-WFAWs9V5oOzJ4fsRDI7U"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/90 to-transparent"></div>
      </div>
      <Reveal className="relative z-10 max-w-[1280px] mx-auto px-4 lg:px-16 w-full">
        <div className="max-w-2xl text-white">
          <span className="inline-block bg-amber-accent text-navy-deep px-4 py-1 text-xs font-bold rounded mb-6 uppercase tracking-wider">Established 1973</span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Heating & Air Conditioning Services
          </h1>
          <p className="text-lg mb-8 opacity-90">
            Installation, Repair & Maintenance · All Brands Serviced. Expert solutions for your year-round home comfort.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={openModal}
              className="bg-amber-accent text-navy-deep px-8 py-4 font-bold rounded-lg hover:brightness-110 transition-all shadow-lg uppercase tracking-wider active:scale-95"
            >
              Schedule Service
            </button>
            <a
              href="#services"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold uppercase tracking-wider hover:bg-white/10 transition-all text-center"
            >
              View Services
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
