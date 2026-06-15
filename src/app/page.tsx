import HeroSection from "@/components/sections/HeroSection";
import TrustedBySection from "@/components/sections/TrustedBySection";
import ProductsGridSection from "@/components/sections/ProductsGridSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ScenesSection from "@/components/sections/ScenesSection";
import FeaturedCarouselSection from "@/components/sections/FeaturedCarouselSection";
import StatsSection from "@/components/sections/StatsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import AppDownloadSection from "@/components/sections/AppDownloadSection";
import FaqSection from "@/components/sections/FaqSection";
import CtaSection from "@/components/sections/CtaSection";

export default function Home() {
  return (
    <div className="flex flex-col overflow-hidden">
      <HeroSection />
      <TrustedBySection />
      <ProductsGridSection />
      <FeaturesSection />
      <HowItWorksSection />
      <ExperienceSection />
      <ScenesSection />
      <FeaturedCarouselSection />
      <StatsSection />
      <TestimonialsSection />
      <AppDownloadSection />
      <FaqSection />
      <CtaSection />
    </div>
  );
}
