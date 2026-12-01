'use client'

import { useCallback, useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import content from '@/data/content.json'
import projects from '@/data/projects.json'

type Lang = keyof typeof content
const langs: Lang[] = ['en', 'fr', 'ar']
const ROTATE_MS = 3000
const phone = '212650252897'
const greetings: Record<Lang, string> = { en: 'Hi Ismail, I would like to ask for a quote for my business.', fr: 'Bonjour Ismail, je voudrais demander un devis pour mon activité.', ar: 'مرحباً إسماعيل، أود طلب عرض سعر لنشاطي.' }
const whatsapp = (message: string) => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
const syncMetadata = (value: Lang) => {
  const meta = document.querySelector('meta[name="description"]')
  if (meta) meta.setAttribute('content', content[value].description)
  for (const [selector, text] of [['meta[property="og:title"]', content[value].title], ['meta[property="og:description"]', content[value].description], ['meta[name="twitter:title"]', content[value].title], ['meta[name="twitter:description"]', content[value].description]]) {
    document.querySelector(selector)?.setAttribute('content', text)
  }
}

export default function Home() {
  const [lang, setLang] = useState<Lang>('en')
  const [reduced, setReduced] = useState(false)
  const [paused, setPaused] = useState(false)
  const [form, setForm] = useState({ name: '', business: '', message: '' })
  const t = content[lang]
  const choose = useCallback((value: Lang, save = true) => {
    setLang(value)
    if (save) { try { localStorage.setItem('portfolio-lang', value) } catch {} }
    document.documentElement.lang = value
    document.documentElement.dir = value === 'ar' ? 'rtl' : 'ltr'
    document.title = content[value].title
    syncMetadata(value)
    const url = new URL(window.location.href)
    url.searchParams.set('lang', value)
    window.history.replaceState({}, '', url)
  }, [])

  useEffect(() => {
    let initial: Lang = 'en'
    const urlValue = new URLSearchParams(window.location.search).get('lang')
    if (urlValue && langs.includes(urlValue as Lang)) initial = urlValue as Lang
    else {
      let savedChoice = false
      try { const saved = localStorage.getItem('portfolio-lang'); if (saved && langs.includes(saved as Lang)) { initial = saved as Lang; savedChoice = true } } catch {}
      if (!savedChoice) { const browser = navigator.language.slice(0, 2); if (langs.includes(browser as Lang)) initial = browser as Lang }
    }
    setLang(initial)
    document.documentElement.lang = initial
    document.documentElement.dir = initial === 'ar' ? 'rtl' : 'ltr'
    document.title = content[initial].title
    syncMetadata(initial)
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  useEffect(() => {
    if (reduced || paused) return
    const id = window.setInterval(() => setLang(current => {
      const next = langs[(langs.indexOf(current) + 1) % langs.length]
      document.documentElement.lang = next
      document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr'
      document.title = content[next].title
      syncMetadata(next)
      return next
    }), ROTATE_MS)
    return () => window.clearInterval(id)
  }, [paused, reduced])

  const setField = (key: keyof typeof form, value: string) => setForm(old => ({ ...old, [key]: value }))
  const formMessage = `${lang === 'fr' ? 'Bonjour Ismail,' : lang === 'ar' ? 'مرحباً إسماعيل،' : 'Hi Ismail,'}\n${form.name ? `${lang === 'fr' ? 'Nom' : lang === 'ar' ? 'الاسم' : 'Name'}: ${form.name}\n` : ''}${form.business ? `${lang === 'fr' ? 'Activité' : lang === 'ar' ? 'النشاط' : 'Business'}: ${form.business}\n` : ''}${form.message}`

  return <main>
    <div className="grain" aria-hidden="true" />
    <header className="header wrap">
      <a className="brand" href="#home" aria-label="Ismail Abelouas"><span className="monogram">IA</span><span>ismail<span className="brand-dot">.</span></span></a>
      <nav aria-label="Main navigation">{t.nav.map((item, i) => <a key={item} href={['#work', '#services', '#process', '#contact'][i]}>{item}</a>)}</nav>
      <div className="header-actions"><div className="language" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} role="group" aria-label={lang === 'fr' ? 'Choisir la langue' : lang === 'ar' ? 'اختيار اللغة' : 'Choose language'}>{langs.map(code => <button key={code} aria-label={code.toUpperCase()} onClick={() => { setPaused(true); choose(code) }} onTouchStart={() => setPaused(true)} aria-pressed={lang === code}>{code.toUpperCase()}</button>)}</div><a className="button button-small" href={whatsapp(greetings[lang])}>{t.quote}<span aria-hidden="true"> ↗</span></a></div>
    </header>

    <section className="hero wrap" id="home" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onTouchStart={() => setPaused(true)}>
      <div className="hero-copy"><div className="status"><span className="status-dot" />{t.available}</div><p className="eyebrow">{t.eyebrow}</p><h1 key={lang} className="headline">{t.headline}</h1><p className="hero-description">{t.subline}</p><div className="hero-buttons"><a className="button" href={whatsapp(greetings[lang])}>{t.quote}<span aria-hidden="true"> ↗</span></a><a className="button button-ghost" href="#work">{t.see}<span aria-hidden="true"> ↓</span></a></div><p className="micro-offer">{t.mockup}</p></div>
      <div className="hero-art" aria-label="Digital experience concept with warm architectural light"><svg className="art-orbits" viewBox="0 0 500 360" aria-hidden="true"><ellipse cx="250" cy="180" rx="220" ry="128"/><ellipse cx="250" cy="180" rx="248" ry="157" transform="rotate(32 250 180)"/><circle cx="72" cy="115" r="3"/><circle cx="430" cy="242" r="3"/></svg><div className="hero-photo"><img src="/images/portfolio-atmosphere.jpg" alt=""/><span>IDEAS, MADE TANGIBLE</span></div><div className="hero-glass"><div className="glass-top"><span /><span /><span /><small>YOUR NEXT IDEA</small></div><div className="glass-content"><div className="mini-mark">IA<span>.</span></div><div className="mini-line line-wide"/><div className="mini-line line-short"/><div className="mini-button"/><div className="mini-orb"/><div className="mini-card"/><div className="mini-caption">MADE FOR YOU</div></div></div><span className="spark spark-one">✳</span><span className="spark spark-two">✳</span></div>
      <a className="scroll-note" href="#work"><span className="scroll-line"/> {lang === 'ar' ? 'اكتشف الأعمال' : lang === 'fr' ? 'Découvrir les projets' : 'Scroll to explore'}</a>
    </section>

    <section id="work" className="section wrap"><div className="section-heading"><div><p className="eyebrow"><span className="orange">01 /</span> {t.projectsLabel}</p><h2>{t.projectsTitle}</h2></div><p className="section-intro">{t.projectsIntro}</p></div><div className="projects-grid">{projects.map((project, index) => <article className={`project-card project-${project.key}`} key={project.key}><a className="project-art" href={project.url} aria-label={`${t.open}: ${t[`${project.key}Title` as 'clinicTitle' | 'riadTitle']}`}><span className="demo-badge">✳ {t.demo}</span><div className="preview-browser"><div className="browser-bar"><i/><i/><i/><span>{t.previewUrl}</span><b>···</b></div><div className="preview-site"><div className="preview-nav"><b>{project.key === 'clinic' ? 'ATLAS' : 'SAFRAN'}<small>{project.key === 'clinic' ? t.clinicTag.toUpperCase() : t.riadTag.toUpperCase()}</small></b><span>☰</span></div><div className="preview-scene" style={{backgroundImage:`url(/images/${project.key === 'clinic' ? 'clinic-studio' : 'riad-courtyard'}.jpg)`}}><div className="scene-shape shape-one"/><div className="scene-shape shape-two"/><div className="scene-copy"><small>{project.key === 'clinic' ? t.clinicPreviewLine : t.riadPreviewLine}</small><strong>{project.key === 'clinic' ? t.clinicPreviewTitle : t.riadPreviewTitle}</strong><i>{project.key === 'clinic' ? t.clinicPreviewCta : t.riadPreviewCta}　↗</i></div></div><div className="preview-lower"><span/><span/><span/></div></div></div><div className="phone-preview"><div className="phone-speaker"/><div className="phone-screen"><div className="phone-brand">{project.key === 'clinic' ? 'ATLAS' : 'SAFRAN'} <span>☰</span></div><div className="phone-image"/><div className="phone-lines"><i/><i/><i/></div><div className="phone-cta"/></div></div><span className="preview-stamp">0{index + 1}</span></a><div className="project-info"><div><p className="project-niche">{t[`${project.key}Tag` as 'clinicTag' | 'riadTag']}</p><h3>{t[`${project.key}Title` as 'clinicTitle' | 'riadTitle']}</h3></div><span className="project-arrow">↗</span></div><p className="project-description">{t[project.key as 'clinic' | 'riad']}</p><div className="tag-row">{(project.key === 'clinic' ? t.clinicTags : t.riadTags).map(tag => <span key={tag}>{tag}</span>)}</div><a className="text-link" href={project.url}>{t.open} <span>↗</span></a></article>)}</div></section>

    <section className="section section-services" id="services"><div className="wrap"><p className="eyebrow"><span className="orange">02 /</span> {t.servicesLabel}</p><h2>{t.servicesTitle}</h2><div className="services-grid"><article className="service-card"><span className="service-index">A.</span><div><h3>{t.websites}</h3><ul>{t.webBullets.map(x => <li key={x}>{x}</li>)}</ul></div><span className="service-icon">▱</span></article><article className="service-card"><span className="service-index">B.</span><div><h3>{t.apps}</h3><ul>{t.appBullets.map(x => <li key={x}>{x}</li>)}</ul></div><span className="service-icon">⌘</span></article></div></div></section>

    <section className="section wrap" id="process"><div className="section-heading"><div><p className="eyebrow"><span className="orange">03 /</span> {t.processLabel}</p><h2>{t.processTitle}</h2></div></div><div className="timeline">{t.steps.map(([title, body], i) => <article className="step" key={title}><span className="step-number">0{i + 1}</span><span className="step-node"/><div><h3>{title}</h3><p>{body}</p></div></article>)}</div></section>

    <section className="section faq-section"><div className="wrap faq-layout"><div><p className="eyebrow"><span className="orange">04 /</span> {t.faqLabel}</p><h2>{t.faqTitle}</h2></div><div className="faq-list">{t.faqs.map(([q, a]) => <details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></div></section>

    <section className="section wrap contact-section" id="contact"><div className="contact-panel"><div className="contact-copy"><p className="eyebrow"><span className="orange">05 /</span> {t.contactLabel}</p><h2>{t.contactTitle}</h2><p>{t.contactText}</p><div className="contact-location"><span>⌖</span> {t.location}</div><div className="contact-links"><a className="button" href={whatsapp(greetings[lang])}>WhatsApp ↗</a><a href="mailto:abismail2003@gmail.com">{t.email} ↗</a></div></div><form className="contact-form" onSubmit={(e: FormEvent<HTMLFormElement>) => { e.preventDefault(); window.open(whatsapp(formMessage), '_blank', 'noopener,noreferrer') }}><label>{t.name}<input value={form.name} onChange={e => setField('name', e.target.value)} /></label><label>{t.business}<input value={form.business} onChange={e => setField('business', e.target.value)} /></label><label>{t.message}<textarea rows={3} value={form.message} onChange={e => setField('message', e.target.value)} /></label><button className="button" type="submit">{t.send} ↗</button></form></div></section>

    <footer className="footer wrap"><a className="brand" href="#home"><span className="monogram">IA</span><span>ismail<span className="brand-dot">.</span></span></a><p>{t.footer}</p><div><a href={whatsapp(greetings[lang])}>WhatsApp</a><a href="mailto:abismail2003@gmail.com">Email</a></div><div className="language footer-language" role="group" aria-label={lang === 'fr' ? 'Choisir la langue' : lang === 'ar' ? 'اختيار اللغة' : 'Choose language'}>{langs.map(code => <button key={code} aria-label={code.toUpperCase()} onClick={() => choose(code)} aria-pressed={lang === code}>{code.toUpperCase()}</button>)}</div><span className="copyright">© {new Date().getFullYear()} Ismail Abelouas</span></footer>
    <a className="floating-whatsapp" href={whatsapp(greetings[lang])} aria-label="WhatsApp">◉</a>
  </main>
}
