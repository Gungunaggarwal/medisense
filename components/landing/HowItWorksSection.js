'use client';

const steps = [
  { num: '01', color: '#4169e1', title: 'Create your free account', desc: 'Sign up in seconds with Google or email. Your data stays private — we never sell or share your health information.' },
  { num: '02', color: '#00d4ff', title: 'Describe your health concern', desc: 'Type symptoms, upload a lab report, enter medications, or fill in your health profile. Our AI understands natural language.' },
  { num: '03', color: '#10b981', title: 'Get instant AI insights', desc: 'Receive clear, actionable analysis powered by Gemini. Understand your health with confidence and know exactly what to do next.' },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" style={{ padding: '120px 24px', background: '#020409' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        <div className="reveal" style={{ marginBottom: '80px' }}>
          <p style={{ color: '#4169e1', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.18em', marginBottom: '14px' }}>HOW IT WORKS</p>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 800, letterSpacing: '-0.04em', color: '#f0f4ff', lineHeight: 1.1 }}>
            Up and running in 3 simple steps
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '48px' }}>
          {steps.map((s, i) => (
            <div key={s.num} className={`reveal delay-${(i + 1) * 200}`} style={{ position: 'relative' }}>
              {/* Number */}
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '4rem', fontWeight: 900, color: `${s.color}18`, lineHeight: 1, marginBottom: '12px', letterSpacing: '-0.06em' }}>
                {s.num}
              </div>
              <div style={{ width: '2px', height: '32px', background: s.color, marginBottom: '16px' }} />
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.1rem', fontWeight: 700, color: '#f0f4ff', marginBottom: '10px', letterSpacing: '-0.02em' }}>{s.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.88rem', lineHeight: 1.75 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
