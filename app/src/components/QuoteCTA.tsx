'use client';

import { useEffect, useRef } from 'react';

const NAVY  = '#00192F';
const TEAL  = '#4C6665';
const TERRA = '#A26D5D';
const SAGE  = '#9AB5AE';
const STONE = '#DBDAD5';
const WHITE = '#FFFFFF';

const points = [
  '免費提供設計諮詢與初步報價',
  '30年製造經驗，品質有保障',
  '小批量打樣到大批量量產均可配合',
  'SGS / BSCI 認證，符合國際標準',
];

export default function QuoteCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll<HTMLElement>('.cta-reveal').forEach((el, i) => {
            setTimeout(() => {
              el.style.opacity = '1';
              el.style.transform = 'translateY(0)';
            }, i * 100);
          });
        }
      }),
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      style={{
        background: NAVY,
        padding: '120px 40px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative background */}
      <div aria-hidden style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 50% 60% at 100% 50%, rgba(162,109,93,0.18) 0%, transparent 55%),
          radial-gradient(ellipse 30% 40% at 0% 100%, rgba(76,102,101,0.2) 0%, transparent 50%)
        `,
      }} />
      <div aria-hidden style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 600, height: 600, borderRadius: '50%',
        border: '1px solid rgba(154,181,174,0.06)',
        pointerEvents: 'none',
      }} />
      <div aria-hidden style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 900, height: 900, borderRadius: '50%',
        border: '1px solid rgba(154,181,174,0.04)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 80, alignItems: 'center',
        }}>

          {/* Left: headline */}
          <div>
            <div className="cta-reveal" style={{
              opacity: 0, transform: 'translateY(28px)',
              transition: 'opacity 0.7s ease, transform 0.7s ease',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                <div style={{ width: 24, height: 1, background: TERRA }} />
                <span style={{
                  fontSize: 11, fontWeight: 600, letterSpacing: '0.22em',
                  color: TERRA, textTransform: 'uppercase',
                }}>Get a Free Quote</span>
              </div>
              <h2 style={{
                fontSize: 'clamp(32px, 4vw, 56px)',
                fontWeight: 700, letterSpacing: '-0.02em',
                color: WHITE, lineHeight: 1.1, margin: 0,
                marginBottom: 24,
              }}>
                立即詢價，<br />
                <span style={{ color: SAGE, fontWeight: 300 }}>讓創意成為商品</span>
              </h2>
              <p style={{
                fontSize: 15, color: 'rgba(219,218,213,0.75)', lineHeight: 1.75,
                maxWidth: 440, margin: 0,
              }}>
                無論您有任何 IP 授權商品、貼紙或客製化包裝需求，歡迎聯絡我們，我們將在 24 小時內回覆。
              </p>
            </div>
          </div>

          {/* Right: benefits + CTAs */}
          <div>
            {/* Checklist */}
            <div className="cta-reveal" style={{
              opacity: 0, transform: 'translateY(28px)',
              transition: 'opacity 0.7s ease, transform 0.7s ease',
              marginBottom: 40,
            }}>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
                {points.map((p, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                    <div style={{
                      width: 20, height: 20, borderRadius: '50%',
                      background: `${TERRA}25`, border: `1px solid ${TERRA}60`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0, marginTop: 1,
                    }}>
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6l3 3 5-5" stroke={TERRA} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span style={{ fontSize: 14, color: 'rgba(219,218,213,0.85)', lineHeight: 1.5 }}>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA buttons */}
            <div className="cta-reveal" style={{
              opacity: 0, transform: 'translateY(28px)',
              transition: 'opacity 0.7s ease, transform 0.7s ease',
              display: 'flex', flexDirection: 'column', gap: 12,
            }}>
              <a href="/quote" style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                background: TERRA, color: WHITE,
                padding: '16px 36px', borderRadius: 4,
                fontWeight: 600, fontSize: 15, letterSpacing: '0.06em',
                textDecoration: 'none',
                transition: 'background 0.2s, transform 0.2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = '#8a5a4c'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = TERRA; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                填寫詢價單
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <a href="mailto:info@smilekid.com" style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                color: SAGE, fontSize: 14, fontWeight: 500,
                textDecoration: 'none', letterSpacing: '0.04em',
                padding: '12px 0',
                transition: 'color 0.2s',
              }}
                onMouseEnter={e => (e.currentTarget.style.color = WHITE)}
                onMouseLeave={e => (e.currentTarget.style.color = SAGE)}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7L12 13 2 7"/>
                </svg>
                info@smilekid.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
