import type { Metadata } from "next"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { PlumbingHero } from "@/components/plumbing/PlumbingHero"
import { PlumbingServices } from "@/components/plumbing/PlumbingServices"
import { PlumbingFeature } from "@/components/plumbing/PlumbingFeature"
import { CommercialBanner } from "@/components/plumbing/CommercialBanner"
import { FinancingStrip } from "@/components/plumbing/FinancingStrip"

export const metadata: Metadata = {
  title: "Expert Plumbing Services | Klaus & Sons",
  description: "Available 24/7, licensed & insured. Expert plumbing solutions for Inland Empire families since 1973.",
}

export default function PlumbingPage() {
  return (
    <>
      <Header />
      <main>
        <PlumbingHero />
        <PlumbingServices />
        <PlumbingFeature />
        <CommercialBanner />
        <FinancingStrip />
      </main>
      <Footer />
    </>
  )
}
