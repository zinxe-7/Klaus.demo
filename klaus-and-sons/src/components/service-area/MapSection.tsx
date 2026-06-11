import { Reveal } from "@/components/ui/Reveal"
import { Info, MapPin } from "lucide-react"

export function MapSection() {
  return (
    <section className="py-20 bg-surface relative" id="coverage-map">
      <Reveal className="w-full max-w-[1280px] mx-auto px-4 lg:px-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Service Range</h2>
          <p className="text-on-surface-variant">Centrally located for fast arrival times across the region.</p>
        </div>
        <div className="relative w-full h-[500px] md:h-[600px] rounded-xl overflow-hidden shadow-2xl border border-outline-variant">
          <div className="absolute inset-0 bg-gray-200 overflow-hidden">
            <img
              alt="Map view of Montclair, California area showing service coverage"
              className="w-full h-full object-cover grayscale opacity-60"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfCbXJlDb2MSQayHxzdCwVr5aRShgJVE0M8X5L5sydRfkoGYn1kyTB0EnirhelS2TPMDf6mjxTMss6pRlQ1g8W7-ISdb_xK4PiB6FnkKzpYnzKGk4xT8mCzCy3UD8v4_MLXIV-7X3jZRSQS6a3MxFWEv4-D0R2LhGlzSXuBGzI970RV2nsp22jIHA6bkLUBH-zNHOLQTRzuP_-BsGERrdxWFw6KT-z4gcjKaeXiPcIVFQsUt6wiybv59-GONa1BlVcYZ609PgPJ2A"
            />
            {/* Pulse rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] md:w-[600px] md:h-[600px] rounded-full border-4 border-service-blue/30 bg-service-blue/10 pulse-icon pointer-events-none"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] md:w-[350px] md:h-[350px] rounded-full border-2 border-service-blue/20 bg-service-blue/5 pointer-events-none"></div>
            {/* HQ Pin */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
              <div className="bg-navy-deep text-white px-4 py-2 rounded-lg shadow-xl mb-2 text-xs font-bold whitespace-nowrap">
                Klaus & Sons HQ (Montclair)
              </div>
              <MapPin className="text-emergency-red w-12 h-12 fill-emergency-red" />
            </div>
            {/* Legend */}
            <div className="absolute bottom-8 left-8 z-30">
              <div className="bg-white/90 p-4 rounded-lg shadow-lg backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 rounded-full bg-emergency-red"></div>
                  <span className="text-xs font-bold text-primary">Headquarters</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-service-blue opacity-50"></div>
                  <span className="text-xs text-on-surface-variant">30-Min Rapid Zone</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="text-center mt-6 text-sm text-on-surface-variant flex items-center justify-center gap-2">
          <Info className="text-service-blue w-4 h-4" />
          We typically arrive within 45–60 minutes for priority service calls.
        </p>
      </Reveal>
    </section>
  )
}
