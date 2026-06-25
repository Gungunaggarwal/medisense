'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/landing/Navbar';
import HeroSection from '@/components/landing/HeroSection';
import FeaturesSection from '@/components/landing/FeaturesSection';
import HowItWorksSection from '@/components/landing/HowItWorksSection';
import StatsSection from '@/components/landing/StatsSection';
import TestimonialsSection from '@/components/landing/TestimonialsSection';
import CtaSection from '@/components/landing/CtaSection';
import Footer from '@/components/landing/Footer';
import { TextGenerateEffect } from '@/components/ui/text-generate-effect';

const quoteWords = `Healthcare shouldn't be a maze. We built MediSense to give you instant clarity. By combining state-of-the-art AI with clinical intelligence, we transform confusing medical jargon, ambiguous symptoms, and complex reports into personalized, actionable insights. Your health, decoded.`;

export default function LandingPage() {
  useEffect(() => {
    // Scroll reveal observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );

    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#020409] overflow-x-hidden">
      <Navbar />
      <HeroSection />
      
      <div style={{ maxWidth: '1200px', margin: '80px auto 40px auto', padding: '0 24px', textAlign: 'left' }}>
        <TextGenerateEffect 
          words={quoteWords} 
          className="text-2xl md:text-4xl"
        />
      </div>

      <FeaturesSection />
      <HowItWorksSection />
      <StatsSection />
      <TestimonialsSection />
      <CtaSection />
      <Footer />
    </div>
  );
}
