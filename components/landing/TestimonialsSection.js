'use client';

import { HoverEffect } from '../ui/card-hover-effect';

const testimonials = [
  { name: 'Priya Sharma',    role: 'Software Engineer, Bangalore', av: 'PS', color: '#4169e1', stars: 5, text: 'MediSense completely changed how I understand my health reports. I used to dread lab results. Now I get a clear explanation instantly.' },
  { name: 'Rahul Verma',     role: 'Marketing Manager, Mumbai',   av: 'RV', color: '#00d4ff', stars: 5, text: 'The drug interaction checker is a lifesaver. It caught a dangerous combination that even the pharmacy missed.' },
  { name: 'Dr. Ananya Patel',role: 'Physician, Delhi',            av: 'AP', color: '#10b981', stars: 5, text: 'Even as a doctor I find MediSense invaluable. The AI explanations are accurate and presented at the right level for patients.' },
  { name: 'Vikram Singh',    role: 'Entrepreneur, Pune',          av: 'VS', color: '#a855f7', stars: 5, text: 'The symptom checker doesn\'t just say "see a doctor" — it gives urgency levels, possible conditions, and questions to ask.' },
  { name: 'Meera Krishnan',  role: 'Teacher, Chennai',            av: 'MK', color: '#f59e0b', stars: 5, text: 'The health profile risk assessment was eye-opening. It flagged my lifestyle and gave a realistic action plan.' },
  { name: 'Arjun Mehta',     role: 'Student, Hyderabad',          av: 'AM', color: '#ef4444', stars: 5, text: 'Fast, accurate, and beautifully designed. The AI responses are so clear. This is what health tech should look like.' },
];

export default function TestimonialsSection() {
  return (
    <section style={{ padding: '120px 24px', background: '#060a0f' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        <div className="reveal" style={{ marginBottom: '40px' }}>
          <p style={{ color: '#4169e1', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.18em', marginBottom: '14px' }}>TESTIMONIALS</p>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 800, letterSpacing: '-0.04em', color: '#f0f4ff', lineHeight: 1.1 }}>
            Trusted across India
          </h2>
        </div>

        {/* Use the new Card Hover Effect */}
        <HoverEffect items={testimonials} />

      </div>
    </section>
  );
}
