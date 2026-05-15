'use client';

const BLUE = '#9EB384';
const BLUE_D = '#7A9268';
const SAND = '#CEDEBD';
const CREAM = '#FAF1E4';
const RED = '#435334';
const RED_D = '#344228';
const G900 = '#1A1A1A';
const G500 = '#737373';
const WHITE = '#FFFFFF';

interface HeroProps {
  title: string;
  subtitle: string;
  description: string;
  backgroundImage?: string;
  cta?: {
    primary?: { text: string; href: string };
    secondary?: { text: string; href: string };
  };
}

const stats = [
  { value: '30+', label: '年製造經驗' },
  { value: '500+', label: '合作品牌' },
  { value: '1000+', label: '產品種類' },
];

export default function Hero({ description, cta }: HeroProps) {
  return (
    <>
      {/* Hero — magazine cover */}
      <section
        id="hero"
        style={{ background: CREAM, padding: '80px 40px 72px', borderBottom: `1px solid ${SAND}` }}
      >
        <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>

          {/* Rule + eyebrow + rule */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 44 }}>
            <span style={{ flex: 1, height: 1, background: SAND }} />
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: BLUE, whiteSpace: 'nowrap' }}>
              台灣製造 · 30 年品質保證
            </span>
            <span style={{ flex: 1, height: 1, background: SAND }} />
          </div>

          {/* Headline */}
          <h1 style={{ fontSize: 'clamp(48px, 7vw, 80px)', fontWeight: 900, lineHeight: 1.0, letterSpacing: '-3px', color: G900, marginBottom: 28 }}>
            創意 × 品質 × 生活
            <span style={{ display: 'block', color: RED }}>為品牌創造更多可能</span>
          </h1>

          {/* Dot divider */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 32 }}>
            <span style={{ width: 48, height: 1, background: SAND }} />
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: RED, flexShrink: 0 }} />
            <span style={{ width: 48, height: 1, background: SAND }} />
          </div>

          {/* Description */}
          <p style={{ fontSize: 16, color: G500, lineHeight: 1.9, maxWidth: 560, margin: '0 auto 44px' }}>
            {description}
          </p>

          {/* CTAs — square buttons, uppercase */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', alignItems: 'center' }}>
            {cta?.primary && (
              <a
                href={cta.primary.href}
                style={{
                  background: RED, color: CREAM,
                  padding: '13px 36px', fontWeight: 700, fontSize: 12,
                  letterSpacing: '1.5px', textTransform: 'uppercase',
                  textDecoration: 'none', transition: 'background .2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = RED_D)}
                onMouseLeave={e => (e.currentTarget.style.background = RED)}
              >
                {cta.primary.text}
              </a>
            )}
            {cta?.secondary && (
              <a
                href={cta.secondary.href}
                style={{
                  border: `1px solid ${G900}`, color: G900,
                  padding: '12px 28px', fontWeight: 700, fontSize: 12,
                  letterSpacing: '1.5px', textTransform: 'uppercase',
                  textDecoration: 'none', background: 'transparent', transition: 'all .2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = G900; e.currentTarget.style.color = CREAM; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = G900; }}
              >
                {cta.secondary.text} →
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Feature teasers — editorial 3-column on sand */}
      <div style={{ background: SAND, borderBottom: `1px solid rgba(158,179,132,0.25)` }}>
        <div style={{ maxWidth: 1160, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
          {[
            { cat: 'IP 授權', title: '國際 IP 授權夥伴', sub: '已合作多年', tags: ['三麗鷗', '蠟筆小新', '更多授權 IP'] },
            { cat: '貼紙製作', title: '專業貼紙製作', sub: '材質 · 尺寸 · 工藝 · 印刷', tags: ['防水材質', '抗UV', '雷射切割', '燙金壓凹'] },
            { cat: '軟包裝', title: '客製化軟包裝', sub: '設計 · 打樣 · 生產一站式', tags: ['夾鏈袋', '站立袋', '鋁箔袋', '環保材質'] },
          ].map((card, i) => (
            <div
              key={i}
              style={{
                padding: '32px',
                borderRight: i < 2 ? `1px solid rgba(158,179,132,0.3)` : 'none',
                transition: 'background .2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(250,241,228,0.65)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
            >
              <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase', color: RED, marginBottom: 10 }}>{card.cat}</div>
              <div style={{ width: 24, height: 2, background: RED, marginBottom: 14 }} />
              <h3 style={{ fontSize: 16, fontWeight: 800, color: G900, marginBottom: 8, lineHeight: 1.3 }}>{card.title}</h3>
              <p style={{ fontSize: 13, color: G500, marginBottom: 14, lineHeight: 1.6 }}>{card.sub}</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {card.tags.map(tag => (
                  <span key={tag} style={{ fontSize: 11, fontWeight: 600, color: BLUE }}>#{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Strip */}
      <div style={{ background: BLUE, padding: '18px 40px' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', textAlign: 'center' }}>
          {[
            { v: '30+', l: '年製造經驗' },
            { v: '500+', l: '合作品牌' },
            { v: '1000+', l: '產品種類' },
            { v: 'BSCI', l: '驗廠通過' },
            { v: 'REACH', l: '環保標準' },
          ].map((item, i) => (
            <div key={i} style={{ padding: '8px 0', borderRight: i < 4 ? '1px solid rgba(67,83,52,0.25)' : 'none' }}>
              <strong style={{ display: 'block', fontSize: 22, fontWeight: 900, color: i < 3 ? '#FAF1E4' : CREAM, letterSpacing: '-0.5px' }}>
                {item.v}
              </strong>
              <span style={{ fontSize: 12, color: 'rgba(67,83,52,0.7)' }}>{item.l}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
