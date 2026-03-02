import { HeroSection } from "@/components/home/hero-section"
import { WelcomeSection } from "@/components/home/welcome-section"
import { SpecialisationsSection } from "@/components/home/specialisations-section"
import { InvestmentOverview } from "@/components/home/investment-overview"
import { AboutSnapshot } from "@/components/home/about-snapshot"
import { CTASection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WelcomeSection />
      <SpecialisationsSection />
      <InvestmentOverview />
      <AboutSnapshot />
      <CTASection />
    </>
  )
}
