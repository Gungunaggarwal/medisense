'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const nav = [
  { href: '/dashboard',        label: 'Dashboard',        color: '#4169e1', icon: <svg width="17" height="17" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg> },
  { href: '/symptom-checker',  label: 'Symptom Checker',  color: '#00d4ff', icon: <svg width="17" height="17" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg> },
  { href: '/report-decoder',   label: 'Report Decoder',   color: '#10b981', icon: <svg width="17" height="17" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg> },
  { href: '/medications',      label: 'Medications',      color: '#f59e0b', icon: <svg width="17" height="17" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg> },
  { href: '/health-profile',   label: 'Health Profile',   color: '#a855f7', icon: <svg width="17" height="17" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg> },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle */}
      <button onClick={() => setOpen(!open)} className="lg:hidden"
        style={{ position: 'fixed', top: '14px', left: '14px', zIndex: 60, background: '#0a0f1a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', padding: '8px', cursor: 'pointer', color: '#f0f4ff' }}
      >
        <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {open && <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 40 }} onClick={() => setOpen(false)} />}

      <aside
        style={{
          position: 'fixed', top: 0, left: 0, height: '100%', width: '240px',
          background: '#060a0f',
          borderRight: '1px solid rgba(255,255,255,0.06)',
          zIndex: 50, display: 'flex', flexDirection: 'column',
          transition: 'transform 0.3s ease',
          transform: 'translateX(0)',
        }}
      >
        {/* Logo */}
        <div style={{ padding: '22px 18px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '28px', height: '28px', background: '#4169e1', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '2px', flexShrink: 0 }}>
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: '0.9rem', color: '#f0f4ff', letterSpacing: '-0.03em' }}>
              MEDI<span style={{ color: '#4169e1' }}>SENSE</span>
            </span>
          </Link>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '12px 10px', display: 'flex', flexDirection: 'column', gap: '2px', overflowY: 'auto' }}>
          <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.15em', padding: '0 8px', marginBottom: '6px' }}>NAVIGATION</p>
          {nav.map(({ href, label, icon, color }) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href} onClick={() => setOpen(false)} style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                padding: '9px 10px',
                borderRadius: '3px',
                textDecoration: 'none',
                background: active ? `${color}14` : 'transparent',
                borderLeft: active ? `2px solid ${color}` : '2px solid transparent',
                color: active ? color : 'rgba(255,255,255,0.4)',
                fontSize: '0.82rem', fontWeight: active ? 700 : 400,
                letterSpacing: '0.02em',
                transition: 'all 0.15s ease',
              }}
                onMouseEnter={e => { if (!active) { e.currentTarget.style.color = '#f0f4ff'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; } }}
                onMouseLeave={e => { if (!active) { e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; e.currentTarget.style.background = 'transparent'; } }}
              >
                <span style={{ color: active ? color : 'rgba(255,255,255,0.25)' }}>{icon}</span>
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Disclaimer */}
        <div style={{ padding: '14px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.12)', borderRadius: '3px', padding: '10px 12px' }}>
            <p style={{ color: 'rgba(245,158,11,0.65)', fontSize: '0.68rem', lineHeight: 1.6 }}>
              ⚠️ Informational only. Not a substitute for medical advice.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
