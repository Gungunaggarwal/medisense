'use client';

import React from 'react';
import { HeroParallax } from '../ui/hero-parallax';

/*
  4 MediSense AI Agents — each shown 3-4 times across the 3 rows
  so we fill 15 cards (5 per row) with varied angles/views.
*/
const agents = [
  {
    title: 'Symptom Checker AI',
    subtitle: 'Describe symptoms, get instant analysis',
    link: '/sign-in',
    thumbnail: '/agent_symptom.png',
  },
  {
    title: 'Report Analyzer',
    subtitle: 'Upload reports, decode complex results',
    link: '/sign-in',
    thumbnail: '/agent_report.png',
  },
  {
    title: 'Drug Interaction Agent',
    subtitle: 'Check medication safety & conflicts',
    link: '/sign-in',
    thumbnail: '/agent_drug.png',
  },
  {
    title: 'Health Monitor',
    subtitle: 'Track vitals & wellness trends',
    link: '/sign-in',
    thumbnail: '/agent_health.png',
  },
];

// Fill 10 slots (2 rows × 5) cycling through the 4 agents
const products = Array.from({ length: 10 }, (_, i) => {
  const agent = agents[i % agents.length];
  return { ...agent, title: agent.title, key: `${agent.title}-${i}` };
});

export default function HeroSection() {
  return (
    <section style={{ background: '#000', position: 'relative' }}>
      <HeroParallax products={products} />
    </section>
  );
}
