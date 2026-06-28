import { Header } from "@/components/header";
import { HeroSection } from "@/components/sections/hero-section";
import { PhilosophySection } from "@/components/sections/philosophy-section";
import { CollectionSection } from "@/components/sections/collection-section";
import { EditorialSection } from "@/components/sections/editorial-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { CTASection } from "@/components/sections/cta-section";
import { MapSection } from "@/components/sections/map-section";
import { FooterSection } from "@/components/sections/footer-section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'TG Montessori | Handcrafted Educational Toys & Learning Materials',
  description: 'Premium Montessori educational toys and playschool equipment. Handcrafted wooden learning materials for children aged 3-7. Spark curiosity and development with authentic Montessori tools.',
  keywords: ['Montessori toys', 'educational toys', 'wooden learning materials', 'playschool equipment', 'Montessori materials India', 'sensorial toys', 'early childhood learning'],
  openGraph: {
    title: 'TG Montessori | Premium Educational Toys',
    description: 'Discover handcrafted Montessori educational toys designed for optimal child development.',
    type: 'website',
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent" style={{ overflowX: "clip" }}>
      <Header />
      <HeroSection />
      <PhilosophySection />
      <CollectionSection />
      <TestimonialsSection />
      <MapSection />
      <EditorialSection />
      <CTASection />
      <FooterSection />
    </main>
  );
}
