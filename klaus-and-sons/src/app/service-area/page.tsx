import type { Metadata } from "next"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { ServiceAreaHero } from "@/components/service-area/ServiceAreaHero"
import { MapSection } from "@/components/service-area/MapSection"
import { CityCards } from "@/components/service-area/CityCards"
import { ResponseBanner } from "@/components/service-area/ResponseBanner"
import { AreaCTA } from "@/components/service-area/AreaCTA"

export const metadata: Metadata = {
  title: "Service Areas | Klaus & Sons Plumbing, Heating & Air Conditioning",
  description: "Montclair-based, serving the entire Inland Empire. Fast response across Southern California.",
}

export default function ServiceAreaPage() {
  return (
    <>
      <Header />
      <main>
        <ServiceAreaHero />
        <MapSection />
        <CityCards />
        <ResponseBanner />
        <AreaCTA />
      </main>
      <Footer />
    </>
  )
}
