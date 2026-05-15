'use client';

const NAVY = '#132440';
const NAVY_D = '#16476A';
const PINK = '#FDB5CE';
const BG_LIGHT = '#F7F8FA';
const BORDER = '#E2E5EA';
const G900 = '#1A1C20';
const SILVER = '#6B7A8D';
const WHITE = '#FFFFFF';

export default function HomeCTA() {
  return (
    <section style={{ backgroundColor: BG_LIGHT, backgroundImage: 'radial-gradient(circle, #C8D8EC 1px, transparent 1px)', backgroundSize: '28px 28px', borderTop: `1px solid ${BORDER}`, padding: '80px 40px' }}>
      <div style={{
        maxWidth: 720,
        margin: '0 auto',
        textAlign: 'center',
        background: WHITE,
        border: `1px solid ${BORDER}`,
        borderRadius: 12,
        padding: '56px 48px',
        boxShadow: '0 4px 24px rgba(19,36,64,0.08)',
      }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: PINK, marginBottom: 16 }}>
          開始合作
        </div>
        <h2 style={{ fontSize: 'clamp(24px, 3.5vw, 36px)', fontWeight: 900, letterSpacing: '-0.5px', color: G900, lineHeight: 1.2, marginBottom: 16 }}>
          歡迎為您的品牌打造獨家包裝方案
        </h2>
        <p style={{ fontSize: 15, color: SILVER, maxWidth: 440, margin: '0 auto 36px', lineHeight: 1.7 }}>
          從該諮、打樣到量產，正台國際提供一站式服務，助您的產品快速上市。
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="/quote" style={{
            background: NAVY, color: WHITE,
            padding: '13px 40px', borderRadius: 4,
            fontWeight: 700, fontSize: 15,
            textDecoration: 'none', transition: 'background .2s',
            display: 'inline-block',
          }}
            onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.background = NAVY_D)}
            onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.background = NAVY)}
          >
            立即詢價
          </a>
          <a href="#contact" style={{
            border: `2px solid ${BORDER}`, color: G900,
            padding: '11px 32px', borderRadius: 4,
            fontWeight: 700, fontSize: 15,
            textDecoration: 'none', background: 'transparent',
            transition: 'all .2s', display: 'inline-block',
          }}
            onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.borderColor = NAVY; e.currentTarget.style.color = NAVY; }}
            onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.borderColor = BORDER; e.currentTarget.style.color = G900; }}
          >
            聯絡我們
          </a>
        </div>
      </div>
    </section>
  );
}
