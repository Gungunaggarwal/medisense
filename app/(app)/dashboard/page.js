'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getMedications, getSymptomHistory, getHealthProfile } from '@/lib/storage';
import { LayoutGrid } from '@/components/ui/layout-grid';

const SkeletonSymptom = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">
        Symptom Checker
      </p>
      <p className="font-normal text-base text-blue-400 mt-1">AI Triage</p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Describe your symptoms to get an AI-powered triage assessment with urgency scoring and next steps.
      </p>
      <Link href="/symptom-checker" className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
        Start Check
      </Link>
    </div>
  );
};

const SkeletonReport = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">
        Report Decoder
      </p>
      <p className="font-normal text-base text-emerald-400 mt-1">PDF Upload</p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Upload or paste your lab reports and prescriptions. AI translates medical jargon into plain English.
      </p>
      <Link href="/report-decoder" className="inline-block bg-emerald-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-emerald-700 transition-colors">
        Decode Report
      </Link>
    </div>
  );
};

const SkeletonMedications = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">
        Medications
      </p>
      <p className="font-normal text-base text-amber-400 mt-1">Drug Safety</p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Check for dangerous drug interactions, food warnings, and manage your medication schedule.
      </p>
      <Link href="/medications" className="inline-block bg-amber-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-amber-700 transition-colors">
        Manage Meds
      </Link>
    </div>
  );
};

const SkeletonProfile = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">
        Health Profile
      </p>
      <p className="font-normal text-base text-purple-400 mt-1">Risk Dashboard</p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Get a personalized health risk assessment and action plan based on your lifestyle and vitals.
      </p>
      <Link href="/health-profile" className="inline-block bg-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors">
        View Profile
      </Link>
    </div>
  );
};

const cards = [
  {
    id: 1,
    title: "Symptom Checker",
    content: <SkeletonSymptom />,
    className: "md:col-span-2",
    thumbnail: "/agent_symptom.png",
  },
  {
    id: 2,
    title: "Report Decoder",
    content: <SkeletonReport />,
    className: "col-span-1",
    thumbnail: "/agent_report.png",
  },
  {
    id: 3,
    title: "Medications",
    content: <SkeletonMedications />,
    className: "col-span-1",
    thumbnail: "/agent_drug.png",
  },
  {
    id: 4,
    title: "Health Profile",
    content: <SkeletonProfile />,
    className: "md:col-span-2",
    thumbnail: "/agent_health.png",
  },
];

export default function DashboardPage() {
  const [stats, setStats] = useState({ medications: 0, symptomChecks: 0, hasProfile: false });

  useEffect(() => {
    setStats({
      medications: getMedications().length,
      symptomChecks: getSymptomHistory().length,
      hasProfile: !!getHealthProfile(),
    });
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-void, #020409)', padding: '32px 24px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: '32px' }}>
          <p style={{ color: '#00d4ff', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.08em', marginBottom: '8px' }}>
            DASHBOARD
          </p>
          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.03em',
            color: '#f0f4ff', marginBottom: '8px',
          }}>
            Welcome back 👋
          </h1>
          <p style={{ color: 'rgba(240,244,255,0.5)', fontSize: '0.95rem' }}>
            Your personal health intelligence platform — powered by Gemini AI
          </p>
        </div>

        {/* Stats (Glassmorphism removed, now solid cards) */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px', marginBottom: '32px' }}>
          {[
            { label: 'Medications', value: stats.medications, sub: 'tracked', color: '#f59e0b' },
            { label: 'Symptom Checks', value: stats.symptomChecks, sub: 'completed', color: '#00d4ff' },
            { label: 'Health Profile', value: stats.hasProfile ? 'Set ✓' : 'Pending', sub: stats.hasProfile ? 'Complete' : 'Set up now', color: stats.hasProfile ? '#10b981' : '#a855f7' },
            { label: 'AI Status', value: 'Active', sub: 'Gemini powered', color: '#10b981' },
          ].map((s) => (
            <div key={s.label} style={{
              background: '#0d1520', // Solid dark card background instead of glassmorphism
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '16px',
              padding: '20px',
              position: 'relative', overflow: 'hidden',
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(90deg, ${s.color}, ${s.color}44)` }} />
              <p style={{ color: 'rgba(240,244,255,0.4)', fontSize: '0.78rem', fontWeight: 500, marginBottom: '6px', letterSpacing: '0.04em' }}>
                {s.label.toUpperCase()}
              </p>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.6rem', fontWeight: 800, color: s.color, lineHeight: 1 }}>
                {s.value}
              </p>
              <p style={{ color: 'rgba(240,244,255,0.3)', fontSize: '0.75rem', marginTop: '4px' }}>{s.sub}</p>
            </div>
          ))}
        </div>

        {/* LayoutGrid for Health Tools */}
        <h2 style={{ color: 'rgba(240,244,255,0.5)', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.08em', marginBottom: '16px' }}>
          HEALTH TOOLS
        </h2>
        
        <div className="h-[600px] w-full mb-12 rounded-xl overflow-hidden border border-white/5 bg-[#0d1520]">
          <LayoutGrid cards={cards} />
        </div>

        {/* Disclaimer */}
        <div style={{
          background: 'rgba(245,158,11,0.06)',
          border: '1px solid rgba(245,158,11,0.15)',
          borderRadius: '14px',
          padding: '16px 20px',
          display: 'flex', gap: '12px', alignItems: 'flex-start',
        }}>
          <span style={{ fontSize: '1.1rem', flexShrink: 0 }}>⚠️</span>
          <div>
            <p style={{ color: 'rgba(245,158,11,0.9)', fontWeight: 600, fontSize: '0.85rem', marginBottom: '4px' }}>Medical Disclaimer</p>
            <p style={{ color: 'rgba(245,158,11,0.6)', fontSize: '0.8rem', lineHeight: 1.6 }}>
              MediSense AI provides informational content only. It is not a substitute for professional medical diagnosis, advice, or treatment. Always consult a qualified healthcare provider for medical concerns.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
