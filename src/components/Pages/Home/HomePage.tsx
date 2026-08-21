import { HeroSection } from "./HeroSection/HeroSection";

import Perks from "./Perks/Perks";
import HowItWorks from "./HowItWorks/HowItWorks";
import ComparisonSection from "./Comparison/Comparison";
import ContactSales from "./ContactSales/ContactSales";
import Faq from "./Faq/Faq";
import Testimonials from "./Testimonials/Testimonials";
import Features from "./FeatureCards/FeatureCards";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-24 relative">
      <HeroSection />
      <Perks/>
      <Features />
      <HowItWorks/>
      <ComparisonSection/>
      <ContactSales/>
      <Testimonials />
      <Faq />
    </div>
  );
}
