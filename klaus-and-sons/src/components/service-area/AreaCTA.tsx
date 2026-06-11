import { Reveal } from "@/components/ui/Reveal"
import { Phone } from "lucide-react"

export function AreaCTA() {
  return (
    <section className="py-20 bg-surface">
      <Reveal className="w-full max-w-[1280px] mx-auto px-4 lg:px-16 text-center">
        <div className="bg-surface-container-high rounded-3xl p-12 md:p-20 shadow-xl border border-outline-variant overflow-hidden relative">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-amber-accent/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-service-blue/10 rounded-full blur-3xl"></div>
          <h2 className="text-3xl font-bold mb-6 relative z-10">Not sure if we serve your area?</h2>
          <p className="text-on-surface-variant mb-10 max-w-2xl mx-auto relative z-10">
            Call us and we'll let you know immediately. Our dispatchers have a live view of our fleet's location and can confirm coverage in seconds.
          </p>
          <a
            href="tel:9099825698"
            className="relative z-10 inline-flex flex-col md:flex-row items-center gap-4 md:gap-8 bg-navy-deep text-white px-10 py-6 rounded-2xl hover:scale-[1.02] transition-all group shadow-2xl"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-amber-accent flex items-center justify-center group-hover:animate-pulse shrink-0">
                <Phone className="text-navy-deep w-8 h-8" />
              </div>
              <div className="text-left">
                <span className="block text-xs font-bold opacity-70 uppercase tracking-widest">Call Our Dispatch Desk</span>
                <span className="block text-4xl font-bold leading-none">909-982-5698</span>
              </div>
            </div>
            <span className="hidden md:block w-px h-12 bg-white/20"></span>
            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-green-400"></span>
              Live Agent Online
            </div>
          </a>
        </div>
      </Reveal>
    </section>
  )
}
