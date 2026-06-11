import { Reveal } from "@/components/ui/Reveal"
import { ArrowRight, AlertTriangle, Droplets, Flame, Trash2, Zap, Waves, ShieldAlert, UtensilsCrossed, Thermometer } from "lucide-react"

const services = [
  { icon: AlertTriangle, title: "24-Hour Emergency Plumbing", desc: "Rapid response for burst pipes, major leaks, and sewer backups whenever you need us." },
  { icon: Droplets, title: "Faucets and Sinks", desc: "Professional installation and repair of all fixture brands for kitchens and bathrooms." },
  { icon: Thermometer, title: "Hot Water Heater Repair", desc: "Expert diagnostic and repair services to restore your hot water quickly and efficiently." },
  { icon: Droplets, title: "Toilet Repair", desc: "Fixing clogs, leaks, and running toilets with durable components that last." },
  { icon: Flame, title: "Gas Line Repair", desc: "Certified safety-first gas line inspections, repairs, and new line installations." },
  { icon: Waves, title: "Water Pressure Issues", desc: "System diagnostics for low pressure or damaging high pressure surges." },
  { icon: ShieldAlert, title: "Earthquake Valves", desc: "Protect your home with automatic gas shut-off valves triggered by seismic activity." },
  { icon: UtensilsCrossed, title: "Garbage Disposals", desc: "Repairing jammed units or installing powerful new heavy-duty models." },
  { icon: Zap, title: "Tankless Water Heaters", desc: "Upgrade to energy-efficient endless hot water with our specialist installation." },
]

export function PlumbingServices() {
  return (
    <section className="py-20 bg-surface" id="services">
      <Reveal className="max-w-[1280px] mx-auto px-4 lg:px-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary mb-4">Complete Plumbing Solutions</h2>
          <p className="text-on-surface-variant max-w-xl mx-auto">
            Master plumbing expertise for every corner of your home, executed with legacy-grade precision.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <div
                key={idx}
                className="bg-white p-8 border border-outline-variant rounded-lg group card-lift flex flex-col h-full"
              >
                <Icon className="w-10 h-10 text-service-blue mb-6 group-hover:scale-110 group-hover:-rotate-6 transition-transform" />
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-on-surface-variant mb-6 flex-grow text-sm">{service.desc}</p>
                <a href="#" className="flex items-center gap-2 text-amber-accent font-bold text-sm hover:gap-4 transition-all group">
                  LEARN MORE <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            )
          })}
        </div>
      </Reveal>
    </section>
  )
}
