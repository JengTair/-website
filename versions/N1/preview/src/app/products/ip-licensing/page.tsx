import { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import homepageData from '@/data/homepage.json';

export const metadata: Metadata = {
  title: 'IP 授權商品 | 正台國際',
  description: '正台國際擁有蠟筆小新、三麗鷗等國際知名 IP 官方授權，提供合法、高質感的 IP 授權商品製造服務。',
};

const ACCENT = '#C87B61';
const ACCENT_L = '#FBF7F5';
const G900 = '#1A1A1A';
const G500 = '#737373';
const G100 = '#F5F5F5';
const SAND = '#E8DBB3';
const CREAM = '#FFFDEB';
const WHITE = '#FFFFFF';

const features = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="2" y="6" width="28" height="20" rx="3" stroke={ACCENT} strokeWidth="1.5"/>
        <path d="M10 16l4 4 8-8" stroke={ACCENT} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: '官方授權保障',
    desc: '持有蠟筆小新、三麗鷗等多個國際 IP 的正式授權文件，確保商品合法合規，杜絕侵權風險。',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 4l3 9h9l-7 5 3 9-8-6-8 6 3-9-7-5h9z" stroke={ACCENT} strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
    title: '品牌形象升級',
    desc: '利用知名 IP 形象提升商品吸引力，讓您的產品在通路貨架上更具辨識度與競爭力。',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M8 12h16M8 16h10M8 20h12" stroke={ACCENT} strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="4" y="6" width="24" height="22" rx="2" stroke={ACCENT} strokeWidth="1.5"/>
      </svg>
    ),
    title: '商品企劃全支援',
    desc: '從授權取得、商品開發、設計打樣到量產交付，提供一站式 IP 商品企劃服務。',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M6 6h20v4H6zM6 14h20v4H6zM6 22h14v4H6z" stroke={ACCENT} strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'OEM 客製製造',
    desc: '支援 OEM 代工模式，依照客戶需求量身打造 IP 授權商品，最低起訂量彈性洽談。',
  },
];

const licenses = [
  { name: '蠟筆小新', desc: '日本超人氣動漫 IP，全年齡層高度辨識', color: '#F5A623' },
  { name: '三麗鷗', desc: 'Hello Kitty、美樂蒂等全球授權品牌', color: '#FF6B9D' },
  { name: 'OEM 授權', desc: '協助客戶取得指定 IP 授權資格', color: ACCENT },
];

const specs = [
  { label: '起訂量', value: '依品項洽談，支援小批量試產' },
  { label: '交期', value: '打樣 7–14 天，量產依訂單規模' },
  { label: '認證', value: 'SGS、REACH、BSCI 等國際認證' },
  { label: '服務範圍', value: '台灣、亞太、歐美市場均可出貨' },
  { label: '付款方式', value: '電匯、信用狀，依訂單條件洽談' },
  { label: '包裝', value: '依 IP 品牌規範提供標準或客製包裝' },
];

export default function IPLicensingPage() {
  return (
    <>
      <Navigation items={homepageData.navigation} />

      {/* Hero */}
      <section style={{ background: ACCENT_L, borderBottom: `1px solid ${SAND}`, padding: '72px 40px 60px' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div style={{ width: 24, height: 1, background: ACCENT }} />
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.22em', color: ACCENT, textTransform: 'uppercase' }}>IP Licensed Products</span>
          </div>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 900, color: G900, letterSpacing: '-1px', lineHeight: 1.1, marginBottom: 20 }}>
            IP 授權商品
          </h1>
          <p style={{ fontSize: 16, color: G500, lineHeight: 1.8, maxWidth: 600, marginBottom: 32 }}>
            正台國際持有蠟筆小新、三麗鷗等多個國際知名 IP 的官方授權資格，協助品牌商及通路商製造合法、高質感的 IP 商品，46 年製造經驗守護每一件授權商品的品質。
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {['蠟筆小新', '三麗鷗', 'OEM授權製造', '商品企劃'].map(t => (
              <span key={t} style={{ fontSize: 12, color: ACCENT, padding: '5px 12px', background: WHITE, borderRadius: 4, border: `1px solid ${SAND}`, fontWeight: 500 }}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 授權品牌 */}
      <section style={{ background: CREAM, padding: '60px 40px' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto' }}>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: G900, marginBottom: 8 }}>授權品牌</h2>
          <p style={{ fontSize: 14, color: G500, marginBottom: 32 }}>持有以下國際 IP 的官方授權資格</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            {licenses.map(l => (
              <div key={l.name} style={{ background: ACCENT_L, borderRadius: 8, padding: '28px 24px', border: `1px solid ${SAND}` }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: l.color, marginBottom: 16 }} />
                <h3 style={{ fontSize: 18, fontWeight: 700, color: G900, marginBottom: 8 }}>{l.name}</h3>
                <p style={{ fontSize: 13, color: G500, lineHeight: 1.6, margin: 0 }}>{l.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 服務特色 */}
      <section style={{ background: SAND, padding: '60px 40px' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto' }}>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: G900, marginBottom: 8 }}>服務特色</h2>
          <p style={{ fontSize: 14, color: G500, marginBottom: 36 }}>從授權申請到商品量產的完整支援</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
            {features.map(f => (
              <div key={f.title} style={{ background: WHITE, borderRadius: 8, padding: '28px 24px', border: `1px solid rgba(0,0,0,0.06)` }}>
                <div style={{ marginBottom: 16 }}>{f.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: G900, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 13, color: G500, lineHeight: 1.7, margin: 0 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 規格與條件 */}
      <section style={{ background: CREAM, padding: '60px 40px' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto' }}>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: G900, marginBottom: 8 }}>規格與條件</h2>
          <p style={{ fontSize: 14, color: G500, marginBottom: 32 }}>詳細規格請聯絡業務洽談</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {specs.map(s => (
              <div key={s.label} style={{ padding: '20px 24px', borderRadius: 8, border: `1px solid ${SAND}`, background: ACCENT_L }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: ACCENT, textTransform: 'uppercase', marginBottom: 6 }}>{s.label}</div>
                <div style={{ fontSize: 14, color: G900, fontWeight: 500 }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: ACCENT, padding: '60px 40px', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <h2 style={{ fontSize: 28, fontWeight: 900, color: WHITE, marginBottom: 12 }}>開始您的 IP 授權商品計畫</h2>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.85)', lineHeight: 1.7, marginBottom: 32 }}>
            填寫詢價表單，業務團隊將在 24 小時內與您聯繫，提供專業授權諮詢。
          </p>
          <a href="/quote" style={{ display: 'inline-block', background: WHITE, color: ACCENT, padding: '14px 36px', borderRadius: 6, fontWeight: 700, fontSize: 15, textDecoration: 'none', letterSpacing: '0.04em' }}>
            立即詢價 →
          </a>
        </div>
      </section>

      {/* Footer Back */}
      <div style={{ background: SAND, padding: '24px 40px', borderTop: `1px solid ${SAND}` }}>
        <div style={{ maxWidth: 1160, margin: '0 auto' }}>
          <a href="/" style={{ fontSize: 13, color: G500, textDecoration: 'none' }}>← 返回首頁</a>
        </div>
      </div>
    </>
  );
}
