'use client';

import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 500, suffix: 'K+', label: 'Health Queries Answered', color: '#4169e1' },
  { value: 99,  suffix: '%',  label: 'Response Accuracy',       color: '#00d4ff' },
  { value: 50,  suffix: 'ms', label: 'Avg. Response Time',      color: '#10b981' },
  { value: 24,  suffix: '/7', label: 'Always Available',         color: '#a855f7' },
];

function CountUp({ target, suffix, color, go }) {
  const [count, setCount] = useState(0);
  const done = useRef(false);
  useEffect(() => {
    if (!go || done.current) return;
    done.current = true;
    const steps = 60, dur = 1800;
    const inc = target / steps;
    let cur = 0;
    const t = setInterval(() => {
      cur += inc;
      if (cur >= target) { setCount(target); clearInterval(t); }
      else setCount(Math.floor(cur));
    }, dur / steps);
    return () => clearInterval(t);
  }, [go, target]);
  return <span style={{ color }}>{count.toLocaleString()}{suffix}</span>;
}

export default function StatsSection() {
  const [go, setGo] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setGo(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} style={{ padding: '100px 24px', background: '#000', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '48px', textAlign: 'center' }}>
        {stats.map(s => (
          <div key={s.label} className="reveal">
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, letterSpacing: '-0.05em', lineHeight: 1, marginBottom: '10px' }}>
              <CountUp target={s.value} suffix={s.suffix} color={s.color} go={go} />
            </div>
            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.8rem', fontWeight: 500, letterSpacing: '0.06em' }}>{s.label.toUpperCase()}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
