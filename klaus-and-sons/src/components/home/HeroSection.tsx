"use client"

import { Phone, Calendar } from "lucide-react"
import { Reveal } from "@/components/ui/Reveal"
import { useQuoteModal } from "@/components/ui/QuoteModal"

export function HeroSection() {
  const { openModal } = useQuoteModal()

  return (
    <section className="relative bg-navy-deep py-24 overflow-hidden">
      <div className="absolute inset-0 technical-texture opacity-30"></div>
      
      <Reveal className="max-w-[1280px] mx-auto px-4 lg:px-16 relative z-10 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-service-blue/20 text-service-blue px-4 py-1 rounded-full mb-6 text-xs font-bold uppercase tracking-widest">
            CELEBRATING 50 YEARS OF EXCELLENCE
          </div>
          
          <h1 className="text-white text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Trusted Plumbing, Heating & AC Since 1973
          </h1>
          
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto md:mx-0">
            Experience the precision of a master technician. 24/7 emergency support, licensed expertise, and a 4.9★ Google rating.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="tel:9099825698"
              className="btn-shimmer text-navy-deep px-8 py-4 text-lg font-bold rounded-lg shadow-xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <button
              onClick={openModal}
              className="border-2 border-white text-white px-8 py-4 text-lg font-bold rounded-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Schedule Online
            </button>
          </div>
        </div>
        
        <div className="flex-1 w-full max-w-lg transition-transform duration-700 hover:scale-[1.02]">
          <div className="relative rounded-xl overflow-hidden shadow-2xl border-4 border-white/10 aspect-[4/3]">
            <img 
              alt="Professional HVAC Service" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfbjmpJnNKEqDNK_yOrS3dphd0odMH-OWgEdcn8PH4J0CiJcWXn-EgbgAOaUyDFQGWDQ6eMjieBvcrqqUfwX_qx5cZFudNhDzcAZBriBSEJeG6OGDtkd-hwe-d5K02fLTTvkB8NZMwNRQmRO7_d8pO7TIGflhFgKoxiQPpoYyT9-U6ImOdXmaZQns99PQux2NEMArtnlG3B_6v-ScHxMvu1TUFyHa46S8oVos-IUFqLdczbcnwmuTmucH1-Wr4uj24DWTpoxHu2HQ"
            />
          </div>
        </div>
      </Reveal>
    </section>
  )
}
