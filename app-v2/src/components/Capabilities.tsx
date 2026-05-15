'use client';

const NAVY = '#132440';
const NAVY_D = '#16476A';
const TEAL = '#3B9797';
const BG_LIGHT = '#F7F8FA';
const BORDER = '#E2E5EA';
const G900 = '#1A1C20';
const SILVER = '#6B7A8D';
const WHITE = '#FFFFFF';

interface Product {
  icon: string;
  tag: string;
  title: string;
  description: string;
  highlight: string;
}

interface CapabilitiesProps {
  products?: Product[];
  capabilities?: unknown[];
}

const ICON_SVG: Record<string, string> = {
  ip: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
  sticker: 'M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82zM7 7H5v2h2V7z',
  packaging: 'M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z',
};

function ProductIcon({ type }: { type: string }) {
  const d = ICON_SVG[type] ?? ICON_SVG['packaging'];
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={TEAL} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

export default function Capabilities({ products }: CapabilitiesProps) {
  const items: Product[] = products ?? [];

  return (
    <section id="products" style={{ backgroundColor: BG_LIGHT, backgroundImage: 'radial-gradient(circle, #C8D8EC 1px, transparent 1px)', backgroundSize: '28px 28px', borderTop: `1px solid ${BORDER}`, borderBottom: `1px solid ${BORDER}` }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '88px 40px' }}>

        {/* Section header */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: NAVY, marginBottom: 12 }}>
            Products &amp; Services
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 900, letterSpacing: '-1px', color: G900, lineHeight: 1.15, margin: '0 auto 16px', maxWidth: 560 }}>
            三大核心業務
          </h2>
          <p style={{ fontSize: 15, color: SILVER, maxWidth: 480, margin: '0 auto', lineHeight: 1.7 }}>
            從 IP 授權商品、專業貼紙製造到客製化軟包裝，提供一站式解決方案
          </p>
        </div>

        {/* 3-column product cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {items.map((item, i) => (
            <div
              key={i}
              style={{
                background: WHITE,
                border: `1px solid ${BORDER}`,
                borderRadius: 8,
                padding: '40px 32px 36px',
                transition: 'box-shadow .2s, border-color .2s',
                cursor: 'default',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(19,36,64,0.14)';
                e.currentTarget.style.borderColor = TEAL;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = BORDER;
              }}
            >
              {/* Icon */}
              <div style={{ marginBottom: 20 }}>
                <ProductIcon type={item.icon} />
              </div>

              {/* Tag */}
              <div style={{
                display: 'inline-block',
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                color: TEAL,
                background: 'rgba(59,151,151,0.08)',
                border: '1px solid rgba(59,151,151,0.28)',
                borderRadius: 20,
                padding: '3px 10px',
                marginBottom: 16,
              }}>
                {item.tag}
              </div>

              {/* Title */}
              <h3 style={{ fontSize: 20, fontWeight: 800, color: G900, marginBottom: 12, lineHeight: 1.3 }}>
                {item.title}
              </h3>

              {/* Description */}
              <p style={{ fontSize: 14, color: SILVER, lineHeight: 1.75, marginBottom: 20 }}>
                {item.description}
              </p>

              {/* Highlight */}
              <div style={{
                paddingTop: 16,
                borderTop: `1px solid ${BORDER}`,
                fontSize: 12,
                fontWeight: 600,
                color: NAVY,
                letterSpacing: '0.3px',
              }}>
                {item.highlight}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
