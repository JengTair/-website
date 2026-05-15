'use client';

const NAVY = '#132440';
const NAVY_D = '#16476A';
const TEAL = '#3B9797';
const PINK = '#FDB5CE';
const SILVER = '#6B7A8D';
const BG = '#FFFFFF';
const BG_LIGHT = '#F7F8FA';
const BORDER = '#E2E5EA';
const G900 = '#1A1C20';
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
  { value: 'BSCI', label: '驗廠通過' },
  { value: 'REACH', label: '環保標準' },
];

export default function Hero({ subtitle, description, cta }: HeroProps) {
  return (
    <>
      {/* Hero — left/right diagonal split */}
      <section
        id="hero"
        style={{
          position: 'relative',
          overflow: 'hidden',
          minHeight: 560,
          display: 'flex',
          alignItems: 'stretch',
        }}
      >
        {/* Dark left panel with diagonal clip */}
        <div style={{
          position: 'absolute',
          inset: 0,
          width: '60%',
          background: NAVY,
          clipPath: 'polygon(0 0, 100% 0, calc(100% - 100px) 100%, 0 100%)',
          zIndex: 0,
        }} />

        {/* Left content */}
        <div style={{
          position: 'relative',
          zIndex: 1,
          width: '52%',
          padding: '96px 48px 80px 5vw',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}>
          {/* Eyebrow badge */}
          <div style={{ marginBottom: 36 }}>
            <span style={{
              display: 'inline-block',
              background: 'rgba(253,181,206,0.15)',
              border: `1px solid ${PINK}`,
              borderRadius: 20,
              padding: '6px 18px',
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: '1.5px',
              textTransform: 'uppercase' as const,
              color: PINK,
            }}>
              蠟筆小新 · 三麗鷗 · 官方授權
            </span>
          </div>

          {/* Headline */}
          <h1 style={{
            fontSize: 'clamp(32px, 4.5vw, 58px)',
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: '-1.5px',
            color: WHITE,
            marginBottom: 12,
          }}>
            頂尖 IP 授權
          </h1>
          <h1 style={{
            fontSize: 'clamp(32px, 4.5vw, 58px)',
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: '-1.5px',
            color: TEAL,
            marginBottom: 32,
          }}>
            與客製化包裝專家
          </h1>

          {/* Subtitle */}
          <p style={{
            fontSize: 16,
            fontWeight: 600,
            color: 'rgba(255,255,255,0.75)',
            marginBottom: 12,
            letterSpacing: '0.2px',
          }}>
            {subtitle}
          </p>

          {/* Description */}
          <p style={{
            fontSize: 15,
            color: 'rgba(255,255,255,0.55)',
            lineHeight: 1.8,
            maxWidth: 420,
            marginBottom: 44,
          }}>
            {description}
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' as const }}>
            {cta?.primary && (
              <a
                href={cta.primary.href}
                style={{
                  background: TEAL,
                  color: WHITE,
                  padding: '14px 40px',
                  fontWeight: 700,
                  fontSize: 14,
                  letterSpacing: '0.5px',
                  borderRadius: 4,
                  textDecoration: 'none',
                  transition: 'background .2s',
                  display: 'inline-block',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = '#2E7A7A')}
                onMouseLeave={e => (e.currentTarget.style.background = TEAL)}
              >
                {cta.primary.text}
              </a>
            )}
            {cta?.secondary && (
              <a
                href={cta.secondary.href}
                style={{
                  border: '2px solid rgba(255,255,255,0.3)',
                  color: WHITE,
                  padding: '12px 36px',
                  fontWeight: 700,
                  fontSize: 14,
                  letterSpacing: '0.5px',
                  borderRadius: 4,
                  textDecoration: 'none',
                  background: 'transparent',
                  transition: 'all .2s',
                  display: 'inline-block',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.6)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
                }}
              >
                {cta.secondary.text} →
              </a>
            )}
          </div>
        </div>

        {/* Right panel — white with stats grid */}
        <div style={{
          position: 'relative',
          zIndex: 1,
          flex: 1,
          backgroundColor: WHITE,
          backgroundImage: 'radial-gradient(circle, #C8D8EC 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          display: 'flex',
          flexDirection: 'column' as const,
          justifyContent: 'center',
          alignItems: 'center',
          padding: '80px 5vw 80px 80px',
          gap: 16,
        }}>
          {/* Stats grid on right */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 16,
            width: '100%',
            maxWidth: 320,
          }}>
            {stats.map((item, i) => (
              <div key={i} style={{
                background: WHITE,
                border: `1px solid ${BORDER}`,
                borderRadius: 8,
                padding: '20px 16px',
                boxShadow: '0 2px 12px rgba(19,36,64,0.07)',
                gridColumn: i === 4 ? '1 / -1' : undefined,
                textAlign: 'center' as const,
              }}>
                <div style={{ fontSize: 28, fontWeight: 900, color: NAVY, letterSpacing: '-1px', lineHeight: 1 }}>
                  {item.value}
                </div>
                <div style={{ fontSize: 12, color: SILVER, marginTop: 6, letterSpacing: '0.3px' }}>
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats ticker — infinite scrolling marquee */}
      <div style={{ background: NAVY, overflow: 'hidden', position: 'relative', padding: '0' }}>
        {/* CSS keyframes injected once */}
        <style>{`
          @keyframes ticker-scroll {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .ticker-track {
            display: flex;
            width: max-content;
            animation: ticker-scroll 28s linear infinite;
          }
          .ticker-track:hover {
            animation-play-state: paused;
          }
        `}</style>

        <div className="ticker-track">
          {/* Render twice for seamless loop */}
          {[...stats, ...stats].map((item, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '18px 40px',
                borderRight: '1px solid rgba(255,255,255,0.1)',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              <strong style={{ fontSize: 20, fontWeight: 900, color: WHITE, letterSpacing: '-0.5px' }}>
                {item.value}
              </strong>
              <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.2px' }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

