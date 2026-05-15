import { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import homepageData from '@/data/homepage.json';

export const metadata: Metadata = {
  title: '客製化軟包裝 | 正台國際',
  description: '正台國際提供夾鏈袋、自立袋、吊卡袋等客製化軟包裝製造服務，支援全彩印刷與特殊工藝。',
};

const ACCENT = '#1A1A1A';
const ACCENT_L = '#F0F3F5';
const G900 = '#1A1A1A';
const G700 = '#404040';
const G500 = '#737373';
const G100 = '#F5F5F5';
const SAND = '#E8DBB3';
const CREAM = '#FFFDEB';
const WHITE = '#FFFFFF';

const features = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M8 10c0-1.1.9-2 2-2h12a2 2 0 012 2v14a2 2 0 01-2 2H10a2 2 0 01-2-2V10z" stroke={ACCENT} strokeWidth="1.5"/>
        <path d="M12 8V6a2 2 0 014 0v2" stroke={ACCENT} strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M12 15h8M12 19h5" stroke={ACCENT} strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: '多元包裝形式',
    desc: '夾鏈袋、自立袋、吊卡袋、平口袋、三邊封等多種結構，滿足不同商品的包裝需求。',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="4" width="10" height="10" rx="2" stroke={ACCENT} strokeWidth="1.5"/>
        <rect x="18" y="4" width="10" height="10" rx="2" stroke={ACCENT} strokeWidth="1.5"/>
        <rect x="4" y="18" width="10" height="10" rx="2" stroke={ACCENT} strokeWidth="1.5"/>
        <rect x="18" y="18" width="10" height="10" rx="2" stroke={ACCENT} strokeWidth="1.5"/>
      </svg>
    ),
    title: '全彩客製印刷',
    desc: '支援 CMYK 全彩印刷及專色印刷，色彩飽和精準，品牌圖案清晰呈現。',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 4C9.4 4 4 9.4 4 16s5.4 12 12 12 12-5.4 12-12S22.6 4 16 4z" stroke={ACCENT} strokeWidth="1.5"/>
        <path d="M16 10v6l4 2" stroke={ACCENT} strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: '快速打樣交期',
    desc: '業界領先的打樣速度，7–14 天完成打樣確認，縮短從設計到市場的週期。',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M6 16l4 4 8-8" stroke={ACCENT} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4 8h24M4 16h4M4 24h4" stroke={ACCENT} strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: '環保材質可選',
    desc: '提供可回收、生物降解及再生材質選項，協助品牌達成永續包裝目標。',
  },
];

const packageTypes = [
  { name: '自立袋', desc: '底部有折角結構，可自立站立，適合零食、調味料等食品或日用品', tags: ['食品包裝', '日用品', '展示效果佳'] },
  { name: '夾鏈袋', desc: '頂部配備夾鏈封口，方便反覆開關，防潮防塵效果優異', tags: ['可重複封口', '防潮', '文具玩具'] },
  { name: '吊卡袋', desc: '頂部設有圓孔或歐洲孔，方便掛架展示，適合零售通路陳列', tags: ['零售陳列', '通路展示', '有效吸引目光'] },
  { name: '平口袋', desc: '簡約三邊封設計，成本效益高，適合大批量基礎包裝需求', tags: ['批量生產', '成本效益', '多尺寸'] },
  { name: 'OPP 袋', desc: '透明度高，可清楚展示商品，適合文具、小物件的透明包裝', tags: ['高透明', '商品展示', '輕量'] },
  { name: '複合材質袋', desc: 'OPP/PE/AL 等多層複合材質，提升阻隔性與保鮮效果', tags: ['阻隔性強', '保鮮', '高端包裝'] },
];

const specs = [
  { label: '材質', value: 'OPP、PE、PET、AL 複合材質，環保材質可選' },
  { label: '厚度', value: '60μm – 200μm，依需求客製' },
  { label: '尺寸', value: '依商品尺寸全面客製，無固定限制' },
  { label: '印刷', value: '最多 8 色印刷，支援 CMYK 及專色' },
  { label: '起訂量', value: '依袋型與尺寸，洽談最小起訂量' },
  { label: '認證', value: 'SGS、食品級（依材質）、REACH' },
];

export default function PackagingPage() {
  return (
    <>
      <Navigation items={homepageData.navigation} />

      {/* Hero */}
      <section style={{ background: ACCENT_L, borderBottom: '1px solid rgba(0,0,0,0.08)', padding: '72px 40px 60px' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div style={{ width: 24, height: 1, background: G500 }} />
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.22em', color: G500, textTransform: 'uppercase' }}>Custom Soft Packaging</span>
          </div>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 900, color: G900, letterSpacing: '-1px', lineHeight: 1.1, marginBottom: 20 }}>
            客製化軟包裝
          </h1>
          <p style={{ fontSize: 16, color: G500, lineHeight: 1.8, maxWidth: 600, marginBottom: 32 }}>
            提供各類軟包裝設計製造服務，夾鏈袋、自立袋、吊卡袋等多種包裝形式，支援品牌客製化全彩印刷與特殊工藝，OPP · PE · 複合材質一應俱全。
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {['自立袋', '夾鏈袋', '吊卡包裝', '環保材質'].map(t => (
              <span key={t} style={{ fontSize: 12, color: G700, padding: '5px 12px', background: WHITE, borderRadius: 4, border: `1px solid ${SAND}`, fontWeight: 500 }}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 包裝類型 */}
      <section style={{ background: CREAM, padding: '60px 40px' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto' }}>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: G900, marginBottom: 8 }}>包裝類型</h2>
          <p style={{ fontSize: 14, color: G500, marginBottom: 32 }}>多樣包裝形式，因應不同商品與通路需求</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {packageTypes.map(p => (
              <div key={p.name} style={{ background: ACCENT_L, borderRadius: 8, padding: '24px 22px', border: '1px solid rgba(0,0,0,0.06)' }}>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: G900, marginBottom: 8 }}>{p.name}</h3>
                <p style={{ fontSize: 13, color: G500, lineHeight: 1.65, marginBottom: 14 }}>{p.desc}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {p.tags.map(t => (
                    <span key={t} style={{ fontSize: 11, color: G500, padding: '2px 8px', background: WHITE, borderRadius: 3, border: '1px solid rgba(0,0,0,0.1)' }}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 服務特色 */}
      <section style={{ background: SAND, padding: '60px 40px' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto' }}>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: G900, marginBottom: 8 }}>服務特色</h2>
          <p style={{ fontSize: 14, color: G500, marginBottom: 36 }}>兼顧美觀、實用與永續的軟包裝解決方案</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
            {features.map(f => (
              <div key={f.title} style={{ background: WHITE, borderRadius: 8, padding: '28px 24px', border: '1px solid rgba(0,0,0,0.06)' }}>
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
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: G500, textTransform: 'uppercase', marginBottom: 6 }}>{s.label}</div>
                <div style={{ fontSize: 14, color: G900, fontWeight: 500 }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: G900, padding: '60px 40px', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <h2 style={{ fontSize: 28, fontWeight: 900, color: WHITE, marginBottom: 12 }}>開始您的客製化包裝計畫</h2>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, marginBottom: 32 }}>
            提供尺寸、袋型、數量與印刷需求，業務團隊將在 24 小時內回覆專屬報價。
          </p>
          <a href="/quote" style={{ display: 'inline-block', background: WHITE, color: G900, padding: '14px 36px', borderRadius: 6, fontWeight: 700, fontSize: 15, textDecoration: 'none', letterSpacing: '0.04em' }}>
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
