'use client';

const BLUE = '#9EB384';
const SAND = '#CEDEBD';
const CREAM = '#FAF1E4';
const G900 = '#1A1A1A';
const G500 = '#737373';

interface FooterProps {
  companyName: string;
  companyDescription: string;
  email: string;
  location: string;
  navigation: { label: string; href: string }[];
  year: number;
}

export default function HomeFooter({ companyName, companyDescription, email, location, navigation, year }: FooterProps) {
  return (
    <footer style={{ background: CREAM, borderTop: `4px solid ${BLUE}` }}>
      <div style={{ maxWidth: 1140, margin: '0 auto', padding: '48px 32px 32px', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 48 }}>
        <div>
          <a href="/" style={{ textDecoration: 'none', fontSize: 18, fontWeight: 900, color: G900, letterSpacing: '-0.5px', display: 'inline-block', marginBottom: 12 }}>
            正台<em style={{ fontStyle: 'normal', color: BLUE }}>國際</em>
          </a>
          <p style={{ fontSize: 13, color: G500, lineHeight: 1.7, maxWidth: 280, margin: 0 }}>{companyDescription}</p>
        </div>

        <div>
          <h4 style={{ fontSize: 13, fontWeight: 700, color: G900, marginBottom: 16 }}>快速連結</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {navigation.map(item => (
              <li key={item.href}>
                <a href={item.href} style={{ fontSize: 13, color: G500, textDecoration: 'none', transition: 'color .2s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = G900)}
                  onMouseLeave={e => (e.currentTarget.style.color = G500)}
                >{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 style={{ fontSize: 13, fontWeight: 700, color: G900, marginBottom: 16 }}>聯絡方式</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <li><a href={`mailto:${email}`} style={{ fontSize: 13, color: G500, textDecoration: 'none' }}>{email}</a></li>
            <li style={{ fontSize: 13, color: G500 }}>{location}</li>
          </ul>
        </div>
      </div>

      <div style={{ borderTop: `1px solid ${SAND}`, padding: '24px 32px', maxWidth: 1140, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <p style={{ fontSize: 12, color: G500, margin: 0 }}>© {year} {companyName}. All rights reserved.</p>
        <div style={{ display: 'flex', gap: 20 }}>
          {[{ href: '/plan', label: 'PrintFlow AI 規劃書' }, { href: '/admin/login', label: '管理介面' }].map(link => (
            <a key={link.href} href={link.href} style={{ fontSize: 12, color: G500, textDecoration: 'none', transition: 'color .2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = BLUE)}
              onMouseLeave={e => (e.currentTarget.style.color = G500)}
            >{link.label}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
