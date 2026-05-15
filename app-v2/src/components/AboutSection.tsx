'use client';

import { useEffect, useRef } from 'react';

const NAVY  = '#2A2219';
const TEAL  = '#4C6665';
const TERRA = '#A26D5D';
const SAGE  = '#6B8F8A';
const STONE = '#E8E2D8';
const WHITE = '#FAF8F4';

const creds = [
  { label: 'SGS 認證', sub: 'SGS Certified' },
  { label: 'REACH 環保', sub: 'REACH Compliant' },
  { label: 'BSCI 驗廠', sub: 'Factory Audited' },
  { label: 'IP 官方授權', sub: 'Official Licensee' },
];

const milestones = [
  { year: '1993', text: '公司創立，開始貼紙製造業務' },
  { year: '2000', text: '取得第一個國際 IP 授權合作' },
  { year: '2010', text: '擴展客製化軟包裝生產線' },
  { year: '2020', text: '完成 BSCI 及 SGS 雙認證' },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll<HTMLElement>('.about-reveal').forEach((el, i) => {
            setTimeout(() => {
              el.style.opacity = '1';
              el.style.transform = 'translateY(0)';
            }, i * 100);
          });
        }
      }),
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      style={{ background: WHITE, padding: '120px 40px' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Section header */}
        <div className="about-reveal" style={{
          opacity: 0, transform: 'translateY(28px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
          marginBottom: 80,
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20,
          }}>
            <div style={{ width: 24, height: 1, background: TERRA }} />
            <span style={{
              fontSize: 11, fontWeight: 600, letterSpacing: '0.22em',
              color: TERRA, textTransform: 'uppercase',
            }}>About Us</span>
          </div>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 52px)',
            fontWeight: 700, letterSpacing: '-0.02em',
            color: NAVY, lineHeight: 1.1, margin: 0,
          }}>
            30年製造經驗<br />
            <span style={{ color: TEAL, fontWeight: 300 }}>專業品質 · 全球交付</span>
          </h2>
        </div>

        {/* Two-column layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 80,
          alignItems: 'start',
        }}>

          {/* Left: Company story */}
          <div>
            <div className="about-reveal" style={{
              opacity: 0, transform: 'translateY(28px)',
              transition: 'opacity 0.7s ease, transform 0.7s ease',
            }}>
              <p style={{
                fontSize: 17, color: TEAL, lineHeight: 1.9,
                marginBottom: 28,
              }}>
                正台國際有限公司（Jeng Tair International Ltd.）創立於 1993 年，總部位於台灣，是專業的 IP 授權商品、貼紙及客製化軟包裝製造商。
              </p>
              <p style={{
                fontSize: 15, color: '#6B7E7D', lineHeight: 1.85,
                marginBottom: 40,
              }}>
                我們服務對象涵蓋國際品牌商、通路商及 OEM 客戶，擁有完整的設計、打樣到量產能力，協助客戶以高效率方式將創意轉化為市場商品。
              </p>
            </div>

            {/* Credential tags */}
            <div className="about-reveal" style={{
              opacity: 0, transform: 'translateY(28px)',
              transition: 'opacity 0.7s ease, transform 0.7s ease',
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12,
            }}>
              {creds.map((c, i) => (
                <div key={i} style={{
                  padding: '16px 20px',
                  border: `1px solid ${STONE}`,
                  borderRadius: 4,
                  background: '#FAFAF9',
                }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: NAVY, marginBottom: 2 }}>{c.label}</div>
                  <div style={{ fontSize: 11, color: SAGE, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{c.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Timeline */}
          <div>
            <div className="about-reveal" style={{
              opacity: 0, transform: 'translateY(28px)',
              transition: 'opacity 0.7s ease, transform 0.7s ease',
              marginBottom: 32,
            }}>
              <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', color: SAGE, textTransform: 'uppercase' }}>
                Company Milestones
              </span>
            </div>

            <div style={{ position: 'relative' }}>
              {/* Vertical line */}
              <div style={{
                position: 'absolute', left: 38, top: 8, bottom: 8,
                width: 1, background: STONE,
              }} />

              {milestones.map((m, i) => (
                <div key={i} className="about-reveal" style={{
                  opacity: 0, transform: 'translateY(28px)',
                  transition: 'opacity 0.7s ease, transform 0.7s ease',
                  display: 'flex', gap: 28, marginBottom: 36,
                  alignItems: 'flex-start',
                }}>
                  {/* Year badge */}
                  <div style={{
                    width: 76, flexShrink: 0,
                    textAlign: 'center',
                    padding: '6px 0',
                    background: i === milestones.length - 1 ? NAVY : WHITE,
                    border: `1px solid ${i === milestones.length - 1 ? NAVY : STONE}`,
                    borderRadius: 2,
                    fontSize: 12, fontWeight: 700, letterSpacing: '0.06em',
                    color: i === milestones.length - 1 ? WHITE : TEAL,
                    position: 'relative', zIndex: 1,
                  }}>{m.year}</div>
                  <p style={{ fontSize: 14, color: '#6B7E7D', lineHeight: 1.6, margin: 0, paddingTop: 4 }}>
                    {m.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
