import { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Capabilities from '@/components/Capabilities';
import Portfolio from '@/components/Portfolio';
import WhyUs from '@/components/WhyUs';
import ContactSection from '@/components/ContactSection';
import HomeCTA from '@/components/HomeCTA';
import HomeFooter from '@/components/HomeFooter';
import homepageData from '@/data/homepage.json';

export const metadata: Metadata = {
  title: '正台國際有限公司 | 頂尖 IP 授權與客製化包裝專家',
  description:
    '正台國際有限公司：蠟筆小新、三麗鷗官方授權製造商，提供專業貼紙製造與客製化軟包裝一站式服務，30年製造經驗，SGS認證。',
  keywords: [
    'IP授權商品',
    '蠟筆小新授權',
    '三麗鷗授權',
    '客製化貼紙',
    '客製化軟包裝',
    '貼紙製造',
    '台灣製造',
    'SGS認證',
  ],
  openGraph: {
    title: '正台國際有限公司 | 頂尖 IP 授權與客製化包裝專家',
    description:
      '蠟筆小新、三麗鷗官方授權製造商，專業貼紙製造與客製化軟包裝一站式服務',
    url: 'http://www.smilekid.com',
    siteName: '正台國際有限公司',
    locale: 'zh_TW',
    type: 'website',
  },
};

export default function Home() {
  const data = homepageData as typeof homepageData & {
    products?: { icon: string; tag: string; title: string; description: string; highlight: string }[];
    whyUs?: { icon: string; title: string; description: string }[];
    contact?: { title: string; subtitle: string; address?: string; phone?: string; email: string; website?: string };
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: data.companyInfo.name,
    alternateName: data.companyInfo.name_en,
    url: data.companyInfo.website,
    email: data.companyInfo.email,
    description: data.companyInfo.description,
    foundingDate: data.companyInfo.founded,
    location: {
      '@type': 'Place',
      name: data.companyInfo.location,
    },
    knowsAbout: ['IP授權商品', '貼紙設計', '貼紙製造', '客製化軟包裝', '蠟筆小新授權', '三麗鷗授權'],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navigation items={data.navigation} />

      <main className="min-h-screen">
        <Hero
          title={data.hero.title}
          subtitle={data.hero.subtitle}
          description={data.hero.description}
          backgroundImage={data.hero.backgroundImage}
          cta={data.hero.cta}
        />

        <Capabilities products={data.products} />

        <Portfolio items={data.portfolio} />

        {data.whyUs && <WhyUs items={data.whyUs} />}

        {data.contact && <ContactSection contact={data.contact} />}

        <HomeCTA />
      </main>

      <HomeFooter
        companyName={data.companyInfo.name}
        companyDescription={data.companyInfo.description}
        email={data.companyInfo.email}
        location={data.companyInfo.location}
        navigation={data.navigation}
        year={new Date().getFullYear()}
      />
    </>
  );
}

