'use client';

import { useState } from 'react';

/* 品牌配色 tokens */
const BLUE = '#9EB384';
const BLUE_D = '#7A9268';
const G900 = '#1A1A1A';
const G500 = '#737373';
const G200 = '#CEDEBD';
const WHITE = '#FFFFFF';

interface NavItem {
  label: string;
  href: string;
}

interface NavigationProps {
  items: NavItem[];
}

export default function Navigation({ items }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'rgba(255,253,235,0.97)',
      backdropFilter: 'blur(12px)',
      borderBottom: `1px solid ${G200}`,
    }}>
      {/* Magazine red masthead bar */}
      <div style={{ background: '#CE2626', height: 3 }} />
      <nav style={{
        maxWidth: 1140, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 64, padding: '0 32px',
      }}>
        {/* Logo */}
        <a href="/" style={{ textDecoration: 'none', fontSize: 18, fontWeight: 900, color: G900, letterSpacing: '-0.5px' }}>
          正台<em style={{ fontStyle: 'normal', color: BLUE }}>國際</em>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex" style={{ display: 'flex', gap: 36, alignItems: 'center' }}>
          {items.map((item) => (
            <a key={item.href} href={item.href}
              style={{ fontSize: 14, color: G500, fontWeight: 500, textDecoration: 'none', transition: 'color .2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = BLUE)}
              onMouseLeave={e => (e.currentTarget.style.color = G500)}
            >{item.label}</a>
          ))}
          <a href="/quote"
            style={{ background: '#CE2626', color: WHITE, padding: '8px 22px', borderRadius: 6, fontWeight: 700, fontSize: 14, textDecoration: 'none', transition: 'background .2s' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#A81E1E')}
            onMouseLeave={e => (e.currentTarget.style.background = '#CE2626')}
          >詢問報價</a>
        </div>

        {/* Mobile button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden"
          style={{ padding: 8, background: 'none', border: 'none', cursor: 'pointer' }}
          aria-label="Toggle menu">
          <svg width="24" height="24" fill="none" stroke={G900} strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24">
            {isOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden" style={{ borderTop: `1px solid ${G200}`, padding: '16px 32px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {items.map((item) => (
            <a key={item.href} href={item.href}
              style={{ fontSize: 14, color: G500, fontWeight: 500, textDecoration: 'none', padding: '4px 0' }}
              onClick={() => setIsOpen(false)}
            >{item.label}</a>
          ))}
          <a href="/quote" style={{ background: '#CE2626', color: WHITE, padding: '10px 22px', borderRadius: 6, fontWeight: 700, fontSize: 14, textDecoration: 'none', textAlign: 'center', marginTop: 8 }}>
            詢問報價
          </a>
        </div>
      )}
    </header>
  );
}
