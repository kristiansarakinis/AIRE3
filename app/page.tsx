import { Suspense } from 'react';
import HeaderRealEstate from "@/components/HeaderRealEstate";
import HeroApple from "@/components/HeroApple";
import FeaturesApple from "@/components/FeaturesApple";
import ProductShowcase from "@/components/ProductShowcase";
import TestimonialsRealEstate from "@/components/TestimonialsRealEstate";
import CTAApple from "@/components/CTAApple";
import ContactApple from "@/components/ContactApple";
import FooterApple from "@/components/FooterApple";
import { Metadata } from 'next';

// Add metadata for SEO
export const metadata: Metadata = {
  title: 'AIRES - AI Scheduling for Real Estate Agents',
  description: 'Automate your bookings. Focus on closing deals. AIRES brings professional-grade AI scheduling to real estate agents with Apple-inspired simplicity.',
  keywords: 'AIRES, AI scheduling, real estate agents, calendar automation, appointment booking, real estate software',
};

export default function Home(): JSX.Element {
  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <HeaderRealEstate />
      </Suspense>
      <main className="bg-white">
        {/* AIRES - Apple-inspired AI Scheduling Landing Page */}
        <HeroApple />
        <FeaturesApple />
        <ProductShowcase />
        <TestimonialsRealEstate />
        <CTAApple />
        <ContactApple />
      </main>
      <FooterApple />
    </>
  );
}
