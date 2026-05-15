'use client';

import { useEffect, useRef } from 'react';

const NAVY  = '#FAF8F4';
const TEAL  = '#4C6665';
const TERRA = '#A26D5D';
const SAGE  = '#4C6665';
const STONE = '#2A2219';
const WHITE = '#2A2219';

interface HeroProps {
  title?: string;
  subtitle?: string;
  description?: string;
  backgroundImage?: string;
  cta?: {
    primary?: { text: string; href: string };
    secondary?: { text: string; href: string };
  };
}

const stats = [
  { value: '30+', label: 'Years of Manufacturing' },
  { value: '500+', label: 'Global Brand Partners' },
  { value: '50+', label: 'Licensed IP Brands' },
  { value: '100%', label: 'SGS Certified' },
];

export default function Hero({ description, cta }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>('.hero-reveal');
    items.forEach((item, i) => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(32px)';
      setTimeout(() => {
        item.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
      }, 180 + i * 120);
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      style={{
        minHeight: '100vh',
        background: NAVY,
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background geometric texture */}
      <div aria-hidden style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 60% 80% at 90% 20%, rgba(162,109,93,0.08) 0%, transparent 60%),
          radial-gradient(ellipse 40% 40% at 10% 80%, rgba(76,102,101,0.06) 0%, transparent 50%)
        `,
      }} />

      {/* Subtle grid lines */}
      <div aria-hidden style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(42,33,25,0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(42,33,25,0.05) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
      }} />

      {/* Decorative vertical line (Japanese minimal accent) */}
      <div aria-hidden style={{
        position: 'absolute', top: '10%', right: '8%',
        width: 1, height: '35%',
        background: `linear-gradient(to bottom, transparent, ${SAGE}, transparent)`,
        opacity: 0.4,
      }} />
      <div aria-hidden style={{
        position: 'absolute', top: '20%', right: 'calc(8% + 24px)',
        width: 1, height: '20%',
        background: `linear-gradient(to bottom, transparent, ${TEAL}, transparent)`,
        opacity: 0.3,
      }} />

      {/* Main content */}
      <div style={{
        maxWidth: 1200, margin: '0 auto', padding: '0 40px',
        width: '100%', flex: 1,
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        paddingTop: 120, paddingBottom: 80,
      }}>

        {/* Eyebrow */}
        <div className="hero-reveal" style={{
          display: 'inline-flex', alignItems: 'center', gap: 12,
          marginBottom: 32,
        }}>
          <div style={{ width: 32, height: 1, background: TERRA }} />
          <span style={{
            fontSize: 11, fontWeight: 600, letterSpacing: '0.22em',
            color: TERRA, textTransform: 'uppercase',
          }}>
            Taiwan Manufacturer · Est. 1993
          </span>
        </div>

        {/* Main headline */}
        <div className="hero-reveal">
          <h1 style={{
            fontSize: 'clamp(52px, 7vw, 88px)',
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            color: '#2A2219',
            marginBottom: 0,
          }}>
            正台國際
          </h1>
          <h1 style={{
            fontSize: 'clamp(52px, 7vw, 88px)',
            fontWeight: 300,
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            color: '#A26D5D',
            marginBottom: 0,
            fontStyle: 'italic',
          }}>
            有限公司
          </h1>
        </div>

        {/* English name */}
        <div className="hero-reveal" style={{ marginTop: 16, marginBottom: 40 }}>
          <span style={{
            fontSize: 'clamp(12px, 1.2vw, 15px)',
            fontWeight: 400, letterSpacing: '0.3em',
            color: 'rgba(76,102,101,0.8)', textTransform: 'uppercase',
          }}>
            JENG TAIR INTERNATIONAL LIMITED
          </span>
        </div>

        {/* Description */}
        <p className="hero-reveal" style={{
          fontSize: 'clamp(15px, 1.4vw, 17px)',
          color: 'rgba(42,33,25,0.7)',
          lineHeight: 1.85,
          maxWidth: 520,
          marginBottom: 48,
        }}>
          {description ?? '提供 IP 授權商品、貼紙製造與客製化軟包裝一站式服務，協助全球品牌商、通路商快速實現產品創意。'}
        </p>

        {/* CTAs */}
        <div className="hero-reveal" style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
          <a
            href={cta?.primary?.href ?? '/quote'}
            style={{
              background: TERRA, color: WHITE,
              padding: '14px 36px', borderRadius: 4,
              fontWeight: 600, fontSize: 14, letterSpacing: '0.08em',
              textDecoration: 'none',
              transition: 'background 0.2s, transform 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#8a5a4c'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = TERRA; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            {cta?.primary?.text ?? '詢問報價'}
          </a>
          <a
            href={cta?.secondary?.href ?? '#about'}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              color: '#4C6665', fontSize: 14, fontWeight: 500,
              letterSpacing: '0.06em', textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#2A2219')}
            onMouseLeave={e => (e.currentTarget.style.color = '#4C6665')}
          >
            {cta?.secondary?.text ?? '瞭解我們'}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>

      {/* Stats bar */}
      <div className="hero-reveal" style={{
        borderTop: `1px solid rgba(162,109,93,0.2)`,
        background: '#A26D5D',
      }}>
        <div style={{
          maxWidth: 1200, margin: '0 auto', padding: '0 40px',
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
        }}>
          {stats.map((stat, i) => (
            <div key={i} style={{
              padding: '28px 0',
              borderRight: i < stats.length - 1 ? `1px solid rgba(250,248,244,0.25)` : 'none',
              paddingLeft: i > 0 ? 32 : 0,
            }}>
              <div style={{
                fontSize: 'clamp(26px, 3vw, 36px)', fontWeight: 700,
                color: '#DBDAD5', letterSpacing: '-0.02em', lineHeight: 1,
                marginBottom: 4,
              }}>{stat.value}</div>
              <div style={{
                fontSize: 11, fontWeight: 500, letterSpacing: '0.12em',
                color: '#DBDAD5', textTransform: 'uppercase',
              }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div aria-hidden style={{
        position: 'absolute', bottom: 32, right: 40,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
      }}>
        <span style={{ fontSize: 10, letterSpacing: '0.2em', color: '#A26D5D', textTransform: 'uppercase', opacity: 0.6 }}>Scroll</span>
        <div style={{ width: 1, height: 40, background: `linear-gradient(to bottom, #A26D5D, transparent)`, opacity: 0.5 }} />
      </div>
    </section>
  );
}

