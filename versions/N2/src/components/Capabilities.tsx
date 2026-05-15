'use client';

interface Capability { icon: string; title: string; description: string; }
interface CapabilitiesProps { capabilities: Capability[]; }

const BLUE = '#9EB384';
const SAND = '#CEDEBD';
const CREAM = '#FAF1E4';
const G900 = '#1A1A1A';
const G500 = '#737373';

const capExtended = [
  { num: '01', title: 'BSCI 驗廠認證', tag: '認證', desc: '通過 BSCI 社會責任驗廠，確保勞工操作符合國際標準，讓每一個合作品牌都能信任我們的工廠。' },
  { num: '02', title: 'REACH 環保製造', tag: '環保', desc: '符合歐盟 REACH 環保規範，原物料嚴格管控，守護地球也守護品牌聲譽。' },
  { num: '03', title: '國際 IP 授權', tag: '授權', desc: '擁有三麗鷗、蠟筆小新等多項國際 IP 授權，為您的產品增添正版授權價值，打造消費者喜愛的聯名商品。' },
  { num: '04', title: '快速交期保證', tag: '效率', desc: '高效生產排程，明確交期承諾。從樣品確認到批量出貨，全程即時追蹤。' },
  { num: '05', title: '客製化設計', tag: '設計', desc: '資深設計師團隊，從尺寸、材質、工藝到印刷效果，提供完整客製方案。' },
  { num: '06', title: '全球出口經驗', tag: '全球', desc: '產品遍及歐美亞太，熟悉各市場法規要求，讓您的訂單跨境無阻礙。' },
];

export default function Capabilities({ capabilities }: CapabilitiesProps) {
  void capabilities;
  return (
    <section id="capabilities" style={{ background: CREAM, borderTop: `1px solid ${SAND}`, borderBottom: `1px solid ${SAND}` }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '80px 40px' }}>

        {/* Section header */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 32, marginBottom: 56 }}>
          <div style={{ flexShrink: 0 }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: BLUE, marginBottom: 8 }}>Why Choose Us</div>
            <h2 style={{ fontSize: 38, fontWeight: 900, letterSpacing: '-1px', color: G900, lineHeight: 1.1, margin: 0 }}>
              選擇<span style={{ color: BLUE }}>正台</span>的理由
            </h2>
          </div>
          <span style={{ flex: 1, height: 1, background: SAND, marginBottom: 6 }} />
          <p style={{ fontSize: 13, color: G500, maxWidth: 220, lineHeight: 1.7, flexShrink: 0, marginBottom: 0 }}>
            30 年的製造堅持，換來的不只是訂單，而是與每一個品牌的長期信任關係。
          </p>
        </div>

        {/* 3×2 Card Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            border: `1px solid ${SAND}`,
          }}
        >
          {capExtended.map((cap, i) => (
            <div
              key={i}
              style={{
                position: 'relative',
                overflow: 'hidden',
                padding: '36px 32px 32px',
                background: CREAM,
                borderRight: (i % 3 !== 2) ? `1px solid ${SAND}` : 'none',
                borderBottom: (i < 3) ? `1px solid ${SAND}` : 'none',
                transition: 'background .2s',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#ffffff';
                const accent = e.currentTarget.querySelector<HTMLElement>('.cap-accent');
                if (accent) accent.style.transform = 'scaleX(1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = CREAM;
                const accent = e.currentTarget.querySelector<HTMLElement>('.cap-accent');
                if (accent) accent.style.transform = 'scaleX(0)';
              }}
            >
              {/* Hover top accent bar */}
              <div
                className="cap-accent"
                style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0,
                  height: 3,
                  background: BLUE,
                  transform: 'scaleX(0)',
                  transformOrigin: 'left',
                  transition: 'transform .3s ease',
                }}
              />

              {/* Number watermark */}
              <div
                style={{
                  position: 'absolute',
                  top: 12, right: 20,
                  fontSize: 80,
                  fontWeight: 900,
                  color: 'rgba(206,222,189,0.45)',
                  lineHeight: 1,
                  letterSpacing: '-4px',
                  userSelect: 'none',
                  pointerEvents: 'none',
                }}
              >
                {cap.num}
              </div>

              {/* Tag */}
              <div
                style={{
                  display: 'inline-block',
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  color: BLUE,
                  background: 'rgba(125,170,203,0.1)',
                  border: '1px solid rgba(125,170,203,0.3)',
                  borderRadius: 3,
                  padding: '3px 8px',
                  marginBottom: 18,
                }}
              >
                {cap.tag}
              </div>

              {/* Title */}
              <h3 style={{ fontSize: 18, fontWeight: 800, color: G900, lineHeight: 1.3, margin: '0 0 12px' }}>
                {cap.title}
              </h3>

              {/* Description */}
              <p style={{ fontSize: 13.5, color: G500, lineHeight: 1.85, margin: 0 }}>
                {cap.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
