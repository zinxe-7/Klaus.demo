import { Reveal } from "@/components/ui/Reveal"
import { Building, MapPin, Building2, GraduationCap, Factory, Mountain, Cpu, Leaf, ArrowRight } from "lucide-react"

const cities = [
  { icon: Building, name: "Upland", desc: "Expert HVAC & plumbing for North Upland homeowners." },
  { icon: MapPin, name: "Montclair", desc: "Our home base. Rapid 15-min response for local emergencies." },
  { icon: Building2, name: "Rancho Cucamonga", desc: "Serving the entire Etiwanda and Victoria Gardens area." },
  { icon: GraduationCap, name: "Claremont", desc: "Maintaining the vintage plumbing of historic Claremont homes." },
  { icon: Factory, name: "Ontario", desc: "Reliable service for residential and light commercial sites." },
  { icon: Mountain, name: "Chino Hills", desc: "Expert technical solutions for hilltop estates." },
  { icon: Cpu, name: "Fontana", desc: "Comprehensive HVAC maintenance for growing neighborhoods." },
  { icon: Leaf, name: "Chino", desc: "High-efficiency cooling solutions for Chino residents." },
]

export function CityCards() {
  return (
    <section className="py-20 bg-surface-muted">
      <Reveal className="w-full max-w-[1280px] mx-auto px-4 lg:px-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Cities We Support</h2>
          <div className="h-1 w-24 bg-amber-accent mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cities.map((city, idx) => {
            const Icon = city.icon
            return (
              <div key={idx} className="bg-white p-8 rounded-lg shadow-sm border border-outline-variant card-lift group">
                <Icon className="text-service-blue w-10 h-10 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-2">{city.name}</h3>
                <p className="text-on-surface-variant mb-6 text-sm">{city.desc}</p>
                <a href="#" className="text-service-blue font-bold text-sm flex items-center gap-2 hover:gap-4 transition-all">
                  View {city.name} Services <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            )
          })}
          {/* More cities card */}
          <div className="bg-amber-accent p-8 rounded-lg shadow-sm flex flex-col justify-center items-center text-center group cursor-pointer hover:brightness-110 transition-colors">
            <span className="text-5xl mb-4">⋯</span>
            <h3 className="text-xl font-bold text-navy-deep mb-2">More Cities</h3>
            <p className="text-navy-deep/70 mb-4 text-sm">We cover the entire Inland Empire region.</p>
            <span className="text-navy-deep font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
              Explore All Areas <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
