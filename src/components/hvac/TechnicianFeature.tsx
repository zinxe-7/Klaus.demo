"use client"
import { CheckCircle2 } from "lucide-react"
import { Reveal } from "@/components/ui/Reveal"
import { useQuoteModal } from "@/components/ui/QuoteModal"

const credentials = [
  "NATE Certified Specialists",
  "Licensed, Bonded & Fully Insured",
  "Comprehensive Background Checks",
  "Drug-Free Workplace Environment",
]

export function TechnicianFeature() {
  const { openModal } = useQuoteModal()
  return (
    <section className="py-20 max-w-[1280px] mx-auto px-4 lg:px-16">
      <Reveal>
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="w-full lg:w-1/2">
            <div className="relative">
              <img
                alt="NATE certified HVAC technician"
                className="w-full h-[500px] object-cover rounded-xl shadow-xl"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDxHwA6KrZH_F1Vc2o5otDM78ICzwlVcZCOHP_7zKIDWzFqIb0C4O6BthPgXPu1USc5Dk0ldzkEQZsSLI9wRPckQ4rJpDc8VbhRfmKwzvZbNQ3kmp8Z1raZRh8rPh9Dox_MDdLgQS_dB7KSjA4BfmDs4440Ro8zzAknyYIpfBJu1rznwRc77o7HpcZNZQaxYv0prG8UToqBhH99RHB-PlUkBQ9sLawTyE95e193q0RYtshB547CSaIZ4QTThPgaFJG3V_4elj6f-w"
              />
              <div className="absolute -bottom-6 -right-6 bg-amber-accent p-6 rounded-xl shadow-lg hidden md:block">
                <p className="font-bold text-navy-deep text-xl">50 Years</p>
                <p className="text-navy-deep/70 text-sm font-bold uppercase tracking-wider">OF EXCELLENCE</p>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl font-bold text-primary mb-6">Expert NATE-Certified Technicians</h2>
            <p className="text-on-surface-variant mb-8">
              Our team isn't just experienced—they're certified by the industry's most rigorous standard. We invest in continuous education so you receive the most advanced technical service available.
            </p>
            <ul className="space-y-4 mb-10">
              {credentials.map((item, idx) => (
                <li key={idx} className="flex items-center gap-4">
                  <CheckCircle2 className="text-service-blue w-5 h-5 fill-service-blue/10" />
                  <span className="font-bold">{item}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={openModal}
              className="bg-navy-deep text-white px-10 py-4 rounded-lg font-bold uppercase tracking-wider hover:scale-105 transition-all active:scale-95 shadow-md"
            >
              Meet Our Team
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
