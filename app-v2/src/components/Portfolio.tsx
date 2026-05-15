'use client';

import { useEffect, useRef } from 'react';

const NAVY  = '#2A2219';
const TEAL  = '#4C6665';
const TERRA = '#A26D5D';
const SAGE  = '#6B8F8A';
const STONE = '#F0EDE7';
const WHITE = '#FFFFFF';

interface PortfolioItem { title: string; description: string; image?: string; }
interface PortfolioProps { items: PortfolioItem[]; }

const featured = [
  {
    category: 'IP 授權商品',
    tag: 'IP Licensed',
    title: '蠟筆小新系列貼紙',
    desc: '官方授權角色貼紙組合，多種尺寸及切割工藝，適合零售通路及禮品市場。',
    size: 'large',
    color: TERRA,
    bg: '#2A1510',
  },
  {
    category: '客製化貼紙',
    tag: 'Custom Sticker',
    title: '品牌防水貼紙',
    desc: '全彩印刷防水材質，精準雷射切割，品牌 LOGO 應用。',
    size: 'small',
    color: SAGE,
    bg: '#0A1F1E',
  },
  {
    category: '軟包裝',
    tag: 'Soft Packaging',
    title: '客製化夾鏈袋系列',
    desc: '食品級材質，支援全彩印刷，環保可再封設計。',
    size: 'small',
    color: TEAL,
    bg: '#051020',
  },
  {
    category: 'IP 授權商品',
    tag: 'IP Licensed',
    title: '三麗鷗角色商品',
    desc: 'Hello Kitty、Cinnamoroll 等多款官方授權周邊商品製造服務。',
    size: 'medium',
    color: TERRA,
    bg: '#1A0C09',
  },
  {
    category: '軟包裝',
    tag: 'ODM',
    title: '品牌自立袋包裝',
    desc: '高阻隔複合材質自立袋，支援印刷定製，適合食品、美妝、文具等品類。',
    size: 'medium',
    color: SAGE,
    bg: '#0D1A25',
  },
];

export default function Portfolio({ items: _items }: PortfolioProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll<HTMLElement>('.port-reveal').forEach((el, i) => {
            setTimeout(() => {
              el.style.opacity = '1';
              el.style.transform = 'translateY(0)';
            }, i * 100);
          });
        }
      }),
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      style={{ background: STONE, padding: '120px 40px' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Header */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
          marginBottom: 72, flexWrap: 'wrap', gap: 24,
        }}>
          <div className="port-reveal" style={{
            opacity: 0, transform: 'translateY(28px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div style={{ width: 24, height: 1, background: TERRA }} />
              <span style={{
                fontSize: 11, fontWeight: 600, letterSpacing: '0.22em',
                color: TERRA, textTransform: 'uppercase',
              }}>Featured Work</span>
            </div>
            <h2 style={{
              fontSize: 'clamp(32px, 4vw, 52px)',
              fontWeight: 700, letterSpacing: '-0.02em',
              color: NAVY, lineHeight: 1.1, margin: 0,
            }}>
              精選產品案例
            </h2>
          </div>
          <div className="port-reveal" style={{
            opacity: 0, transform: 'translateY(28px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}>
            <a href="/quote" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              fontSize: 13, fontWeight: 600, color: TEAL,
              textDecoration: 'none', letterSpacing: '0.04em',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = NAVY)}
              onMouseLeave={e => (e.currentTarget.style.color = TEAL)}
            >
              查看全部案例
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'auto auto',
          gap: 20,
        }}>
          {/* Large card spanning 2 rows */}
          {featured.slice(0, 1).map((item, i) => (
            <div
              key={i}
              className="port-reveal card-hover"
              style={{
                opacity: 0, transform: 'translateY(28px)',
                transition: 'opacity 0.7s ease, transform 0.7s ease, box-shadow 0.3s ease',
                gridRow: 'span 2',
                background: item.bg,
                borderRadius: 8,
                overflow: 'hidden',
                minHeight: 480,
                display: 'flex', flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '36px',
                position: 'relative',
                cursor: 'pointer',
              }}
            >
              {/* Decorative circle */}
              <div aria-hidden style={{
                position: 'absolute', top: '15%', right: '10%',
                width: 200, height: 200, borderRadius: '50%',
                border: `1px solid ${item.color}30`,
              }} />
              <div aria-hidden style={{
                position: 'absolute', top: '20%', right: '15%',
                width: 120, height: 120, borderRadius: '50%',
                background: `${item.color}15`,
              }} />

              <span style={{
                fontSize: 10, fontWeight: 600, letterSpacing: '0.18em',
                color: item.color, textTransform: 'uppercase', marginBottom: 12,
              }}>{item.tag}</span>
              <h3 style={{ fontSize: 22, fontWeight: 700, color: WHITE, marginBottom: 10, letterSpacing: '-0.01em' }}>
                {item.title}
              </h3>
              <p style={{ fontSize: 13, color: 'rgba(219,218,213,0.7)', lineHeight: 1.7, margin: 0 }}>
                {item.desc}
              </p>
            </div>
          ))}

          {/* Smaller cards */}
          {featured.slice(1).map((item, i) => (
            <div
              key={i + 1}
              className="port-reveal card-hover"
              style={{
                opacity: 0, transform: 'translateY(28px)',
                transition: 'opacity 0.7s ease, transform 0.7s ease, box-shadow 0.3s ease',
                background: item.bg,
                borderRadius: 8,
                overflow: 'hidden',
                minHeight: 220,
                display: 'flex', flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '28px',
                position: 'relative',
                cursor: 'pointer',
              }}
            >
              <span style={{
                fontSize: 10, fontWeight: 600, letterSpacing: '0.18em',
                color: item.color, textTransform: 'uppercase', marginBottom: 8,
              }}>{item.tag}</span>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: WHITE, marginBottom: 8, letterSpacing: '-0.01em' }}>
                {item.title}
              </h3>
              <p style={{ fontSize: 12, color: 'rgba(219,218,213,0.65)', lineHeight: 1.65, margin: 0 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
