import type { Metadata } from 'next'
import content from '@/data/content.json'
import './styles.css'

export const metadata: Metadata = {
  title: 'Ismail Abelouas — Websites & apps in Casablanca',
  description: 'Freelance web and app developer in Casablanca. Websites and apps for small businesses.',
  metadataBase: new URL('https://example.com'),
  alternates: { canonical: '/', languages: { en: '/?lang=en', fr: '/?lang=fr', ar: '/?lang=ar' } },
  openGraph: { title: 'Ismail Abelouas — Websites & apps', description: 'Thoughtful websites and apps for small businesses.', type: 'website', images: ['/og.png'] },
  twitter: { card: 'summary_large_image', title: 'Ismail Abelouas — Websites & apps', description: 'Thoughtful websites and apps for small businesses.', images: ['/og.png'] },
  robots: { index: true, follow: true },
}

export function generateViewport() {
  return { width: 'device-width', initialScale: 1 }
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const languageBootstrap = `(()=>{const data=${JSON.stringify(content)};const langs=['en','fr','ar'];let lang='en';const requested=new URLSearchParams(location.search).get('lang');if(requested&&langs.includes(requested))lang=requested;else{let savedChoice=false;try{const saved=localStorage.getItem('portfolio-lang');if(saved&&langs.includes(saved)){lang=saved;savedChoice=true}}catch{}if(!savedChoice){const browser=(navigator.language||'en').slice(0,2);if(langs.includes(browser))lang=browser}}const root=document.documentElement;root.lang=lang;root.dir=lang==='ar'?'rtl':'ltr';document.title=data[lang].title;const meta=document.querySelector('meta[name="description"]');if(meta)meta.content=data[lang].description;for(const [selector,value] of [['meta[property="og:title"]',data[lang].title],['meta[property="og:description"]',data[lang].description],['meta[name="twitter:title"]',data[lang].title],['meta[name="twitter:description"]',data[lang].description]]){const node=document.querySelector(selector);if(node)node.content=value}})()`
  const person = { '@context': 'https://schema.org', '@type': 'Person', name: 'Ismail Abelouas', alternateName: 'إسماعيل أبلواس', jobTitle: 'Freelance web and app developer', email: 'abismail2003@gmail.com', address: { '@type': 'PostalAddress', addressLocality: 'Casablanca', addressCountry: 'MA' }, description: 'I can build websites and apps. Almost a year of experience.' }
  const service = { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'Ismail Abelouas · Freelance web and app development', email: 'abismail2003@gmail.com', telephone: '+212650252897', address: { '@type': 'PostalAddress', addressLocality: 'Casablanca', addressCountry: 'MA' }, description: 'Websites and apps for small businesses. Free mockup of your homepage before you decide.' }
  return <html lang="en" dir="ltr" suppressHydrationWarning><head><meta property="og:site_name" content="Ismail Abelouas"/><meta name="twitter:card" content="summary_large_image"/><link rel="icon" href="/favicon.png" type="image/png"/><script dangerouslySetInnerHTML={{ __html: languageBootstrap }}/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([person, service]) }}/></head><body>{children}</body></html>
}
