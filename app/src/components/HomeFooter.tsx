'use client';

const NAVY  = '#00192F';
const TEAL  = '#4C6665';
const TERRA = '#A26D5D';
const SAGE  = '#9AB5AE';
const STONE = '#DBDAD5';
const WHITE = '#FFFFFF';

interface FooterProps {
  companyName: string;
  companyDescription: string;
  email: string;
  location: string;
  navigation: { label: string; href: string }[];
  year: number;
}

const footerNav = [
  { label: '關於我們', href: '#about' },
  { label: '產品介紹', href: '#products' },
  { label: 'OEM/ODM', href: '#oem' },
  { label: '精選案例', href: '#portfolio' },
  { label: '詢問報價', href: '/quote' },
  { label: '聯絡我們', href: '/contact' },
];

const services = [
  'IP 授權商品製造',
  '貼紙設計製造',
  '客製化軟包裝',
  'OEM/ODM 服務',
  '品牌商品企劃',
];

export default function HomeFooter({ companyName, companyDescription, email, location, year }: FooterProps) {
  return (
    <footer style={{ background: NAVY }}>
      {/* Main footer content */}
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        padding: '72px 40px 48px',
        display: 'grid',
        gridTemplateColumns: '2fr 1fr 1fr 1.2fr',
        gap: 48,
      }}>

        {/* Brand column */}
        <div>
          <a href="/" style={{ textDecoration: 'none', display: 'inline-block', marginBottom: 20 }}>
            <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: '0.08em', color: WHITE, lineHeight: 1 }}>
              正台國際有限公司
            </div>
            <div style={{ fontSize: 10, fontWeight: 400, letterSpacing: '0.2em', color: SAGE, marginTop: 4, textTransform: 'uppercase' }}>
              JENG TAIR INTERNATIONAL LIMITED
            </div>
          </a>
          <p style={{
            fontSize: 13, color: 'rgba(154,181,174,0.7)', lineHeight: 1.75,
            maxWidth: 280, margin: 0, marginBottom: 28,
          }}>
            {companyDescription}
          </p>
          {/* Cert badges */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['SGS', 'BSCI', 'REACH'].map(cert => (
              <span key={cert} style={{
                fontSize: 10, fontWeight: 700, letterSpacing: '0.12em',
                color: SAGE, padding: '4px 8px',
                border: `1px solid rgba(154,181,174,0.25)`,
                borderRadius: 2,
              }}>{cert}</span>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 style={{
            fontSize: 11, fontWeight: 600, letterSpacing: '0.18em',
            color: STONE, textTransform: 'uppercase', marginBottom: 20,
          }}>Navigation</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {footerNav.map(item => (
              <li key={item.href}>
                <a href={item.href} style={{
                  fontSize: 13, color: 'rgba(154,181,174,0.7)', textDecoration: 'none',
                  transition: 'color .2s',
                }}
                  onMouseEnter={e => (e.currentTarget.style.color = WHITE)}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(154,181,174,0.7)')}
                >{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 style={{
            fontSize: 11, fontWeight: 600, letterSpacing: '0.18em',
            color: STONE, textTransform: 'uppercase', marginBottom: 20,
          }}>Services</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {services.map(s => (
              <li key={s}>
                <span style={{ fontSize: 13, color: 'rgba(154,181,174,0.6)' }}>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{
            fontSize: 11, fontWeight: 600, letterSpacing: '0.18em',
            color: STONE, textTransform: 'uppercase', marginBottom: 20,
          }}>Contact</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <li>
              <a href={`mailto:${email}`} style={{
                fontSize: 13, color: 'rgba(154,181,174,0.7)', textDecoration: 'none',
                display: 'flex', alignItems: 'center', gap: 8,
                transition: 'color .2s',
              }}
                onMouseEnter={e => (e.currentTarget.style.color = WHITE)}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(154,181,174,0.7)')}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7L12 13 2 7"/>
                </svg>
                {email}
              </a>
            </li>
            <li style={{ fontSize: 13, color: 'rgba(154,181,174,0.6)', display: 'flex', alignItems: 'flex-start', gap: 8 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" style={{ flexShrink: 0, marginTop: 2 }}>
                <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1118 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              {location}
            </li>
          </ul>

          <a href="/quote" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: TERRA, color: WHITE,
            padding: '11px 22px', borderRadius: 4,
            fontWeight: 600, fontSize: 12, letterSpacing: '0.06em',
            textDecoration: 'none', marginTop: 28,
            transition: 'background 0.2s',
          }}
            onMouseEnter={e => (e.currentTarget.style.background = '#8a5a4c')}
            onMouseLeave={e => (e.currentTarget.style.background = TERRA)}
          >
            詢問報價
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        borderTop: `1px solid rgba(76,102,101,0.25)`,
      }}>
        <div style={{
          maxWidth: 1200, margin: '0 auto', padding: '20px 40px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 12,
        }}>
          <p style={{ fontSize: 12, color: 'rgba(154,181,174,0.5)', margin: 0 }}>
            © {year} {companyName}. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 24 }}>
            {[
              { href: '/admin/login', label: '管理介面' },
            ].map(link => (
              <a key={link.href} href={link.href} style={{
                fontSize: 12, color: 'rgba(154,181,174,0.4)', textDecoration: 'none',
                transition: 'color .2s',
              }}
                onMouseEnter={e => (e.currentTarget.style.color = SAGE)}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(154,181,174,0.4)')}
              >{link.label}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
