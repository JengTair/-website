'use client';

import { useEffect, useRef } from 'react';

const NAVY  = '#2A2219';
const TEAL  = '#4C6665';
const TERRA = '#A26D5D';
const SAGE  = '#6B8F8A';
const STONE = '#F0EDE7';
const WHITE = '#FFFFFF';

const products = [
  {
    id: 'ip',
    tag: 'IP Licensed Products',
    title: 'IP 授權商品',
    subtitle: '官方授權 · 蠟筆小新、三麗鷗等知名 IP',
    description: '我們擁有多個國際知名 IP 的官方授權資格，能為品牌商及通路商提供合法、高質感的 IP 授權商品製造服務，讓您的商品在市場上更具競爭力。',
    tags: ['蠟筆小新', '三麗鷗', '授權製造', '商品企劃'],
    accent: TERRA,
    bg: '#FBF7F5',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="2" y="6" width="28" height="20" rx="3" stroke="#A26D5D" strokeWidth="1.5"/>
        <path d="M10 16l4 4 8-8" stroke="#A26D5D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="16" cy="3" r="2" fill="#A26D5D" opacity="0.4"/>
      </svg>
    ),
  },
  {
    id: 'sticker',
    tag: 'Sticker Manufacturing',
    title: '貼紙製造',
    subtitle: '防水 · 抗UV · 雷射切割 · 多種工藝',
    description: '30年專業貼紙製造經驗，提供從材質選擇、結構設計、印刷工藝到後加工的完整解決方案。多元材質與工藝，滿足各式場景需求。',
    tags: ['防水貼紙', '雷射切割', '燙金壓凹', '特殊材質'],
    accent: TEAL,
    bg: '#F3F7F7',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M6 8h20v16a2 2 0 01-2 2H8a2 2 0 01-2-2V8z" stroke="#4C6665" strokeWidth="1.5"/>
        <path d="M6 8l4-4h12l4 4" stroke="#4C6665" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M11 16h10M11 20h6" stroke="#4C6665" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 'packaging',
    tag: 'Custom Soft Packaging',
    title: '客製化軟包裝',
    subtitle: 'OPP · PE · 複合材質 · 全彩印刷',
    description: '提供各類軟包裝設計製造服務，包括夾鏈袋、自立袋、吊卡袋等多種包裝形式，支援品牌客製化印刷與特殊工藝，兼顧美觀與實用性。',
    tags: ['自立袋', '夾鏈袋', '吊卡包裝', '環保材質'],
    accent: NAVY,
    bg: '#F0F3F5',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M8 10c0-1.1.9-2 2-2h12a2 2 0 012 2v14a2 2 0 01-2 2H10a2 2 0 01-2-2V10z" stroke="#00192F" strokeWidth="1.5"/>
        <path d="M12 8V6a2 2 0 014 0v2" stroke="#00192F" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M12 15h8M12 19h5" stroke="#00192F" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function ProductCategories() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll<HTMLElement>('.prod-reveal').forEach((el, i) => {
            setTimeout(() => {
              el.style.opacity = '1';
              el.style.transform = 'translateY(0)';
            }, i * 130);
          });
        }
      }),
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="products"
      style={{ background: STONE, padding: '120px 40px' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Header */}
        <div className="prod-reveal" style={{
          opacity: 0, transform: 'translateY(28px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
          marginBottom: 72,
          display: 'flex', flexDirection: 'column', gap: 16,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 24, height: 1, background: TERRA }} />
            <span style={{
              fontSize: 11, fontWeight: 600, letterSpacing: '0.22em',
              color: TERRA, textTransform: 'uppercase',
            }}>Our Products</span>
          </div>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 52px)',
            fontWeight: 700, letterSpacing: '-0.02em',
            color: NAVY, lineHeight: 1.1, margin: 0,
          }}>
            三大核心產品
          </h2>
          <p style={{ fontSize: 15, color: TEAL, maxWidth: 480, lineHeight: 1.7, margin: 0 }}>
            從 IP 授權到客製化製造，我們提供完整的一站式解決方案
          </p>
        </div>

        {/* Product cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 24,
        }}>
          {products.map((p, i) => (
            <div
              key={p.id}
              className="prod-reveal card-hover"
              style={{
                opacity: 0, transform: 'translateY(28px)',
                transition: 'opacity 0.7s ease, transform 0.7s ease, box-shadow 0.3s ease',
                background: p.bg,
                borderRadius: 8,
                overflow: 'hidden',
                border: `1px solid rgba(0,25,47,0.07)`,
                display: 'flex', flexDirection: 'column',
              }}
            >
              {/* Card top color strip */}
              <div style={{ height: 4, background: p.accent }} />

              <div style={{ padding: '36px 36px 32px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                {/* Icon + tag row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
                  <div style={{
                    width: 60, height: 60, borderRadius: 8,
                    background: WHITE, display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 2px 8px rgba(0,25,47,0.08)',
                  }}>
                    {p.icon}
                  </div>
                  <span style={{
                    fontSize: 10, fontWeight: 600, letterSpacing: '0.14em',
                    color: p.accent, textTransform: 'uppercase',
                    padding: '4px 10px',
                    border: `1px solid ${p.accent}`,
                    borderRadius: 2, opacity: 0.8,
                  }}>{p.tag}</span>
                </div>

                {/* Title */}
                <h3 style={{
                  fontSize: 22, fontWeight: 700,
                  color: NAVY, letterSpacing: '-0.01em',
                  marginBottom: 6,
                }}>{p.title}</h3>
                <p style={{ fontSize: 12, color: p.accent, fontWeight: 500, marginBottom: 16 }}>{p.subtitle}</p>

                {/* Description */}
                <p style={{
                  fontSize: 14, color: TEAL, lineHeight: 1.75,
                  marginBottom: 28, flex: 1,
                }}>{p.description}</p>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}>
                  {p.tags.map(t => (
                    <span key={t} style={{
                      fontSize: 11, fontWeight: 500,
                      color: TEAL, padding: '4px 10px',
                      background: WHITE, borderRadius: 2,
                      border: `1px solid ${STONE}`,
                    }}>{t}</span>
                  ))}
                </div>

                {/* CTA link */}
                <a href="/quote" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  fontSize: 13, fontWeight: 600, color: p.accent,
                  textDecoration: 'none', letterSpacing: '0.04em',
                  transition: 'gap 0.2s',
                }}
                  onMouseEnter={e => {
                    const svg = e.currentTarget.querySelector('svg');
                    if (svg) svg.style.transform = 'translateX(4px)';
                  }}
                  onMouseLeave={e => {
                    const svg = e.currentTarget.querySelector('svg');
                    if (svg) svg.style.transform = 'translateX(0)';
                  }}
                >
                  詢問此產品
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'transform 0.2s' }}>
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
