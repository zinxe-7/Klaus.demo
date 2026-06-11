import { EmergencyStrip } from "@/components/layout/EmergencyStrip"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { HeroSection } from "@/components/home/HeroSection"
import { TrustBar } from "@/components/home/TrustBar"
import { ServicesGrid } from "@/components/home/ServicesGrid"
import { WhyChooseUs } from "@/components/home/WhyChooseUs"
import { QuoteForm } from "@/components/home/QuoteForm"
import { Reviews } from "@/components/home/Reviews"
import { ServiceArea } from "@/components/home/ServiceArea"
import { FinancingBanner } from "@/components/home/FinancingBanner"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <TrustBar />
        <ServicesGrid />
        <WhyChooseUs />
        <div id="quote">
          <QuoteForm />
        </div>
        <div id="reviews">
          <Reviews />
        </div>
        <ServiceArea />
        <FinancingBanner />
      </main>
      <Footer />
    </>
  )
}
