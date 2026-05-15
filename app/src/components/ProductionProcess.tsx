'use client';

import { useEffect, useRef } from 'react';

const NAVY  = '#00192F';
const TEAL  = '#4C6665';
const TERRA = '#A26D5D';
const SAGE  = '#9AB5AE';
const STONE = '#DBDAD5';
const WHITE = '#FFFFFF';

const steps = [
  {
    num: '01',
    title: '需求確認',
    en: 'Requirement',
    desc: '了解客戶產品需求、數量、規格及預算，提供初步方案建議。',
  },
  {
    num: '02',
    title: '設計打樣',
    en: 'Design & Sample',
    desc: '設計稿件確認後提供實體樣品，快速反應修改意見。',
  },
  {
    num: '03',
    title: '報價確認',
    en: 'Quotation',
    desc: '透明報價，明確材料、工藝及交期，無隱藏費用。',
  },
  {
    num: '04',
    title: '量產製造',
    en: 'Mass Production',
    desc: '依確認稿正式開模量產，全程嚴格品質控管。',
  },
  {
    num: '05',
    title: '品管出貨',
    en: 'QC & Shipment',
    desc: '出貨前 100% 抽驗，協助安排物流，確保準時交付。',
  },
];

export default function ProductionProcess() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll<HTMLElement>('.proc-reveal').forEach((el, i) => {
            setTimeout(() => {
              el.style.opacity = '1';
              el.style.transform = 'translateY(0)';
            }, i * 110);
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
      id="process"
      style={{ background: WHITE, padding: '120px 40px' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Header */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 40, marginBottom: 72, alignItems: 'end',
        }}>
          <div className="proc-reveal" style={{
            opacity: 0, transform: 'translateY(28px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div style={{ width: 24, height: 1, background: TERRA }} />
              <span style={{
                fontSize: 11, fontWeight: 600, letterSpacing: '0.22em',
                color: TERRA, textTransform: 'uppercase',
              }}>Production Flow</span>
            </div>
            <h2 style={{
              fontSize: 'clamp(32px, 4vw, 52px)',
              fontWeight: 700, letterSpacing: '-0.02em',
              color: NAVY, lineHeight: 1.1, margin: 0,
            }}>
              生產流程
            </h2>
          </div>
          <div className="proc-reveal" style={{
            opacity: 0, transform: 'translateY(28px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}>
            <p style={{ fontSize: 15, color: TEAL, lineHeight: 1.75, margin: 0 }}>
              從第一次溝通到產品送達，我們提供透明、高效的全程服務，讓您安心採購。
            </p>
          </div>
        </div>

        {/* Steps */}
        <div style={{ position: 'relative' }}>
          {/* Horizontal connecting line (desktop) */}
          <div aria-hidden style={{
            position: 'absolute',
            top: 28, left: '10%', right: '10%',
            height: 1,
            background: `linear-gradient(to right, transparent, ${STONE} 10%, ${STONE} 90%, transparent)`,
          }} />

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: 0,
          }}>
            {steps.map((step, i) => (
              <div
                key={i}
                className="proc-reveal"
                style={{
                  opacity: 0, transform: 'translateY(28px)',
                  transition: 'opacity 0.7s ease, transform 0.7s ease',
                  display: 'flex', flexDirection: 'column', alignItems: 'center',
                  textAlign: 'center', padding: '0 16px',
                }}
              >
                {/* Step circle */}
                <div style={{
                  width: 56, height: 56, borderRadius: '50%',
                  background: i === 0 ? NAVY : WHITE,
                  border: `2px solid ${i === 0 ? NAVY : STONE}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 28, position: 'relative', zIndex: 1,
                  flexShrink: 0,
                  transition: 'background 0.3s, border-color 0.3s',
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = NAVY;
                    e.currentTarget.style.borderColor = NAVY;
                    const num = e.currentTarget.querySelector('span');
                    if (num) num.style.color = WHITE;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = i === 0 ? NAVY : WHITE;
                    e.currentTarget.style.borderColor = i === 0 ? NAVY : STONE;
                    const num = e.currentTarget.querySelector('span');
                    if (num) num.style.color = i === 0 ? WHITE : TEAL;
                  }}
                >
                  <span style={{
                    fontSize: 13, fontWeight: 700, letterSpacing: '0.04em',
                    color: i === 0 ? WHITE : TEAL,
                    transition: 'color 0.3s',
                  }}>{step.num}</span>
                </div>

                {/* Step content */}
                <div>
                  <h3 style={{
                    fontSize: 16, fontWeight: 700, color: NAVY,
                    marginBottom: 4, letterSpacing: '-0.01em',
                  }}>{step.title}</h3>
                  <p style={{
                    fontSize: 10, fontWeight: 500, letterSpacing: '0.1em',
                    color: SAGE, textTransform: 'uppercase', marginBottom: 14,
                  }}>{step.en}</p>
                  <p style={{ fontSize: 13, color: TEAL, lineHeight: 1.7, margin: 0 }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom note */}
        <div className="proc-reveal" style={{
          opacity: 0, transform: 'translateY(28px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
          marginTop: 72, padding: '28px 36px',
          background: STONE, borderRadius: 6,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 20,
        }}>
          <div>
            <p style={{ fontSize: 15, fontWeight: 600, color: NAVY, margin: 0, marginBottom: 4 }}>
              準備開始您的專案？
            </p>
            <p style={{ fontSize: 13, color: TEAL, margin: 0 }}>
              聯絡我們，免費諮詢您的 OEM/ODM 需求
            </p>
          </div>
          <a href="/quote" style={{
            background: NAVY, color: WHITE,
            padding: '12px 28px', borderRadius: 4,
            fontWeight: 600, fontSize: 13, letterSpacing: '0.06em',
            textDecoration: 'none', flexShrink: 0,
            transition: 'background 0.2s',
          }}
            onMouseEnter={e => (e.currentTarget.style.background = TEAL)}
            onMouseLeave={e => (e.currentTarget.style.background = NAVY)}
          >
            免費詢價
          </a>
        </div>
      </div>
    </section>
  );
}
