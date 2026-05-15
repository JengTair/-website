'use client';

import { useState } from 'react';

const NAVY = '#132440';
const NAVY_D = '#16476A';
const TEAL = '#3B9797';
const SILVER = '#6B7A8D';
const BORDER = '#E2E5EA';
const WHITE = '#FFFFFF';
const G900 = '#1A1C20';

interface NavItem { label: string; href: string; }
interface NavigationProps { items: NavItem[]; }

export default function Navigation({ items }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'rgba(255,255,255,0.97)',
      backdropFilter: 'blur(12px)',
      borderBottom: `1px solid ${BORDER}`,
    }}>
      <nav style={{
        maxWidth: 1160, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 68, padding: '0 40px',
      }}>
        {/* Logo */}
        <a href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, background: NAVY, borderRadius: 6,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ color: WHITE, fontWeight: 900, fontSize: 14, letterSpacing: '-0.5px' }}>ZT</span>
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, color: G900, lineHeight: 1.1, letterSpacing: '-0.3px' }}>正台國際</div>
            <div style={{ fontSize: 10, color: SILVER, letterSpacing: '1px', textTransform: 'uppercase' }}>Jeng Tair International</div>
          </div>
        </a>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: 36, alignItems: 'center' }}>
          {items.map((item) => (
            <a key={item.href} href={item.href}
              style={{ fontSize: 14, color: SILVER, fontWeight: 500, textDecoration: 'none', transition: 'color .2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = TEAL)}
              onMouseLeave={e => (e.currentTarget.style.color = SILVER)}
            >{item.label}</a>
          ))}
          <a href="/quote"
            style={{
              background: NAVY, color: WHITE,
              padding: '9px 24px', borderRadius: 4,
              fontWeight: 700, fontSize: 14,
              textDecoration: 'none', transition: 'background .2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = NAVY_D)}
            onMouseLeave={e => (e.currentTarget.style.background = NAVY)}
          >立即詢價</a>
        </div>

        {/* Mobile button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            display: 'none',
            background: 'none', border: `1px solid ${BORDER}`,
            borderRadius: 4, padding: '6px 10px', cursor: 'pointer',
          }}
          aria-label="Toggle menu"
        >
          <div style={{ width: 18, height: 2, background: G900, marginBottom: 4 }} />
          <div style={{ width: 18, height: 2, background: G900, marginBottom: 4 }} />
          <div style={{ width: 18, height: 2, background: G900 }} />
        </button>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div style={{ background: WHITE, borderTop: `1px solid ${BORDER}`, padding: '16px 40px' }}>
          {items.map((item) => (
            <a key={item.href} href={item.href}
              style={{ display: 'block', padding: '12px 0', fontSize: 15, color: G900, textDecoration: 'none', borderBottom: `1px solid ${BORDER}` }}
            >{item.label}</a>
          ))}
          <a href="/quote"
            style={{ display: 'block', marginTop: 16, background: NAVY, color: WHITE, padding: '12px 24px', borderRadius: 4, fontWeight: 700, fontSize: 15, textDecoration: 'none', textAlign: 'center' }}
          >立即詢價</a>
        </div>
      )}
    </header>
  );
}
