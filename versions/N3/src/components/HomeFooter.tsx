'use client';

const NAVY = '#132440';
const BORDER = '#E2E5EA';
const G900 = '#1A1C20';
const SILVER = '#6B7A8D';
const WHITE = '#FFFFFF';
const BG_DARK = '#132440';

interface HomeFooterProps {
  companyName: string;
  companyDescription: string;
  email: string;
  location?: string;
  navigation: { label: string; href: string }[];
  year: number;
}

export default function HomeFooter({ companyName, companyDescription, email, location, navigation, year }: HomeFooterProps) {
  return (
    <footer style={{ background: BG_DARK, color: WHITE }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '64px 40px 32px' }}>

        {/* Top row */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 48, marginBottom: 56 }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{
                width: 36, height: 36, background: 'rgba(255,255,255,0.1)', borderRadius: 6,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ color: WHITE, fontWeight: 900, fontSize: 14 }}>ZT</span>
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 800, color: WHITE }}>{companyName}</div>
              </div>
            </div>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, maxWidth: 300 }}>
              {companyDescription}
            </p>
            {email && (
              <a href={`mailto:${email}`} style={{ display: 'inline-block', marginTop: 16, fontSize: 14, color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}
                onMouseEnter={e => (e.currentTarget.style.color = WHITE)}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
              >
                {email}
              </a>
            )}
          </div>

          {/* Navigation */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: 20 }}>
              導覽
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {navigation.map(item => (
                <a key={item.href} href={item.href}
                  style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', textDecoration: 'none', transition: 'color .2s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = WHITE)}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
                >{item.label}</a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: 20 }}>
              聯絡
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {location && <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)' }}>{location}</div>}
              <a href={`mailto:${email}`} style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', textDecoration: 'none' }}
                onMouseEnter={e => (e.currentTarget.style.color = WHITE)}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
              >{email}</a>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)', margin: 0 }}>
            &copy; {year} {companyName}. 保留所有權利。
          </p>
          <div style={{ display: 'flex', gap: 24 }}>
            {['隱私權政策', '使用條款'].map(t => (
              <a key={t} href="#" style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', textDecoration: 'none' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}
              >{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
