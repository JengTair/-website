'use client';

const BLUE = '#9EB384';
const SAND = '#CEDEBD';
const CREAM = '#FAF1E4';
const RED = '#435334';
const RED_D = '#344228';
const G900 = '#1A1A1A';
const G500 = '#737373';

export default function HomeCTA() {
  return (
    <div style={{ background: CREAM, padding: '80px 40px', borderTop: `1px solid ${SAND}` }}>
      <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>

        {/* Editorial category label */}
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: RED, marginBottom: 20 }}>
          開始合作
        </div>

        {/* Big quotation mark */}
        <div style={{ fontSize: 100, lineHeight: 0.6, color: SAND, fontFamily: 'Georgia, serif', marginBottom: 24, userSelect: 'none' as const, pointerEvents: 'none' as const }}>
          "
        </div>

        {/* Headline */}
        <h2 style={{ fontSize: 42, fontWeight: 900, color: G900, letterSpacing: '-1.5px', lineHeight: 1.1, marginBottom: 24 }}>
          準備開始了嗎？<br />
          <span style={{ color: BLUE }}>讓正台成為您的製造夥伴</span>
        </h2>

        {/* Dot divider */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, margin: '28px 0' }}>
          <span style={{ width: 48, height: 1, background: SAND }} />
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: RED, flexShrink: 0 }} />
          <span style={{ width: 48, height: 1, background: SAND }} />
        </div>

        <p style={{ fontSize: 16, color: G500, marginBottom: 40, lineHeight: 1.9 }}>
          從初次諮詢到批量生產，我們全程陪伴每一個品牌成長
        </p>

        {/* Square CTA buttons */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <a
            href="/quote"
            style={{ background: RED, color: CREAM, padding: '14px 40px', fontWeight: 700, fontSize: 12, textDecoration: 'none', letterSpacing: '1.5px', textTransform: 'uppercase', transition: 'background .2s' }}
            onMouseEnter={e => (e.currentTarget.style.background = RED_D)}
            onMouseLeave={e => (e.currentTarget.style.background = RED)}
          >立即詢問報價</a>
          <a
            href="/contact"
            style={{ border: `1px solid ${G900}`, color: G900, padding: '13px 32px', fontWeight: 700, fontSize: 12, background: 'transparent', textDecoration: 'none', letterSpacing: '1.5px', textTransform: 'uppercase', transition: 'all .2s' }}
            onMouseEnter={e => { e.currentTarget.style.background = G900; e.currentTarget.style.color = CREAM; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = G900; }}
          >聯絡我們</a>
        </div>

      </div>
    </div>
  );
}
