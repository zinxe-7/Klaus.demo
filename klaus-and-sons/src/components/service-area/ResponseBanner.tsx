import { Reveal } from "@/components/ui/Reveal"
import { MapPin, Zap, Clock } from "lucide-react"

export function ResponseBanner() {
  return (
    <section className="bg-navy-deep py-12">
      <Reveal className="w-full max-w-[1280px] mx-auto px-4 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
          <div className="flex items-center gap-6 border-b md:border-b-0 md:border-r border-white/10 pb-8 md:pb-0">
            <MapPin className="text-amber-accent w-12 h-12 shrink-0" />
            <div>
              <p className="text-xl font-bold">📍 Montclair Based</p>
              <p className="opacity-70 text-sm">Deep local roots since 1973.</p>
            </div>
          </div>
          <div className="flex items-center gap-6 border-b md:border-b-0 md:border-r border-white/10 pb-8 md:pb-0">
            <Zap className="text-amber-accent w-12 h-12 shrink-0" />
            <div>
              <p className="text-xl font-bold">⚡ Fast Local Response</p>
              <p className="opacity-70 text-sm">Technicians nearby, ready to go.</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <Clock className="text-amber-accent w-12 h-12 shrink-0" />
            <div>
              <p className="text-xl font-bold">🕐 24/7 Availability</p>
              <p className="opacity-70 text-sm">Always here when you need us.</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
