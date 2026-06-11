import { Reveal } from "@/components/ui/Reveal"
import { BadgeCheck, MapPin } from "lucide-react"

export function ServiceAreaHero() {
  return (
    <section className="bg-navy-deep relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 technical-texture opacity-30"></div>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>
      </div>
      <Reveal className="relative z-10 w-full max-w-[1280px] mx-auto px-4 lg:px-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-accent/20 text-amber-accent rounded-full text-xs font-bold mb-8 uppercase tracking-widest">
          <BadgeCheck className="w-4 h-4" />
          50 Years of Heritage Precision
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Proudly Serving the{" "}
          <span className="text-amber-accent">Inland Empire</span>
        </h1>
        <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
          Montclair-based, centrally located for fast response across Southern California. Reliable HVAC and plumbing solutions delivered with master technician expertise.
        </p>
        <a
          href="#coverage-map"
          className="inline-flex items-center gap-3 bg-amber-accent text-navy-deep px-8 py-4 rounded-lg font-bold hover:brightness-110 transition-all shadow-lg hover:-translate-y-1 uppercase tracking-wider"
        >
          Check If We Serve Your Area
          <MapPin className="w-5 h-5" />
        </a>
      </Reveal>
    </section>
  )
}
