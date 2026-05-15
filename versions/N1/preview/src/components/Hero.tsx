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
            台灣製造 · 46 年品質保證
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
                  borderRadius: 8,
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
                  borderRadius: 8,
                  textDecoration: 'none',
                  transition: 'background .2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = BLUE_D; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = BLUE; }}
                onClick={(e) => {
                  const id = cta.secondary!.href.replace(/^\/?(#)/, '');
                  const el = document.getElementById(id);
                  if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
                }}
              >
                {cta.secondary.text}
                <span style={{ fontSize: 16 }}>→</span>
              </a>
            )}
          </div>

        </div>
      </section>

      {/* Feature cards — 三大核心產品 style */}
      <div id="products" style={{ background: SAND, padding: '48px 40px' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto' }}>

          {/* Header */}
          <div style={{ marginBottom: 36 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <div style={{ width: 24, height: 1, background: BLUE }} />
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.22em', color: BLUE, textTransform: 'uppercase' }}>Our Products</span>
            </div>
            <h2 style={{ fontSize: 32, fontWeight: 900, letterSpacing: '-1px', color: G900, lineHeight: 1.1, marginBottom: 8 }}>三大核心產品</h2>
            <p style={{ fontSize: 14, color: G500, lineHeight: 1.6, margin: 0 }}>從 IP 授權到客製化製造，我們提供完整的一站式解決方案</p>
          </div>

          {/* Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {/* Card 1: IP授權 */}
            <div style={{ background: '#FBF7F5', borderRadius: 8, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.07)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ height: 4, background: '#C87B61' }} />
              <div style={{ padding: '28px 28px 24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                  <div style={{ width: 52, height: 52, borderRadius: 8, background: WHITE, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
                    <svg width="28" height="28" viewBox="0 0 32 32" fill="none"><rect x="2" y="6" width="28" height="20" rx="3" stroke="#C87B61" strokeWidth="1.5"/><path d="M10 16l4 4 8-8" stroke="#C87B61" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', color: '#C87B61', border: '1px solid #C87B61', borderRadius: 2, padding: '3px 8px', textTransform: 'uppercase', opacity: 0.8 }}>IP Licensed Products</span>
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: G900, marginBottom: 4 }}>IP 授權商品</h3>
                <p style={{ fontSize: 12, color: '#C87B61', fontWeight: 500, marginBottom: 14 }}>官方授權 · 蠟筆小新、三麗鷗等知名 IP</p>
                <p style={{ fontSize: 13, color: G500, lineHeight: 1.75, marginBottom: 20, flex: 1 }}>我們擁有多個國際知名 IP 的官方授權資格，能為品牌商及通路商提供合法、高質感的 IP 授權商品製造服務，讓您的商品在市場上更具競爭力。</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                  {['蠟筆小新', '三麗鷗', 'OEM授權製造', '商品企劃'].map(t => <span key={t} style={{ fontSize: 11, color: G500, padding: '3px 9px', background: WHITE, borderRadius: 2, border: `1px solid ${SAND}` }}>{t}</span>)}
                </div>
                <a href="/products/ip-licensing" style={{ fontSize: 13, fontWeight: 600, color: '#C87B61', textDecoration: 'none' }}>產品瀏覽 →</a>
              </div>
            </div>

            {/* Card 2: 貼紙製造 */}
            <div style={{ background: '#F3F7F7', borderRadius: 8, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.07)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ height: 4, background: BLUE }} />
              <div style={{ padding: '28px 28px 24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                  <div style={{ width: 52, height: 52, borderRadius: 8, background: WHITE, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
                    <svg width="28" height="28" viewBox="0 0 32 32" fill="none"><path d="M6 8h20v16a2 2 0 01-2 2H8a2 2 0 01-2-2V8z" stroke={BLUE} strokeWidth="1.5"/><path d="M6 8l4-4h12l4 4" stroke={BLUE} strokeWidth="1.5" strokeLinejoin="round"/><path d="M11 16h10M11 20h6" stroke={BLUE} strokeWidth="1.5" strokeLinecap="round"/></svg>
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', color: BLUE, border: `1px solid ${BLUE}`, borderRadius: 2, padding: '3px 8px', textTransform: 'uppercase', opacity: 0.8 }}>Sticker Manufacturing</span>
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: G900, marginBottom: 4 }}>貼紙製造</h3>
                <p style={{ fontSize: 12, color: BLUE, fontWeight: 500, marginBottom: 14 }}>防水 · 抗UV · 貼紙製造機 · 多種工藝</p>
                <p style={{ fontSize: 13, color: G500, lineHeight: 1.75, marginBottom: 20, flex: 1 }}>46年專業貼紙製造經驗，提供從材質選擇、結構設計、印刷工藝到後加工的完整解決方案。多元材質與工藝，滿足各式場景需求。</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                  {['防水貼紙', '貼紙製造機', '燙金壓凹', '特殊材質', '3D浮雕貼'].map(t => <span key={t} style={{ fontSize: 11, color: G500, padding: '3px 9px', background: WHITE, borderRadius: 2, border: `1px solid ${SAND}` }}>{t}</span>)}
                </div>
                <a href="/products/sticker" style={{ fontSize: 13, fontWeight: 600, color: BLUE, textDecoration: 'none' }}>產品瀏覽 →</a>
              </div>
            </div>

            {/* Card 3: 客製化軟包裝 */}
            <div style={{ background: '#F0F3F5', borderRadius: 8, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.07)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ height: 4, background: G900 }} />
              <div style={{ padding: '28px 28px 24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                  <div style={{ width: 52, height: 52, borderRadius: 8, background: WHITE, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
                    <svg width="28" height="28" viewBox="0 0 32 32" fill="none"><path d="M8 10c0-1.1.9-2 2-2h12a2 2 0 012 2v14a2 2 0 01-2 2H10a2 2 0 01-2-2V10z" stroke={G900} strokeWidth="1.5"/><path d="M12 8V6a2 2 0 014 0v2" stroke={G900} strokeWidth="1.5" strokeLinecap="round"/><path d="M12 15h8M12 19h5" stroke={G900} strokeWidth="1.5" strokeLinecap="round"/></svg>
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', color: G900, border: `1px solid ${G900}`, borderRadius: 2, padding: '3px 8px', textTransform: 'uppercase', opacity: 0.7 }}>Custom Soft Packaging</span>
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: G900, marginBottom: 4 }}>客製化軟包裝</h3>
                <p style={{ fontSize: 12, color: G500, fontWeight: 500, marginBottom: 14 }}>OPP · PE · 複合材質 · 全彩印刷</p>
                <p style={{ fontSize: 13, color: G500, lineHeight: 1.75, marginBottom: 20, flex: 1 }}>提供各類軟包裝設計製造服務，包括夾鏈袋、自立袋、吊卡袋等多種包裝形式，支援品牌客製化印刷與特殊工藝，兼顧美觀與實用性。</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                  {['自立袋', '夾鏈袋', '吊卡包裝', '環保材質'].map(t => <span key={t} style={{ fontSize: 11, color: G500, padding: '3px 9px', background: WHITE, borderRadius: 2, border: `1px solid ${SAND}` }}>{t}</span>)}
                </div>
                <a href="/products/packaging" style={{ fontSize: 13, fontWeight: 600, color: G900, textDecoration: 'none' }}>產品瀏覽 →</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Strip */}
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
              <strong style={{ display: 'block', fontSize: 22, fontWeight: 900, color: i < 3 ? RED : CREAM, letterSpacing: '-0.5px' }}>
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
