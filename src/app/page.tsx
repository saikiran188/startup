import React from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
import { TrustSection } from '@/components/sections/TrustSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { WhyChooseUsSection } from '@/components/sections/WhyChooseUsSection';
import { FeaturedProjectsSection } from '@/components/sections/FeaturedProjectsSection';
import { WorkingProcessSection } from '@/components/sections/WorkingProcessSection';
import { IndustriesSection } from '@/components/sections/IndustriesSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { ConversionCTASection } from '@/components/sections/ConversionCTASection';
import { FAQSection } from '@/components/sections/FAQSection';

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Section 1: Hero Section */}
      <HeroSection />

      {/* Section 2: Trust and Value Proposition */}
      <TrustSection />

      {/* Section 3: Our Services */}
      <ServicesSection />

      {/* Section 4: Why Choose Us */}
      <WhyChooseUsSection />

      {/* Section 5: Featured Projects */}
      <FeaturedProjectsSection />

      {/* Section 6: Our Working Process */}
      <WorkingProcessSection />

      {/* Section 7: Industries We Serve */}
      <IndustriesSection />

      {/* Section 8: Client Testimonials */}
      <TestimonialsSection />

      {/* Section 9: Strong Conversion Section */}
      <ConversionCTASection />

      {/* Section 10: FAQ */}
      <FAQSection />
    </div>
  );
}
