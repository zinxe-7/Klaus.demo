import { Reveal } from "@/components/ui/Reveal"
import { Leaf, Wind, Thermometer, Cpu, Fan } from "lucide-react"

const products = [
  { icon: Leaf, title: "Energy Efficient HVAC" },
  { icon: Wind, title: "Air Quality Systems" },
  { icon: Fan, title: "Air Conditioners" },
  { icon: Cpu, title: "Smart Thermostats" },
  { icon: Thermometer, title: "Efficient Furnaces" },
]

export function LennoxSection() {
  return (
    <section className="bg-navy-deep py-20">
      <Reveal className="max-w-[1280px] mx-auto px-4 lg:px-16">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div className="text-center md:text-left">
            <div className="flex items-center gap-4 mb-4 justify-center md:justify-start">
              <div className="w-12 h-12 bg-white flex items-center justify-center rounded">
                <span className="text-navy-deep font-black text-sm">★</span>
              </div>
              <h2 className="text-3xl font-bold text-white">Authorized Lennox Dealer</h2>
            </div>
            <p className="text-white/60 max-w-xl">
              Klaus & Sons partners with Lennox to provide the most innovative, quiet, and energy-efficient heating and cooling systems on the market.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-white font-bold text-xl tracking-widest border-2 border-white px-6 py-2">LENNOX</span>
            <span className="text-amber-accent text-xs font-bold mt-2 tracking-widest">PREMIER DEALER</span>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {products.map((product, idx) => {
            const Icon = product.icon
            return (
              <div key={idx} className="bg-white/5 border border-white/10 p-6 rounded text-center hover:bg-white/10 transition-colors group cursor-pointer">
                <Icon className="text-white w-8 h-8 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h4 className="text-white font-bold text-sm">{product.title}</h4>
              </div>
            )
          })}
        </div>
      </Reveal>
    </section>
  )
}
