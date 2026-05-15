'use client';

import { useState, useEffect } from 'react';

const NAVY  = '#00192F';
const TEAL  = '#4C6665';
const TERRA = '#A26D5D';
const SAGE  = '#9AB5AE';
const STONE = '#DBDAD5';
const WHITE = '#FFFFFF';

interface NavItem { label: string; href: string }
interface NavigationProps { items: NavItem[] }

const navLinks = [
  { label: '關於我們', href: '#about' },
  { label: '產品',     href: '#products' },
  { label: 'OEM/ODM', href: '#oem' },
  { label: '精選案例', href: '#portfolio' },
  { label: '聯絡我們', href: '/contact' },
];

export default function Navigation({ items: _items }: NavigationProps) {
  const [isOpen,    setIsOpen]    = useState(false);
  const [scrolled, setScrolled]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.0)',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? `1px solid ${STONE}` : '1px solid transparent',
      transition: 'background 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease',
    }}>
      <nav style={{
        maxWidth: 1200, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 72, padding: '0 40px',
      }}>
        {/* Logo */}
        <a href="/" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: 1 }}>
          <span style={{
            fontSize: 17, fontWeight: 800, letterSpacing: '0.08em',
            color: scrolled ? NAVY : WHITE, transition: 'color 0.4s',
            lineHeight: 1,
          }}>
            正台國際有限公司
          </span>
          <span style={{
            fontSize: 10, fontWeight: 400, letterSpacing: '0.18em',
            color: scrolled ? SAGE : 'rgba(154,181,174,0.85)', transition: 'color 0.4s',
            textTransform: 'uppercase',
          }}>
            JENG TAIR INTERNATIONAL
          </span>
        </a>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}
          className="hidden md:flex">
          {navLinks.map(item => (
            <a key={item.href} href={item.href}
              style={{
                fontSize: 13, fontWeight: 500, letterSpacing: '0.04em',
                color: scrolled ? TEAL : 'rgba(219,218,213,0.9)',
                textDecoration: 'none', transition: 'color .2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = scrolled ? NAVY : WHITE)}
              onMouseLeave={e => (e.currentTarget.style.color = scrolled ? TEAL : 'rgba(219,218,213,0.9)')}
            >{item.label}</a>
          ))}
          <a href="/quote" style={{
            background: TERRA, color: WHITE,
            padding: '9px 24px', borderRadius: 4,
            fontWeight: 600, fontSize: 13, letterSpacing: '0.06em',
            textDecoration: 'none',
            transition: 'background .2s, transform .2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = '#8a5a4c'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = TERRA; e.currentTarget.style.transform = 'translateY(0)'; }}
          >詢問報價</a>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setIsOpen(!isOpen)}
          style={{ padding: 8, background: 'none', border: 'none', cursor: 'pointer', display: 'none' }}
          className="flex md:hidden"
          aria-label="Toggle menu">
          <svg width="22" height="22" fill="none" stroke={scrolled ? NAVY : WHITE} strokeWidth="1.8" strokeLinecap="round" viewBox="0 0 24 24">
            {isOpen
              ? <path d="M6 18L18 6M6 6l12 12" />
              : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </nav>

      {/* Mobile dropdown */}
      {isOpen && (
        <div style={{
          background: WHITE, borderTop: `1px solid ${STONE}`,
          padding: '20px 40px 28px',
          display: 'flex', flexDirection: 'column', gap: 18,
        }}>
          {navLinks.map(item => (
            <a key={item.href} href={item.href}
              style={{ fontSize: 15, color: TEAL, fontWeight: 500, textDecoration: 'none' }}
              onClick={() => setIsOpen(false)}
            >{item.label}</a>
          ))}
          <a href="/quote" style={{
            background: TERRA, color: WHITE,
            padding: '11px 24px', borderRadius: 4,
            fontWeight: 600, fontSize: 14, textDecoration: 'none',
            textAlign: 'center', marginTop: 4,
          }}>詢問報價</a>
        </div>
      )}
    </header>
  );
}
