'use client';

import { useEffect, useRef } from 'react';

const NAVY  = '#00192F';
const TEAL  = '#4C6665';
const TERRA = '#A26D5D';
const SAGE  = '#9AB5AE';
const STONE = '#DBDAD5';
const WHITE = '#FFFFFF';

const features = [
  {
    num: '01',
    title: '設計開發',
    en: 'Design & Development',
    desc: '與客戶共同開發產品概念，提供專業設計建議，確保商品視覺符合品牌定位與市場需求。',
  },
  {
    num: '02',
    title: '打樣確認',
    en: 'Sampling & Approval',
    desc: '快速提供實體樣品，依照客戶意見修改調整，確保量產前達到品質標準。',
  },
  {
    num: '03',
    title: '彈性生產',
    en: 'Flexible Production',
    desc: '小批量試產到大批量量產均可配合，滿足不同規模客戶的靈活採購需求。',
  },
  {
    num: '04',
    title: '品質管控',
    en: 'Quality Control',
    desc: '全程嚴格品管，符合 SGS、BSCI 等國際認證標準，確保每批貨品質一致。',
  },
  {
    num: '05',
    title: '全球交付',
    en: 'Global Delivery',
    desc: '熟悉國際物流作業，可協助安排海運、空運，提供完整的出口報關服務。',
  },
];

const clients = [
  { label: '國際品牌商', en: 'Global Brands' },
  { label: '通路商', en: 'Distributors' },
  { label: 'OEM 客戶', en: 'OEM Buyers' },
  { label: '設計品牌', en: 'Design Brands' },
];

export default function OEMService() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll<HTMLElement>('.oem-reveal').forEach((el, i) => {
            setTimeout(() => {
              el.style.opacity = '1';
              el.style.transform = 'translateY(0)';
            }, i * 100);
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
      id="oem"
      style={{
        background: NAVY,
        padding: '120px 40px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background accent */}
      <div aria-hidden style={{
        position: 'absolute', top: 0, right: 0,
        width: '40%', height: '100%',
        background: `linear-gradient(135deg, rgba(76,102,101,0.15) 0%, transparent 60%)`,
        pointerEvents: 'none',
      }} />
      <div aria-hidden style={{
        position: 'absolute', bottom: 0, left: 0,
        width: '30%', height: '60%',
        background: `radial-gradient(ellipse at 0% 100%, rgba(162,109,93,0.12) 0%, transparent 60%)`,
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative' }}>

        {/* Top row: header + client types */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 60, marginBottom: 80, alignItems: 'end',
        }}>

          {/* Header */}
          <div>
            <div className="oem-reveal" style={{
              opacity: 0, transform: 'translateY(28px)',
              transition: 'opacity 0.7s ease, transform 0.7s ease',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                <div style={{ width: 24, height: 1, background: TERRA }} />
                <span style={{
                  fontSize: 11, fontWeight: 600, letterSpacing: '0.22em',
                  color: TERRA, textTransform: 'uppercase',
                }}>OEM / ODM Service</span>
              </div>
              <h2 style={{
                fontSize: 'clamp(32px, 4vw, 52px)',
                fontWeight: 700, letterSpacing: '-0.02em',
                color: WHITE, lineHeight: 1.1, margin: 0,
              }}>
                完整 OEM/ODM<br />
                <span style={{ color: SAGE, fontWeight: 300 }}>全方位製造服務</span>
              </h2>
            </div>
          </div>

          {/* Client types */}
          <div className="oem-reveal" style={{
            opacity: 0, transform: 'translateY(28px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}>
            <p style={{
              fontSize: 13, fontWeight: 500, letterSpacing: '0.1em',
              color: SAGE, textTransform: 'uppercase', marginBottom: 16,
            }}>服務對象</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {clients.map((c, i) => (
                <div key={i} style={{
                  padding: '10px 18px',
                  border: `1px solid rgba(154,181,174,0.3)`,
                  borderRadius: 3,
                }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: WHITE }}>{c.label}</div>
                  <div style={{ fontSize: 10, color: SAGE, letterSpacing: '0.08em' }}>{c.en}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 1,
          border: `1px solid rgba(76,102,101,0.25)`,
          borderRadius: 8,
          overflow: 'hidden',
        }}>
          {features.map((f, i) => (
            <div
              key={i}
              className="oem-reveal"
              style={{
                opacity: 0, transform: 'translateY(28px)',
                transition: 'opacity 0.7s ease, transform 0.7s ease',
                padding: '40px 32px',
                background: 'rgba(255,255,255,0.03)',
                borderRight: i < features.length - 1 ? `1px solid rgba(76,102,101,0.2)` : 'none',
                cursor: 'default',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(76,102,101,0.12)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.03)')}
            >
              <div style={{
                fontSize: 11, fontWeight: 700, letterSpacing: '0.16em',
                color: TERRA, marginBottom: 20,
              }}>{f.num}</div>
              <h3 style={{
                fontSize: 18, fontWeight: 600, color: WHITE,
                marginBottom: 6, letterSpacing: '-0.01em',
              }}>{f.title}</h3>
              <p style={{ fontSize: 11, color: SAGE, letterSpacing: '0.08em', marginBottom: 16 }}>{f.en}</p>
              <p style={{ fontSize: 13, color: 'rgba(219,218,213,0.7)', lineHeight: 1.75, margin: 0 }}>{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA row */}
        <div className="oem-reveal" style={{
          opacity: 0, transform: 'translateY(28px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
          marginTop: 56, display: 'flex',
          flexDirection: 'column', alignItems: 'flex-start', gap: 20,
        }}>
          <p style={{ fontSize: 15, color: 'rgba(154,181,174,0.8)', lineHeight: 1.7, maxWidth: 500, margin: 0 }}>
            無論是小批量樣品開發，還是大規模量產需求，我們都能提供靈活且專業的解決方案。
          </p>
          <a href="/quote" style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            background: TERRA, color: WHITE,
            padding: '14px 32px', borderRadius: 4,
            fontWeight: 600, fontSize: 14, letterSpacing: '0.06em',
            textDecoration: 'none',
            transition: 'background 0.2s, transform 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = '#8a5a4c'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = TERRA; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            立即詢問 OEM 報價
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
