'use client';

const BLUE = '#7DAACB';
const BLUE_D = '#5B8EAF';
const SAND = '#E8DBB3';
const CREAM = '#FFFDEB';
const RED = '#CE2626';
const RED_D = '#A81E1E';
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
      {/* Hero */}
      <section
        style={{
          minHeight: '70vh',
          display: 'flex',
          alignItems: 'center',
          borderBottom: `1px solid ${SAND}`,
          background: `radial-gradient(ellipse 80% 60% at 100% 100%, rgba(232,219,179,0.45) 0%, transparent 70%), ${CREAM}`,
        }}
        id="hero"
      >
        {/* Content */}
        <div
          style={{
            maxWidth: 1160,
            margin: '0 auto',
            padding: '80px 40px',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
          }}
        >
          {/* Subtle grid texture from v2 */}
          <div
            aria-hidden
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'linear-gradient(rgba(0,0,0,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,0.03) 1px,transparent 1px)',
              backgroundSize: '48px 48px',
              maskImage: 'radial-gradient(ellipse 70% 70% at 20% 40%,black 30%,transparent 100%)',
              pointerEvents: 'none',
            }}
          />

          {/* Eyebrow tag */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: BLUE,
              marginBottom: 32,
              position: 'relative',
            }}
          >
            <span style={{ display: 'inline-block', width: 24, height: 1, background: BLUE }} />
            台灣製造 · 30 年品質保證
          </div>

          {/* Headline */}
          <h1
            style={{
              fontSize: 'clamp(44px, 6vw, 62px)',
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: '-2px',
              color: '#1A1A1A',
              marginBottom: 28,
              position: 'relative',
            }}
          >
            創意 x 品質 x 生活<br />
            <span style={{ color: BLUE }}>為品牌創造更多可能</span>
          </h1>

          {/* Description */}
          <p
            style={{
              fontSize: 17,
              color: '#737373',
              lineHeight: 1.8,
              marginBottom: 44,
              maxWidth: 420,
              position: 'relative',
            }}
          >
            {description}
          </p>

          {/* CTAs */}
          <div
            style={{
              display: 'flex',
              gap: 14,
              alignItems: 'center',
              marginBottom: 60,
              position: 'relative',
            }}
          >
            {cta?.primary && (
              <a
                href={cta.primary.href}
                style={{
                  background: RED,
                  color: '#fff',
                  padding: '13px 32px',
                  borderRadius: 4,
                  fontWeight: 700,
                  fontSize: 14,
                  letterSpacing: '0.3px',
                  textDecoration: 'none',
                  boxShadow: '0 2px 12px rgba(206,38,38,0.3)',
                  transition: 'background .2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = RED_D)}
                onMouseLeave={(e) => (e.currentTarget.style.background = RED)}
              >
                {cta.primary.text}
              </a>
            )}
            {cta?.secondary && (
              <a
                href={cta.secondary.href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  background: BLUE,
                  color: CREAM,
                  fontWeight: 700,
                  fontSize: 14,
                  padding: '13px 28px',
                  borderRadius: 4,
                  textDecoration: 'none',
                  transition: 'background .2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = BLUE_D; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = BLUE; }}
              >
                {cta.secondary.text}
                <span style={{ fontSize: 16 }}>→</span>
              </a>
            )}
          </div>

        </div>
      </section>

      {/* Feature cards — horizontal strip below hero */}
      <div style={{ background: SAND, padding: '32px 40px' }}>
        <div
          style={{
            maxWidth: 1160,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 20,
          }}
        >
          {/* Card 1: IP授權 */}
          <div
            style={{ background: CREAM, borderRadius: 12, padding: '24px 26px', border: `1px solid ${SAND}`, transition: 'box-shadow .2s' }}
            onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 6px 24px rgba(125,170,203,0.25)')}
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
              <div style={{ width: 40, height: 40, borderRadius: 8, background: 'rgba(125,170,203,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>🎠</div>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: G900, margin: 0 }}>國際 IP 授權夥伴</h3>
                <span style={{ fontSize: 12, color: G500 }}>已合作多年</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {['三麗鷗', '蠟筆小新', '更多授權 IP'].map((tag) => (
                <span key={tag} style={{ background: 'rgba(125,170,203,0.12)', border: '1px solid rgba(125,170,203,0.4)', borderRadius: 3, fontSize: 11, fontWeight: 600, color: BLUE, padding: '3px 9px' }}>{tag}</span>
              ))}
            </div>
          </div>

          {/* Card 2: 貼紙製作 */}
          <div
            style={{ background: CREAM, borderRadius: 12, padding: '24px 26px', border: `1px solid ${SAND}`, transition: 'box-shadow .2s' }}
            onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 6px 24px rgba(125,170,203,0.25)')}
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
              <div style={{ width: 40, height: 40, borderRadius: 8, background: 'rgba(125,170,203,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>⚙️</div>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: G900, margin: 0 }}>貼紙製作</h3>
                <span style={{ fontSize: 12, color: G500 }}>材質 · 尺寸 · 工藝 · 印刷</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {['防水材質', '抗UV', '雷射切割', '燙金壓凹'].map((tag) => (
                <span key={tag} style={{ background: 'rgba(125,170,203,0.12)', border: '1px solid rgba(125,170,203,0.4)', borderRadius: 3, fontSize: 11, fontWeight: 600, color: BLUE, padding: '3px 9px' }}>{tag}</span>
              ))}
            </div>
          </div>

          {/* Card 3: 客製化軟包裝 */}
          <div
            style={{ background: CREAM, borderRadius: 12, padding: '24px 26px', border: `1px solid ${SAND}`, transition: 'box-shadow .2s' }}
            onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 6px 24px rgba(125,170,203,0.25)')}
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
              <div style={{ width: 40, height: 40, borderRadius: 8, background: 'rgba(125,170,203,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>📦</div>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: G900, margin: 0 }}>客製化軟包裝</h3>
                <span style={{ fontSize: 12, color: G500 }}>設計 · 打樣 · 生產一站式</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {['夾鏈袋', '站立袋', '鋁箔袋', '環保材質'].map((tag) => (
                <span key={tag} style={{ background: 'rgba(125,170,203,0.12)', border: '1px solid rgba(125,170,203,0.4)', borderRadius: 3, fontSize: 11, fontWeight: 600, color: BLUE, padding: '3px 9px' }}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Strip — v1 dark green style */}
      <div style={{ background: BLUE, padding: '18px 40px' }}>
        <div
          style={{
            maxWidth: 1160,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            textAlign: 'center',
          }}
        >
          {[
            { v: '30+', l: '年製造經驗' },
            { v: '500+', l: '合作品牌' },
            { v: '1000+', l: '產品種類' },
            { v: 'BSCI', l: '驗廞通過' },
            { v: 'REACH', l: '環保標準' },
          ].map((item, i) => (
            <div key={i} style={{ padding: '8px 0', borderRight: i < 4 ? '1px solid rgba(255,253,235,0.2)' : 'none' }}>
              <strong style={{ display: 'block', fontSize: 22, fontWeight: 900, color: i < 3 ? '#FF6B6B' : CREAM, letterSpacing: '-0.5px' }}>
                {item.v}
              </strong>
              <span style={{ fontSize: 12, color: 'rgba(255,253,235,0.65)' }}>{item.l}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
