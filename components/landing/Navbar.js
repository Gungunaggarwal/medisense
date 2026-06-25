'use client';

import Link from 'next/link';
import { Button } from '../ui/moving-border';

export default function Navbar() {
  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        padding: '20px 40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 100,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.0) 100%)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }}
    >
      <Link
        href="/"
        style={{
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <div
          style={{
            width: '28px',
            height: '28px',
            background: '#4169e1',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg
            width="14"
            height="14"
            fill="none"
            viewBox="0 0 24 24"
            stroke="#fff"
            strokeWidth="3"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 12.75l6 6 9-13.5"
            />
          </svg>
        </div>
        <span
          style={{
            color: '#fff',
            fontSize: '0.95rem',
            fontWeight: 700,
            letterSpacing: '0.06em',
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          MEDISENSE
        </span>
      </Link>

      <div style={{ display: 'flex', gap: '36px' }}>
        {['Features', 'How It Works', 'About'].map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase().replace(/\s+/g, '-')}`}
            style={{
              color: 'rgba(255,255,255,0.45)',
              fontSize: '0.78rem',
              letterSpacing: '0.08em',
              textDecoration: 'none',
              transition: 'color 0.25s',
              fontFamily: "'Inter', sans-serif",
            }}
            onMouseEnter={(e) => (e.target.style.color = '#fff')}
            onMouseLeave={(e) =>
              (e.target.style.color = 'rgba(255,255,255,0.45)')
            }
          >
            {l.toUpperCase()}
          </a>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <Link
          href="/sign-in"
          style={{
            color: 'rgba(255,255,255,0.45)',
            fontSize: '0.78rem',
            letterSpacing: '0.08em',
            textDecoration: 'none',
            fontFamily: "'Inter', sans-serif",
            transition: 'color 0.25s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = 'rgba(255,255,255,0.45)')
          }
        >
          SIGN IN
        </Link>
        <Button
          as={Link}
          href="/sign-in?tab=signup"
          borderRadius="0.5rem"
          className="bg-[#4169e1] hover:bg-[#5a7de8] text-white text-[0.78rem] font-bold tracking-[0.08em] px-6 py-[10px]"
          borderClassName="bg-[radial-gradient(#93c5fd_40%,transparent_60%)]"
          duration={3000}
        >
          GET STARTED
        </Button>
      </div>
    </nav>
  );
}
