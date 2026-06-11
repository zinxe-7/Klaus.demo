import type { Metadata } from "next"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { HvacHero } from "@/components/hvac/HvacHero"
import { HvacServices } from "@/components/hvac/HvacServices"
import { LennoxSection } from "@/components/hvac/LennoxSection"
import { TechnicianFeature } from "@/components/hvac/TechnicianFeature"
import { SeasonalTip } from "@/components/hvac/SeasonalTip"

export const metadata: Metadata = {
  title: "Heating & Air Conditioning Services | Klaus & Sons",
  description: "Installation, repair & maintenance of all heating and AC systems. All brands serviced. Authorized Lennox dealer since 1973.",
}

export default function HvacPage() {
  return (
    <>
      <Header />
      <main>
        <HvacHero />
        <HvacServices />
        <LennoxSection />
        <TechnicianFeature />
        <SeasonalTip />
      </main>
      <Footer />
    </>
  )
}
