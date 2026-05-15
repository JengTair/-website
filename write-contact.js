const fs = require('fs');
const content = `'use client';
import { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import homepageData from '@/data/homepage.json';

const BLUE = '#7DAACB';
const SAND = '#E8DBB3';
const CREAM = '#FFFDEB';
const RED = '#CE2626';
const RED_D = '#A81E1E';
const G900 = '#1A1A1A';
const G500 = '#737373';
const WHITE = '#FFFFFF';

const faqs = [
  { q: '最低訂購數量是多少？', a: '依產品類型不同，最低訂購量約 500～1,000 張起，歡迎來信詢問實際需求。' },
  { q: '交貨期需要多久？', a: '一般訂單約 15～25 個工作天，急單可依需求加急處理，請洽業務確認。' },
  { q: '可以提供客製化服務嗎？', a: '可以。我們提供尺寸、材質、印刷工藝的完整客製化服務，請提供設計稿與需求說明。' },
  { q: '支援哪些設計格式？', a: '接受 AI、EPS、PDF 向量格式，解析度需 300dpi 以上。' },
  { q: '有提供樣品嗎？', a: '可提供現有材質與印刷樣品，客製化打樣需收取樣品費，正式下單後可折抵。' },
  { q: '如何取得正式報價？', a: '請填寫線上詢價表單或直接來電，業務團隊收到後將盡快回覆。' },
];

export const metadata = {
  title: '聯絡我們 | 正台國際',
  description: '聯繫正台國際有限公司，洽詢貼紙客製化報價、授權產品合作等業務。',
};

export default function ContactPage() {
  return (
    <>
      <Navigation items={homepageData.navigation} />
      <main style={{ minHeight: '100vh', background: CREAM }}>

        {/* Hero */}
        <section style={{ background: CREAM, borderBottom: \\\`1px solid \\\${SAND}\\\`, padding: '80px 40px 64px' }}>
          <div style={{ maxWidth: 1160, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{ width: 24, height: 1, background: BLUE }} />
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.22em', color: BLUE, textTransform: 'uppercase' }}>Contact Us</span>
            </div>
            <h1 style={{ fontSize: 'clamp(36px, 5vw, 54px)', fontWeight: 900, letterSpacing: '-2px', color: G900, lineHeight: 1.08, marginBottom: 20 }}>
              與我們<span style={{ color: BLUE }}>聯繫</span>
            </h1>
            <p style={{ fontSize: 16, color: G500, lineHeight: 1.8, maxWidth: 480, margin: 0 }}>
              無論是報價詢問、授權合作或產品諮詢，歡迎透過以下方式聯絡我們。
            </p>
          </div>
        </section>

        {/* 聯絡資訊 + 地圖 */}
        <section style={{ padding: '64px 40px', borderBottom: \\\`1px solid \\\${SAND}\\\` }}>
          <div style={{ maxWidth: 1160, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }}>
            <div>
              <h2 style={{ fontSize: 24, fontWeight: 900, color: G900, letterSpacing: '-0.5px', marginBottom: 32 }}>聯絡資訊</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 8, background: 'rgba(125,170,203,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke={BLUE} strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <div>
                    <p style={{ fontSize: 11, fontWeight: 700, color: G500, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>公司地址</p>
                    <p style={{ fontSize: 14, color: G900, fontWeight: 600, marginBottom: 2 }}>新北市新莊區瓊林南路 212 號</p>
                    <p style={{ fontSize: 13, color: G500 }}>No. 212, Qionglin S. Rd., Xinzhuang Dist., New Taipei City 242, Taiwan</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 8, background: 'rgba(125,170,203,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke={BLUE} strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <p style={{ fontSize: 11, fontWeight: 700, color: G500, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>聯絡電話</p>
                    <p style={{ fontSize: 14, color: G900, fontWeight: 600, marginBottom: 2 }}>+886-2-2203-0555</p>
                    <p style={{ fontSize: 13, color: G500 }}>+886-2-2203-2777</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 8, background: 'rgba(125,170,203,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke={BLUE} strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <div>
                    <p style={{ fontSize: 11, fontWeight: 700, color: G500, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>電子信箱</p>
                    <a href="mailto:jing_li@smilekid.com" style={{ fontSize: 14, color: BLUE, fontWeight: 600, textDecoration: 'none' }}>jing_li@smilekid.com</a>
                  </div>
                </div>
              </div>
              <div style={{ marginTop: 32, background: WHITE, border: \\\`1px solid \\\${SAND}\\\`, borderRadius: 10, padding: '20px 24px' }}>
                <h3 style={{ fontSize: 13, fontWeight: 700, color: G900, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke={BLUE} strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  營業時間
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                    <span style={{ color: G500 }}>週一 ～ 週五</span><span style={{ color: G900, fontWeight: 600 }}>09:00 – 18:00</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                    <span style={{ color: G500 }}>週六 ～ 週日</span><span style={{ color: G500 }}>休息</span>
                  </div>
                  <p style={{ fontSize: 11, color: G500, marginTop: 4 }}>時區：台灣標準時間（UTC+8）</p>
                </div>
              </div>
            </div>
            <div>
              <h2 style={{ fontSize: 24, fontWeight: 900, color: G900, letterSpacing: '-0.5px', marginBottom: 32 }}>公司位置</h2>
              <div style={{ borderRadius: 12, overflow: 'hidden', border: \\\`1px solid \\\${SAND}\\\`, height: 380 }}>
                <iframe title="正台國際公司位置" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3614.0!2d121.4480!3d25.0420!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s%E6%96%B0%E5%8C%97%E5%B8%82%E6%96%B0%E8%8E%8A%E5%8D%80%E7%93%8A%E6%9E%97%E5%8D%97%E8%B7%AF212%E8%99%9F!5e0!3m2!1szh-TW!2stw!4v1620000000000!5m2!1szh-TW!2stw" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
              <p style={{ fontSize: 12, color: G500, marginTop: 10 }}>新北市新莊區瓊林南路 212 號</p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section style={{ padding: '64px 40px', background: WHITE, borderBottom: \\\`1px solid \\\${SAND}\\\` }}>
          <div style={{ maxWidth: 1160, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <div style={{ width: 24, height: 1, background: BLUE }} />
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.22em', color: BLUE, textTransform: 'uppercase' }}>FAQ</span>
            </div>
            <h2 style={{ fontSize: 28, fontWeight: 900, color: G900, letterSpacing: '-0.5px', marginBottom: 40 }}>常見問題</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {faqs.map((faq) => (
                <div key={faq.q} style={{ background: CREAM, border: \\\`1px solid \\\${SAND}\\\`, borderRadius: 10, padding: '20px 24px' }}>
                  <h4 style={{ fontSize: 14, fontWeight: 700, color: G900, marginBottom: 8 }}>{faq.q}</h4>
                  <p style={{ fontSize: 13, color: G500, lineHeight: 1.7, margin: 0 }}>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <div style={{ background: BLUE, borderRadius: 20, padding: '56px 72px', textAlign: 'center', margin: '64px 40px' }}>
          <h2 style={{ fontSize: 32, fontWeight: 900, color: CREAM, letterSpacing: '-1px', marginBottom: 12 }}>
            準備開始了嗎？<br />
            <span style={{ color: SAND }}>填寫詢價表單，業務會盡快回覆</span>
          </h2>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', marginTop: 32 }}>
            <a href="/quote"
              style={{ background: RED, color: WHITE, padding: '14px 36px', borderRadius: 8, fontWeight: 700, fontSize: 15, textDecoration: 'none', boxShadow: '0 2px 12px rgba(206,38,38,0.4)' }}
              onMouseEnter={(e) => (e.currentTarget.style.background = RED_D)}
              onMouseLeave={(e) => (e.currentTarget.style.background = RED)}
            >立即詢問報價</a>
          </div>
        </div>

      </main>

      <footer style={{ background: CREAM, borderTop: \\\`4px solid \\\${BLUE}\\\` }}>
        <div style={{ maxWidth: 1160, margin: '0 auto', padding: '24px 40px', textAlign: 'center' }}>
          <p style={{ fontSize: 12, color: G500, margin: 0 }}>&copy; {new Date().getFullYear()} {homepageData.companyInfo.name}. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
`;
fs.writeFileSync(
  'C:/Users/User/Desktop/正台Website/versions/N1/preview/src/app/contact/page.tsx',
  content,
  'utf8'
);
console.log('Done, chars:', content.length);