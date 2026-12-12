import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { FeaturedProducts } from "@/components/featured-products"
import { ServicesTeaser } from "@/components/services-teaser"
import { TestimonialsSection } from "@/components/testimonials-section"
import {FAQSection} from "@/components/faq-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { JsonLd, businessJsonLd } from "@/components/json-ld"

export const metadata = {
  alternates: { canonical: "/" },
}

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <FeaturedProducts />
        <ServicesTeaser />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
      <JsonLd data={businessJsonLd} />
    </div>
  )
}
