'use client';

import Link from 'next/link';

const footerLinks = {
  Product: ['Features', 'How It Works', 'Privacy Policy', 'Terms of Service'],
  Tools: ['Symptom Checker', 'Report Decoder', 'Drug Safety', 'Health Profile'],
  Company: ['About', 'Blog', 'Contact', 'Medical Disclaimer'],
};

export default function Footer() {
  return (
    <footer style={{
      background: '#060d1a',
      borderTop: '1px solid rgba(255,255,255,0.05)',
      padding: '64px 24px 32px',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.5fr repeat(3, 1fr)',
          gap: '48px',
          marginBottom: '48px',
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{
                width: '36px', height: '36px',
                background: 'linear-gradient(135deg, #00d4ff, #7c3aed)',
                borderRadius: '10px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.2rem', color: '#f0f4ff' }}>
                Medi<span style={{ color: '#00d4ff' }}>Sense</span>
              </span>
            </div>
            <p style={{ color: 'rgba(240,244,255,0.4)', fontSize: '0.88rem', lineHeight: 1.7, maxWidth: '220px', marginBottom: '20px' }}>
              Your AI-powered personal health intelligence platform. Smarter health decisions, always.
            </p>
            {/* Social placeholders */}
            <div style={{ display: 'flex', gap: '10px' }}>
              {['Twitter', 'LinkedIn', 'Instagram'].map((s) => (
                <div
                  key={s}
                  style={{
                    width: '34px', height: '34px',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '8px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', transition: 'all 0.2s ease',
                  }}
                  title={s}
                >
                  <span style={{ color: 'rgba(240,244,255,0.4)', fontSize: '0.7rem' }}>{s[0]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 style={{ color: '#f0f4ff', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.08em', marginBottom: '16px' }}>
                {category.toUpperCase()}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      style={{ color: 'rgba(240,244,255,0.4)', fontSize: '0.88rem', textDecoration: 'none', transition: 'color 0.2s ease' }}
                      onMouseEnter={e => e.target.style.color = '#00d4ff'}
                      onMouseLeave={e => e.target.style.color = 'rgba(240,244,255,0.4)'}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.05)',
          paddingTop: '24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: '12px',
        }}>
          <p style={{ color: 'rgba(240,244,255,0.25)', fontSize: '0.8rem' }}>
            © 2025 MediSense AI. All rights reserved.
          </p>
          <p style={{ color: 'rgba(240,244,255,0.2)', fontSize: '0.78rem', maxWidth: '500px', textAlign: 'right', lineHeight: 1.6 }}>
            ⚠️ MediSense provides informational content only. Not a substitute for professional medical advice. Always consult a healthcare provider.
          </p>
        </div>
      </div>
    </footer>
  );
}
