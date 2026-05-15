'use client';

const NAVY = '#132440';
const SECONDARY = '#16476A';
const TEAL = '#3B9797';
const BG_LIGHT = '#F7F8FA';
const BORDER = '#E2E5EA';
const G900 = '#1A1C20';
const SILVER = '#6B7A8D';
const WHITE = '#FFFFFF';

interface PortfolioItem {
  title: string;
  tag?: string;
  description: string;
  image?: string;
}
interface PortfolioProps { items: PortfolioItem[]; }

export default function Portfolio({ items }: PortfolioProps) {
  return (
    <section id="portfolio" style={{ backgroundColor: WHITE, backgroundImage: 'radial-gradient(circle, #C8D8EC 1px, transparent 1px)', backgroundSize: '28px 28px', borderBottom: `1px solid ${BORDER}` }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '88px 40px' }}>

        {/* Section header */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: NAVY, marginBottom: 12 }}>
            Portfolio
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 900, letterSpacing: '-1px', color: G900, lineHeight: 1.15, marginBottom: 16 }}>
            精選合作案例
          </h2>
          <p style={{ fontSize: 15, color: SILVER, maxWidth: 440, margin: '0 auto', lineHeight: 1.7 }}>
            IP 授權商品、貼紙製造與客製包裝的實際案例展示
          </p>
        </div>

        {/* 3-column equal-width cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {items.map((item, i) => (
            <div
              key={i}
              style={{
                border: `1px solid ${BORDER}`,
                borderRadius: 8,
                overflow: 'hidden',
                background: WHITE,
                transition: 'box-shadow .2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 8px 32px rgba(19,36,64,0.14)')}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
            >
              {/* Image placeholder */}
              <div style={{
                height: 200,
                background: item.image
                  ? `url(${item.image}) center/cover no-repeat`
                  : [
                      'linear-gradient(135deg,#132440,#16476A)',
                      'linear-gradient(135deg,#16476A,#3B9797)',
                      'linear-gradient(135deg,#0D1927,#132440)',
                    ][i % 3],
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {!item.image && (
                  <span style={{ fontSize: 40, opacity: 0.4 }}>
                    {['\u2605', '\u2665', '\u25A0'][i % 3]}
                  </span>
                )}
              </div>

              {/* Content */}
              <div style={{ padding: '24px 24px 28px' }}>
                {item.tag && (
                  <div style={{
                    display: 'inline-block',
                    fontSize: 10, fontWeight: 700,
                    letterSpacing: '1.5px', textTransform: 'uppercase',
                    color: TEAL,
                    background: 'rgba(59,151,151,0.08)',
                    border: '1px solid rgba(59,151,151,0.28)',
                    borderRadius: 20,
                    padding: '3px 10px',
                    marginBottom: 12,
                  }}>
                    {item.tag}
                  </div>
                )}
                <h3 style={{ fontSize: 18, fontWeight: 800, color: G900, marginBottom: 10, lineHeight: 1.3 }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: 14, color: SILVER, lineHeight: 1.7 }}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
