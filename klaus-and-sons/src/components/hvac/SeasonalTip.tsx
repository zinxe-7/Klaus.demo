import { Reveal } from "@/components/ui/Reveal"
import { Lightbulb, Phone } from "lucide-react"

export function SeasonalTip() {
  return (
    <section className="max-w-[1280px] mx-auto px-4 lg:px-16 mb-20">
      <Reveal>
        <div className="bg-amber-accent rounded-xl p-8 md:p-12 shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
            <Lightbulb className="w-48 h-48 text-navy-deep" />
          </div>
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 justify-between">
            <div className="text-center md:text-left">
              <div className="flex items-center gap-2 mb-4 justify-center md:justify-start">
                <Lightbulb className="text-navy-deep w-5 h-5" />
                <h4 className="text-xs font-bold text-navy-deep uppercase tracking-widest">Seasonal Efficiency Tip</h4>
              </div>
              <p className="text-lg font-bold text-navy-deep max-w-2xl">
                Summer Tip: Set your thermostat to 78°F when home to save on bills. Ask us about smart thermostats to automate your savings!
              </p>
            </div>
            <a
              href="tel:9099825698"
              className="bg-navy-deep text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:scale-105 transition-transform shrink-0 whitespace-nowrap shadow-lg"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
