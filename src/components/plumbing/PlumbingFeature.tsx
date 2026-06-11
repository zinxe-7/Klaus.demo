"use client"
import { ShieldCheck, Sparkles, CreditCard } from "lucide-react"
import { Reveal } from "@/components/ui/Reveal"
import { useQuoteModal } from "@/components/ui/QuoteModal"

export function PlumbingFeature() {
  const { openModal } = useQuoteModal()
  return (
    <section className="py-20 bg-surface-muted overflow-hidden">
      <Reveal className="max-w-[1280px] mx-auto">
        <div className="flex flex-col lg:flex-row items-stretch">
          <div className="w-full lg:w-1/2 min-h-[400px] md:min-h-[600px] relative">
            <img
              className="absolute inset-0 w-full h-full object-cover"
              alt="Professional plumber inspecting copper pipes under kitchen sink"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlzNiWCkDBvh7oA3Xj_1w_dZdIyhYESCDVsHpXWfmA6fKzfhvo2Lrmbm1dI3OVmDSSqqCMk2TRw-Xp_47az10yXSWSVuq5b8KWvteHHTp-juiWh7O4WiSP38hWZLw3PkZp8njg1cJZnK6_ePEggltymZmJMMIhRyDI1lYi8H1XhlXj3mBS_mdyN-800qlPObBn8F8q99kTJoZ3paNEehy4H0AfwVE17qrkqxN1oTgS0Ese_mOKpZHVTkcuzF0lC9nTfdKxUgr1rZQ"
            />
          </div>
          <div className="w-full lg:w-1/2 bg-white p-10 md:p-16 lg:p-24 flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Done Right The First Time</h2>
            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <ShieldCheck className="text-service-blue pt-1 w-6 h-6 shrink-0" />
                <div>
                  <h4 className="text-xl font-bold mb-1">Licensed & Master Technicians</h4>
                  <p className="text-on-surface-variant">Every member of our team is fully vetted, licensed, and undergoes continuous training on the latest plumbing technology.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Sparkles className="text-service-blue pt-1 w-6 h-6 shrink-0" />
                <div>
                  <h4 className="text-xl font-bold mb-1">Clean & Respectful Service</h4>
                  <p className="text-on-surface-variant">We treat your home like our own. Our technicians use floor protectors and leave every workspace spotless.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CreditCard className="text-service-blue pt-1 w-6 h-6 shrink-0" />
                <div>
                  <h4 className="text-xl font-bold mb-1">Upfront Transparent Pricing</h4>
                  <p className="text-on-surface-variant">No hidden fees or surprise costs. We provide a detailed estimate before any work begins for your total peace of mind.</p>
                </div>
              </div>
            </div>
            <button
              onClick={openModal}
              className="bg-navy-deep text-white px-10 py-5 font-bold self-start uppercase tracking-wider rounded-lg hover:scale-105 transition-all active:scale-95 shadow-lg"
            >
              SCHEDULE SERVICE
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
