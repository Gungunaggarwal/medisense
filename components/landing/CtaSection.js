'use client';

import Link from 'next/link';
import { TypewriterEffectSmooth } from '../ui/typewriter-effect';

export default function CtaSection() {
  const words = [
    { text: "Take" },
    { text: "control" },
    { text: "of" },
    { text: "your" },
    { text: "health" },
    { text: "today.", className: "text-[#4169e1]" },
  ];

  return (
    <section style={{ padding: '120px 24px', background: '#000', position: 'relative', overflow: 'hidden' }}>
      <div className="grid-pattern" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />

      <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div className="reveal" style={{
          background: '#080d17',
          border: '1px solid rgba(255,107,43,0.2)',
          borderRadius: '4px',
          padding: '64px 24px',
          textAlign: 'center',
          position: 'relative', overflow: 'hidden',
          display: 'flex', flexDirection: 'column', alignItems: 'center'
        }}>
          {/* Top border */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, transparent, #4169e1, transparent)' }} />

          <p style={{ color: '#4169e1', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.18em', marginBottom: '8px' }}>
            GET STARTED
          </p>
          
          {/* Typewriter Effect */}
          <TypewriterEffectSmooth words={words} />

          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '40px', maxWidth: '480px', margin: '0 auto 40px' }}>
            Join thousands who trust MediSense for smarter health decisions. Free forever. No credit card required.
          </p>

          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/sign-in?tab=signup" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '14px 36px',
              background: '#4169e1',
              color: '#fff', fontWeight: 800, fontSize: '0.85rem', letterSpacing: '0.1em',
              textDecoration: 'none', borderRadius: '2px',
              transition: 'all 0.2s ease',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#000'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#4169e1'; e.currentTarget.style.color = '#fff'; }}
            >
              CREATE FREE ACCOUNT
            </Link>
            <Link href="/sign-in" style={{
              display: 'inline-flex', alignItems: 'center',
              padding: '14px 28px',
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.15)',
              color: 'rgba(255,255,255,0.6)', fontWeight: 600, fontSize: '0.82rem', letterSpacing: '0.08em',
              textDecoration: 'none', borderRadius: '2px',
              transition: 'all 0.2s ease',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#4169e1'; e.currentTarget.style.color = '#4169e1'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; }}
            >
              SIGN IN
            </Link>
          </div>

          <p style={{ color: 'rgba(255,255,255,0.15)', fontSize: '0.7rem', marginTop: '24px', letterSpacing: '0.06em' }}>
            🔒 ENCRYPTED · PRIVATE · NO SPAM
          </p>
        </div>
      </div>
    </section>
  );
}
