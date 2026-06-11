import { Reveal } from "@/components/ui/Reveal"
import { Wind, Wrench, Flame, Home, Building2, BadgeCheck, ArrowRight } from "lucide-react"

const services = [
  { icon: Wind, title: "Air Conditioning Installation", desc: "Next-generation cooling systems designed for maximum energy efficiency and quiet operation." },
  { icon: Wrench, title: "Air Conditioning Repair", desc: "Expert diagnostics and fast repairs to restore your comfort on the hottest summer days." },
  { icon: Flame, title: "Heating Repair", desc: "Certified technicians ready to fix any furnace or heat pump issue, ensuring a cozy home." },
  { icon: Home, title: "Heating Installation", desc: "Modern, high-efficiency heating solutions tailored to your property's specific size and needs." },
  { icon: Building2, title: "Commercial HVAC", desc: "Scalable climate control systems for businesses, warehouses, and multi-unit complexes." },
  { icon: BadgeCheck, title: "Lennox Products", desc: "As an authorized dealer, we offer premium Lennox systems with industry-leading warranties." },
]

export function HvacServices() {
  return (
    <section className="py-20 max-w-[1280px] mx-auto px-4 lg:px-16" id="services">
      <Reveal>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary mb-4">Our Core HVAC Services</h2>
          <div className="w-20 h-1 bg-amber-accent mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <div key={idx} className="bg-white p-8 rounded-lg shadow-sm border border-outline-variant card-lift group">
                <Icon className="text-service-blue w-10 h-10 mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-3 text-primary">{service.title}</h3>
                <p className="text-on-surface-variant mb-6 text-sm leading-relaxed">{service.desc}</p>
                <a href="#" className="text-amber-accent font-bold flex items-center gap-2 hover:gap-4 transition-all text-sm">
                  Learn More <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            )
          })}
        </div>
      </Reveal>
    </section>
  )
}
