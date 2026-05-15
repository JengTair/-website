import { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import homepageData from '@/data/homepage.json';

export const metadata: Metadata = {
  title: '聯絡我們 | 正台國際',
  description: '聯繫正台國際有限公司，洽詢貼紙客製化報價、授權產品合作等業務。電話：+886-2-2203-0555',
};

const contactInfo = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: '公司地址',
    lines: [
      '新北市新莊區瓊林南路 212 號',
      'No. 212, Qionglin S. Rd., Xinzhuang Dist.',
      'New Taipei City, Taiwan 242',
    ],
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: '聯絡電話',
    lines: ['+886-2-2203-0555', '+886-2-2203-2777'],
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: '電子信箱',
    lines: ['jing_li@smilekid.com'],
    link: 'mailto:jing_li@smilekid.com',
  },
];

const faqs = [
  {
    q: '最低訂購數量是多少？',
    a: '依產品類型不同，最低訂購量約 500～1,000 張起，歡迎來信詢問實際需求。',
  },
  {
    q: '交貨期需要多久？',
    a: '一般訂單約 15～25 個工作天，急單可依需求加急處理，請洽業務確認。',
  },
  {
    q: '可以提供客製化服務嗎？',
    a: '可以。我們提供尺寸、材質、印刷工藝的完整客製化服務，請提供設計稿與需求說明。',
  },
  {
    q: '支援哪些設計格式？',
    a: '接受 AI、EPS、PDF 向量格式，解析度需 300dpi 以上。',
  },
  {
    q: '有提供樣品嗎？',
    a: '可提供現有材質與印刷樣品，客製化打樣需收取樣品費，正式下單後可折抵。',
  },
  {
    q: '如何取得正式報價？',
    a: '請填寫線上詢價表單，或直接來電/來信，業務團隊將於 1 個工作天內回覆報價。',
  },
];

export default function ContactPage() {
  return (
    <>
      <Navigation items={homepageData.navigation} />

      <main className="min-h-screen bg-white">

        {/* Hero */}
        <section className="w-full bg-gray-900 text-white py-20 md:py-24">
          <div className="max-w-5xl mx-auto px-6 md:px-8 lg:px-10 text-center">
            <span className="inline-block text-xs font-bold text-amber-400 tracking-widest uppercase mb-4">聯絡我們</span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">與我們聯繫</h1>
            <div className="w-16 h-1 bg-amber-500 mx-auto mb-6" />
            <p className="text-lg text-gray-300 max-w-xl mx-auto">
              無論是報價詢問、授權合作或產品諮詢，我們的業務團隊將於 1 個工作天內回覆
            </p>
          </div>
        </section>

        {/* 聯絡資訊 + 地圖 */}
        <section className="w-full py-16 md:py-20 bg-white">
          <div className="max-w-5xl mx-auto px-6 md:px-8 lg:px-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

              {/* 聯絡資訊 */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-8">聯絡資訊</h2>
                <div className="space-y-6">
                  {contactInfo.map((info) => (
                    <div key={info.label} className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0 text-amber-600">
                        {info.icon}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">{info.label}</p>
                        {info.lines.map((line, i) =>
                          info.link && i === 0 ? (
                            <a key={line} href={info.link} className="block text-gray-900 font-medium hover:text-amber-600 transition-colors">
                              {line}
                            </a>
                          ) : (
                            <p key={line} className={`text-gray-${i === 0 ? '900 font-medium' : '500 text-sm'}`}>{line}</p>
                          )
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* 營業時間 */}
                <div className="mt-8 bg-gray-50 rounded-2xl p-5 border border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    營業時間
                  </h3>
                  <div className="space-y-1.5 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>週一 ～ 週五</span>
                      <span className="font-medium text-gray-900">09:00 – 18:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>週六 ～ 週日</span>
                      <span className="text-gray-400">休息</span>
                    </div>
                    <p className="text-xs text-gray-400 pt-1">時區：台灣標準時間（UTC+8）</p>
                  </div>
                </div>
              </div>

              {/* Google Maps */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-8">公司位置</h2>
                <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm h-72 md:h-96">
                  <iframe
                    title="正台國際公司位置"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3614.0!2d121.4480!3d25.0420!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s%E6%96%B0%E5%8C%97%E5%B8%82%E6%96%B0%E8%8E%8A%E5%8D%80%E7%93%8A%E6%9E%97%E5%8D%97%E8%B7%AF212%E8%99%9F!5e0!3m2!1szh-TW!2stw!4v1620000000000!5m2!1szh-TW!2stw"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <p className="text-sm text-gray-500 mt-3">
                  新北市新莊區瓊林南路 212 號
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 快速詢價 CTA */}
        <section className="w-full py-12 bg-amber-500">
          <div className="max-w-5xl mx-auto px-6 md:px-8 lg:px-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">準備開始詢價？</h2>
                <p className="text-amber-100">填寫線上表單，業務將於 1 個工作天內回覆</p>
              </div>
              <a
                href="/quote"
                className="flex-shrink-0 px-8 py-3 bg-gray-900 hover:bg-gray-800 text-white font-bold rounded-lg transition-colors"
              >
                立即詢價
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="w-full py-16 md:py-20 bg-gray-50">
          <div className="max-w-5xl mx-auto px-6 md:px-8 lg:px-10">
            <div className="text-center mb-12">
              <span className="inline-block text-xs font-bold text-amber-500 tracking-widest uppercase mb-2">常見問題</span>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">FAQ</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {faqs.map((faq) => (
                <div key={faq.q} className="bg-white rounded-xl p-5 border border-gray-100">
                  <h4 className="font-bold text-gray-900 mb-2 text-sm">{faq.q}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <footer className="w-full bg-gray-950 text-gray-400 py-8">
        <div className="max-w-5xl mx-auto px-6 md:px-8 lg:px-10 text-center text-sm">
          <p>© {new Date().getFullYear()} {homepageData.companyInfo.name}. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
