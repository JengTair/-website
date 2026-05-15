'use client';

const NAVY = '#132440';
const SECONDARY = '#16476A';
const PINK = '#FDB5CE';
const BG_LIGHT = '#F7F8FA';
const BORDER = '#E2E5EA';
const G900 = '#1A1C20';
const SILVER = '#6B7A8D';
const WHITE = '#FFFFFF';

interface WhyUsItem {
  icon: string;
  title: string;
  description: string;
}
interface WhyUsProps { items: WhyUsItem[]; }

const ICON_PATHS: Record<string, string> = {
  expertise: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z',
  quality: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  delivery: 'M13 10V3L4 14h7v7l9-11h-7z',
};

function Icon({ name }: { name: string }) {
  const d = ICON_PATHS[name] ?? ICON_PATHS.expertise;
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

export default function WhyUs({ items }: WhyUsProps) {
  return (
    <section id="why-us" style={{ background: SECONDARY, padding: '88px 40px' }}>
      <div style={{ maxWidth: 1160, margin: '0 auto' }}>

        {/* Section header */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: 12 }}>
            Why Choose Us
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 900, letterSpacing: '-1px', color: WHITE, lineHeight: 1.15, marginBottom: 16 }}>
            為什麼選擇正台
          </h2>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.6)', maxWidth: 440, margin: '0 auto', lineHeight: 1.7 }}>
            30 年的製造堵持，讓每一個合作品牌都能信任我們的專業與品質
          </p>
        </div>

        {/* 3-column cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {items.map((item, i) => (
            <div
              key={i}
              style={{
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 8,
                padding: '36px 32px',
                transition: 'background .2s, border-color .2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.12)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.07)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
              }}
            >
              {/* Icon circle */}
              <div style={{
                width: 56, height: 56,
                borderRadius: '50%',
                background: 'rgba(253,181,206,0.18)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 24,
              }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d={ICON_PATHS[item.icon] ?? ICON_PATHS.expertise} />
                </svg>
              </div>

              <h3 style={{ fontSize: 20, fontWeight: 800, color: WHITE, marginBottom: 12, lineHeight: 1.3 }}>
                {item.title}
              </h3>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', lineHeight: 1.75 }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
