'use client';

import { useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';

function SignInForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [tab, setTab] = useState(searchParams.get('tab') === 'signup' ? 'signup' : 'signin');
  const callbackUrl = searchParams.get('callbackUrl') || '/dashboard';
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '', dob: '', phone: '', gender: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const validate = () => {
    const e = {};
    if (tab === 'signup' && !formData.name.trim()) e.name = 'Full name is required';
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Enter a valid email';
    if (formData.password.length < 8) e.password = 'Minimum 8 characters';
    if (tab === 'signup' && formData.password !== formData.confirmPassword) e.confirmPassword = 'Passwords do not match';
    if (tab === 'signup' && !formData.dob) e.dob = 'Date of birth is required';
    return e;
  };

  const { signIn } = require("next-auth/react");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);

    try {
      if (tab === 'signup') {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        if (!res.ok) {
          const errorText = await res.text();
          setErrors({ email: errorText });
          setLoading(false);
          return;
        }
      }

      const res = await signIn('credentials', {
        email: formData.email,
        password: formData.password,
        redirect: false
      });

      if (res?.error) {
        setErrors({ password: 'Invalid email or password' });
      } else {
        router.push(callbackUrl);
      }
    } catch (error) {
      console.error(error);
      setErrors({ email: 'Something went wrong' });
    }
    setLoading(false);
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    await signIn('google', { callbackUrl });
  };

  const inputStyle = (field) => ({
    width: '100%',
    padding: '11px 14px',
    background: '#0a0f1a',
    border: `1px solid ${errors[field] ? 'rgba(239,68,68,0.6)' : 'rgba(255,255,255,0.09)'}`,
    borderRadius: '6px',
    color: '#f0f4ff',
    fontSize: '0.9rem',
    outline: 'none',
    fontFamily: 'inherit',
    transition: 'border-color 0.2s',
  });

  return (
    <div style={{
      minHeight: '100vh',
      background: '#000',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '80px 24px 40px',
      position: 'relative',
    }}>
      {/* Grid */}
      <div className="grid-pattern" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />

      {/* Glow orb */}
      <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)', width: '500px', height: '300px', background: 'radial-gradient(ellipse, rgba(255,107,43,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: '440px', position: 'relative', zIndex: 10 }}>

        {/* Back */}
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'rgba(255,255,255,0.35)', fontSize: '0.8rem', textDecoration: 'none', marginBottom: '28px', letterSpacing: '0.06em', transition: 'color 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.color = '#4169e1'}
          onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.35)'}
        >
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
          BACK
        </Link>

        {/* Card — solid, no glassmorphism */}
        <div style={{
          background: '#080d17',
          border: '1px solid rgba(255,255,255,0.09)',
          borderRadius: '4px',
          padding: '36px 32px',
          position: 'relative',
          overflow: 'hidden',
          animation: 'fadeUp 0.5s ease both',
        }}>
          {/* Top orange line */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: '#4169e1' }} />

          {/* Logo */}
          <div style={{ marginBottom: '28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '28px', height: '28px', background: '#4169e1', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '2px' }}>
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: '1rem', color: '#f0f4ff', letterSpacing: '-0.03em' }}>
                MEDI<span style={{ color: '#4169e1' }}>SENSE</span>
              </span>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem', marginTop: '6px' }}>
              {tab === 'signin' ? 'Welcome back.' : 'Create your free account.'}
            </p>
          </div>

          {/* Tab switcher */}
          <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: '24px' }}>
            {[{ id: 'signin', label: 'Sign In' }, { id: 'signup', label: 'Create Account' }].map(t => (
              <button key={t.id} onClick={() => { setTab(t.id); setErrors({}); }} style={{
                flex: 1, padding: '10px 0',
                background: 'none', border: 'none',
                borderBottom: tab === t.id ? '2px solid #4169e1' : '2px solid transparent',
                color: tab === t.id ? '#f0f4ff' : 'rgba(255,255,255,0.3)',
                fontWeight: tab === t.id ? 700 : 400,
                fontSize: '0.82rem', letterSpacing: '0.08em',
                cursor: 'pointer', fontFamily: 'inherit',
                transition: 'all 0.2s',
                marginBottom: '-1px',
              }}>
                {t.label.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Google */}
          <button onClick={handleGoogle} disabled={googleLoading} id="google-signin-btn" style={{
            width: '100%', padding: '11px',
            background: '#111827',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '6px',
            color: '#f0f4ff', fontSize: '0.88rem', fontWeight: 500,
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
            fontFamily: 'inherit', marginBottom: '18px',
            transition: 'border-color 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
          >
            {googleLoading ? (
              <div style={{ width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.2)', borderTopColor: '#4169e1', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            )}
            Continue with Google
          </button>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
            <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.07)' }} />
            <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.72rem', letterSpacing: '0.06em' }}>OR</span>
            <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.07)' }} />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '13px' }}>

            {tab === 'signup' && (
              <div>
                <label style={{ display: 'block', color: 'rgba(255,255,255,0.45)', fontSize: '0.72rem', letterSpacing: '0.1em', marginBottom: '6px' }}>FULL NAME</label>
                <input id="signup-name" type="text" placeholder="Rahul Sharma" value={formData.name} onChange={e => setFormData(p => ({ ...p, name: e.target.value }))} style={inputStyle('name')}
                  onFocus={e => e.target.style.borderColor = '#4169e1'} onBlur={e => e.target.style.borderColor = errors.name ? 'rgba(239,68,68,0.6)' : 'rgba(255,255,255,0.09)'} />
                {errors.name && <p style={{ color: '#ef4444', fontSize: '0.72rem', marginTop: '4px' }}>{errors.name}</p>}
              </div>
            )}

            <div>
              <label style={{ display: 'block', color: 'rgba(255,255,255,0.45)', fontSize: '0.72rem', letterSpacing: '0.1em', marginBottom: '6px' }}>EMAIL</label>
              <input id={tab === 'signup' ? 'signup-email' : 'signin-email'} type="email" placeholder="you@example.com" value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))} style={inputStyle('email')}
                onFocus={e => e.target.style.borderColor = '#4169e1'} onBlur={e => e.target.style.borderColor = errors.email ? 'rgba(239,68,68,0.6)' : 'rgba(255,255,255,0.09)'} />
              {errors.email && <p style={{ color: '#ef4444', fontSize: '0.72rem', marginTop: '4px' }}>{errors.email}</p>}
            </div>

            <div>
              <label style={{ display: 'block', color: 'rgba(255,255,255,0.45)', fontSize: '0.72rem', letterSpacing: '0.1em', marginBottom: '6px' }}>PASSWORD</label>
              <div style={{ position: 'relative' }}>
                <input id={tab === 'signup' ? 'signup-password' : 'signin-password'} type={showPassword ? 'text' : 'password'} placeholder="Min. 8 characters" value={formData.password} onChange={e => setFormData(p => ({ ...p, password: e.target.value }))} style={{ ...inputStyle('password'), paddingRight: '44px' }}
                  onFocus={e => e.target.style.borderColor = '#4169e1'} onBlur={e => e.target.style.borderColor = errors.password ? 'rgba(239,68,68,0.6)' : 'rgba(255,255,255,0.09)'} />
                <button type="button" onClick={() => setShowPassword(p => !p)} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.3)' }}>
                  <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d={showPassword ? "M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" : "M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"} /></svg>
                </button>
              </div>
              {errors.password && <p style={{ color: '#ef4444', fontSize: '0.72rem', marginTop: '4px' }}>{errors.password}</p>}
            </div>

            {tab === 'signup' && (
              <>
                <div>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.45)', fontSize: '0.72rem', letterSpacing: '0.1em', marginBottom: '6px' }}>CONFIRM PASSWORD</label>
                  <input id="signup-confirm-password" type="password" placeholder="Repeat password" value={formData.confirmPassword} onChange={e => setFormData(p => ({ ...p, confirmPassword: e.target.value }))} style={inputStyle('confirmPassword')}
                    onFocus={e => e.target.style.borderColor = '#4169e1'} onBlur={e => e.target.style.borderColor = errors.confirmPassword ? 'rgba(239,68,68,0.6)' : 'rgba(255,255,255,0.09)'} />
                  {errors.confirmPassword && <p style={{ color: '#ef4444', fontSize: '0.72rem', marginTop: '4px' }}>{errors.confirmPassword}</p>}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label style={{ display: 'block', color: 'rgba(255,255,255,0.45)', fontSize: '0.72rem', letterSpacing: '0.1em', marginBottom: '6px' }}>DATE OF BIRTH</label>
                    <input id="signup-dob" type="date" value={formData.dob} onChange={e => setFormData(p => ({ ...p, dob: e.target.value }))} style={{ ...inputStyle('dob'), colorScheme: 'dark' }}
                      onFocus={e => e.target.style.borderColor = '#4169e1'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.09)'} />
                    {errors.dob && <p style={{ color: '#ef4444', fontSize: '0.72rem', marginTop: '4px' }}>{errors.dob}</p>}
                  </div>
                  <div>
                    <label style={{ display: 'block', color: 'rgba(255,255,255,0.45)', fontSize: '0.72rem', letterSpacing: '0.1em', marginBottom: '6px' }}>GENDER</label>
                    <select id="signup-gender" value={formData.gender} onChange={e => setFormData(p => ({ ...p, gender: e.target.value }))} style={{ ...inputStyle('gender'), colorScheme: 'dark', cursor: 'pointer' }}
                      onFocus={e => e.target.style.borderColor = '#4169e1'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.09)'}>
                      <option value="" style={{ background: '#0a0f1a' }}>Select</option>
                      <option value="male" style={{ background: '#0a0f1a' }}>Male</option>
                      <option value="female" style={{ background: '#0a0f1a' }}>Female</option>
                      <option value="other" style={{ background: '#0a0f1a' }}>Other</option>
                      <option value="prefer-not" style={{ background: '#0a0f1a' }}>Prefer not to say</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.45)', fontSize: '0.72rem', letterSpacing: '0.1em', marginBottom: '6px' }}>
                    PHONE <span style={{ color: 'rgba(255,255,255,0.2)' }}>(OPTIONAL)</span>
                  </label>
                  <input id="signup-phone" type="tel" placeholder="+91 98765 43210" value={formData.phone} onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))} style={inputStyle('phone')}
                    onFocus={e => e.target.style.borderColor = '#4169e1'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.09)'} />
                </div>
              </>
            )}

            {tab === 'signin' && (
              <div style={{ textAlign: 'right' }}>
                <a href="#" style={{ color: 'rgba(255,107,43,0.7)', fontSize: '0.75rem', textDecoration: 'none', letterSpacing: '0.06em' }}>FORGOT PASSWORD?</a>
              </div>
            )}

            <button id={tab === 'signup' ? 'create-account-btn' : 'sign-in-btn'} type="submit" disabled={loading} style={{
              width: '100%', padding: '12px',
              background: loading ? 'rgba(255,107,43,0.4)' : '#4169e1',
              border: 'none', borderRadius: '4px',
              color: '#fff', fontSize: '0.82rem', fontWeight: 800, letterSpacing: '0.12em',
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              fontFamily: 'inherit', marginTop: '4px',
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => { if (!loading) e.currentTarget.style.background = '#5a7de8'; }}
              onMouseLeave={e => { if (!loading) e.currentTarget.style.background = '#4169e1'; }}
            >
              {loading ? (
                <><div style={{ width: '14px', height: '14px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />{tab === 'signup' ? 'CREATING...' : 'SIGNING IN...'}</>
              ) : (
                tab === 'signup' ? 'CREATE ACCOUNT' : 'SIGN IN'
              )}
            </button>
          </form>

          <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.3)', fontSize: '0.78rem', marginTop: '18px' }}>
            {tab === 'signin' ? "No account? " : "Have an account? "}
            <button onClick={() => { setTab(tab === 'signin' ? 'signup' : 'signin'); setErrors({}); }} style={{ color: '#4169e1', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 700, fontFamily: 'inherit', letterSpacing: '0.04em' }}>
              {tab === 'signin' ? 'CREATE ONE' : 'SIGN IN'}
            </button>
          </p>
        </div>

        <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.15)', fontSize: '0.7rem', marginTop: '16px', letterSpacing: '0.06em' }}>
          BY CONTINUING, YOU AGREE TO OUR TERMS AND PRIVACY POLICY
        </p>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        input::placeholder, select option { color: rgba(240,244,255,0.2); }
      `}</style>
    </div>
  );
}

export default function SignInPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', background: '#000' }} />}>
      <SignInForm />
    </Suspense>
  );
}
