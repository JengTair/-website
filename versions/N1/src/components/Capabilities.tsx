'use client';

interface Capability { icon: string; title: string; description: string; }
interface CapabilitiesProps { capabilities: Capability[]; }

const BLUE = '#7DAACB';
const SAND = '#E8DBB3';
const CREAM = '#FFFDEB';
const G900 = '#1A1A1A';
const G500 = '#737373';

const capExtended = [
  { num: '01', title: 'BSCI 驗廞認證', desc: '通過 BSCI 社會責任驗廞，確保勞工操作符合國際標準，讓每一個合作品牌都能信任我們的工廠。' },
  { num: '02', title: 'REACH 環保製造', desc: '符合歐盟 REACH 環保規範，原物料嚴格管控，守護地球也守護品牌聲譽。' },
  { num: '03', title: '國際 IP 授權', desc: '擁有三麗鷗、蠟筆小新等多項國際 IP 授權，為您的產品增添正版授權價值，打造消費者喜愛的聯名商品。' },
  { num: '04', title: '快速交期保證', desc: '高效生產排程，明確交期承諾。從樣品確認到批量出貨，全程即時追蹤。' },
  { num: '05', title: '客製化設計', desc: '資深設計師團隊，從尺寸、材質、工藝到印刷效果，提供完整客製方案。' },
  { num: '06', title: '全球出口經驗', desc: '產品遍及歐美亞太，熟悉各市場法規要求，讓您的訂單跨境無阻礙。' },
];

export default function Capabilities({ capabilities }: CapabilitiesProps) {
  void capabilities;
  return (
    <section
      id="capabilities"
      style={{
        background: CREAM,
        borderTop: `1px solid ${SAND}`,
        borderBottom: `1px solid ${SAND}`,
        padding: '80px 40px',
      }}
    >
      <div style={{ maxWidth: 1160, margin: '0 auto' }}>

        {/* Heading — centered */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: BLUE, marginBottom: 12 }}>
            Why Choose Us
          </div>
          <h2 style={{ fontSize: 38, fontWeight: 900, letterSpacing: '-1px', color: G900, lineHeight: 1.1, marginBottom: 14 }}>
            選擇<span style={{ color: BLUE }}>正台</span>的理由
          </h2>
          <p style={{ fontSize: 15, color: G500, lineHeight: 1.75, maxWidth: 480, margin: '0 auto' }}>
            30 年的製造堅持，換來的不只是訂單，而是與每一個品牌的長期信任關係。
          </p>
        </div>

        {/* 3×2 grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2 }}>
          {capExtended.map((cap, i) => (
            <div
              key={i}
              style={{
                padding: '32px 28px',
                background: i % 2 === 0 ? 'rgba(125,170,203,0.07)' : CREAM,
                borderLeft: `3px solid ${i % 3 === 0 ? BLUE : 'transparent'}`,
                transition: 'background .2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(125,170,203,0.14)')}
              onMouseLeave={e => (e.currentTarget.style.background = i % 2 === 0 ? 'rgba(125,170,203,0.07)' : CREAM)}
            >
              <span style={{ fontSize: 11, fontWeight: 700, color: SAND, display: 'block', marginBottom: 12, letterSpacing: '1px' }}>{cap.num}</span>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: G900, marginBottom: 10 }}>{cap.title}</h3>
              <p style={{ fontSize: 13, color: G500, lineHeight: 1.75, margin: 0 }}>{cap.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
