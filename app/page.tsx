"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { projects } from "./projects";

const whatsApp =
  "https://wa.me/212650252897?text=Hi%20Ismail%2C%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project.";
const email = "abismail2003@gmail.com";
const github = "https://github.com/userVre";

const ticker = [
  "Websites",
  "Web apps",
  "Mobile apps",
  "UI / UX",
  "Ecommerce",
  "Booking",
  "Launch support",
];

const services = [
  {
    title: "Websites",
    text: "Fast, responsive sites with a clear message and an interface people actually enjoy using.",
    tag: "Presence",
  },
  {
    title: "Web apps",
    text: "Custom products — dashboards, booking, accounts, payments — built around how people really work.",
    tag: "Product",
  },
  {
    title: "Mobile apps",
    text: "Android and iOS experiences that feel native, load quickly and keep the flow obvious.",
    tag: "Mobile",
  },
  {
    title: "Design systems",
    text: "Type, colour, spacing and components — the details that make a product feel finished.",
    tag: "Craft",
  },
];

const steps = [
  {
    title: "Understand",
    text: "We get clear on the product, the people using it and what actually matters. No guessing.",
    tag: "Brief",
  },
  {
    title: "Shape",
    text: "The idea becomes a real interface: layout, motion, states. You see it before it is built.",
    tag: "Design",
  },
  {
    title: "Build",
    text: "Clean, typed front-end and a back-end that holds up. Shipped in visible, working steps.",
    tag: "Code",
  },
  {
    title: "Launch",
    text: "Tested on real devices, hosted, measured, and still supported once it is live.",
    tag: "Go live",
  },
];

const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind",
  "Node",
  "React Native",
  "Supabase",
  "Figma",
  "SEO",
  "Vercel",
];

const stats = [
  { value: "4", suffix: "+", label: "Years building" },
  { value: "3", suffix: "", label: "Live products" },
  { value: "1", suffix: "", label: "Partner, start to finish" },
  { value: "∞", suffix: "", label: "Attention to detail" },
];

const aboutText =
  "I'm Ismail — an independent developer and designer in Morocco. For four years I've been learning by building: websites, web apps, mobile apps, and the small details that make a product feel alive. I design the interface, write the code, and stay around after launch.";

const highlighted = new Set(["design", "code", "alive"]);

function Arrow() {
  return (
    <span className="arrow" aria-hidden="true">
      ↗
    </span>
  );
}

function styleDelay(ms: number): CSSProperties {
  return { "--d": `${ms}ms` } as CSSProperties;
}

function Marquee({
  items,
  variant = "",
  speed = "",
}: {
  items: string[];
  variant?: string;
  speed?: string;
}) {
  return (
    <div className={`marquee ${variant} ${speed}`.trim()} aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div className="marquee-group" key={copy}>
            {items.map((item) => (
              <span key={`${copy}-${item}`}>
                {item}
                <i>✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Sticker() {
  return (
    <div className="hero-sticker" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <defs>
          <path id="sticker-path" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <text>
          <textPath href="#sticker-path">OPEN FOR WORK • OPEN FOR WORK • </textPath>
        </text>
      </svg>
      <b>✦</b>
    </div>
  );
}

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty(
        "--progress",
        max > 0 ? (window.scrollY / max).toFixed(4) : "0"
      );
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Mobile menu: lock the page, close on Escape or when the desktop nav returns.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 960px)");
    const onBreakpoint = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey, true);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey, true);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [menuOpen]);

  // Which section is currently in the middle of the viewport.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sections = document.querySelectorAll<HTMLElement>("main section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Africa/Casablanca",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  // Custom cursor: a fast dot and a lagging ring.
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!fine || reduce || !dot || !ring) return;

    const root = document.documentElement;
    root.classList.add("cursor-custom");

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const dotPos = { ...target };
    const ringPos = { ...target };

    const onMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
    };

    const onOver = (event: PointerEvent) => {
      const element = event.target as HTMLElement | null;
      const hit = element?.closest<HTMLElement>("a, button, [data-cursor]");
      const mode = hit?.dataset.cursor ?? (hit ? "link" : "");
      ring.dataset.mode = mode;
      if (labelRef.current) {
        labelRef.current.textContent = hit?.dataset.cursorLabel ?? "";
      }
    };

    let frame = 0;
    const loop = () => {
      dotPos.x += (target.x - dotPos.x) * 0.45;
      dotPos.y += (target.y - dotPos.y) * 0.45;
      ringPos.x += (target.x - ringPos.x) * 0.16;
      ringPos.y += (target.y - ringPos.y) * 0.16;
      dot.style.translate = `${dotPos.x}px ${dotPos.y}px`;
      ring.style.translate = `${ringPos.x}px ${ringPos.y}px`;
      frame = requestAnimationFrame(loop);
    };

    loop();
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      root.classList.remove("cursor-custom");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
    };
  }, []);

  // Hero: pointer parallax for the floating shots.
  useEffect(() => {
    const hero = heroRef.current;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!hero || !fine || reduce) return;

    const onMove = (event: PointerEvent) => {
      const box = hero.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      hero.style.setProperty("--px", x.toFixed(3));
      hero.style.setProperty("--py", y.toFixed(3));
    };

    hero.addEventListener("pointermove", onMove, { passive: true });
    return () => hero.removeEventListener("pointermove", onMove);
  }, []);

  // Magnetic buttons + card spotlight.
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const cleanups: Array<() => void> = [];

    document.querySelectorAll<HTMLElement>(".magnetic").forEach((button) => {
      const move = (event: PointerEvent) => {
        const box = button.getBoundingClientRect();
        button.style.setProperty("--mx", `${(event.clientX - box.left - box.width / 2) * 0.16}px`);
        button.style.setProperty("--my", `${(event.clientY - box.top - box.height / 2) * 0.24}px`);
      };
      const leave = () => {
        button.style.setProperty("--mx", "0px");
        button.style.setProperty("--my", "0px");
      };
      button.addEventListener("pointermove", move);
      button.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        button.removeEventListener("pointermove", move);
        button.removeEventListener("pointerleave", leave);
      });
    });

    document.querySelectorAll<HTMLElement>(".work-card").forEach((card) => {
      const move = (event: PointerEvent) => {
        const box = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${((event.clientX - box.left) / box.width) * 100}%`);
        card.style.setProperty("--my", `${((event.clientY - box.top) / box.height) * 100}%`);
      };
      card.addEventListener("pointermove", move);
      cleanups.push(() => card.removeEventListener("pointermove", move));
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  // Reveal on scroll (movement only, never visibility).
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".reveal, .reveal-words");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  // The page cannot scroll while the menu is open, so move to the section
  // after the menu has closed and the scroll lock is lifted.
  const goToSection = (id: string) => {
    setMenuOpen(false);
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      window.history.replaceState(null, "", `#${id}`);
    }, 90);
  };

  const words = aboutText.split(" ");

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="scroll-bar" aria-hidden="true" />
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true">
        <span className="cursor-label" ref={labelRef} />
      </div>

      <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
        <a className="brand" href="#top" aria-label="Ismail Abelouas — back to top">
          <span className="brand-mark">IA</span>
          <span className="brand-text">
            Ismail Abelouas
            <em>developer &amp; designer</em>
          </span>
        </a>

        <nav className="nav" aria-label="Main navigation">
          <a
            href="#work"
            className={active === "work" ? "is-active" : undefined}
            aria-current={active === "work" ? "true" : undefined}
          >
            <span>01</span>Work
          </a>
          <a
            href="#about"
            className={active === "about" ? "is-active" : undefined}
            aria-current={active === "about" ? "true" : undefined}
          >
            <span>02</span>About
          </a>
          <a
            href="#services"
            className={active === "services" ? "is-active" : undefined}
            aria-current={active === "services" ? "true" : undefined}
          >
            <span>03</span>Services
          </a>
          <a
            href="#contact"
            className={active === "contact" ? "is-active" : undefined}
            aria-current={active === "contact" ? "true" : undefined}
          >
            <span>04</span>Contact
          </a>
        </nav>

        <div className="header-tools">
          <a className="header-cta" href={whatsApp} target="_blank" rel="noreferrer">
            Let&apos;s talk <Arrow />
          </a>
          <button
            className={`menu-toggle ${menuOpen ? "is-open" : ""}`.trim()}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? "is-open" : ""}`.trim()}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <nav className="mobile-nav" aria-label="Sections">
          {[
            ["work", "01", "Work"],
            ["about", "02", "About"],
            ["services", "03", "Services"],
            ["process", "04", "Process"],
            ["contact", "05", "Contact"],
          ].map(([id, number, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(event) => {
                event.preventDefault();
                goToSection(id);
              }}
            >
              <span>{number}</span>
              {label}
            </a>
          ))}
        </nav>

        <div className="mobile-menu-foot">
          <a href={`mailto:${email}`}>{email}</a>
          <a href={whatsApp} target="_blank" rel="noreferrer">
            WhatsApp <Arrow />
          </a>
          <span>{time} — Casablanca · Open for work</span>
        </div>
      </div>

      <main id="main">
        <section className="hero" id="top" ref={heroRef}>
          <div className="hero-aura" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />

          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">
                <span>✦</span> Casablanca, Morocco — 33.57°N
              </p>

              <h1 className="hero-title">
                <span className="hero-line">
                  <span className="hero-word" style={styleDelay(80)}>
                    I build
                  </span>
                </span>
                <span className="hero-line">
                  <span className="hero-word" style={styleDelay(200)}>
                    things that
                  </span>
                </span>
                <span className="hero-line">
                  <span
                    className="hero-word hero-word--serif"
                    style={styleDelay(320)}
                  >
                    feel
                  </span>{" "}
                  <span
                    className="hero-word hero-word--outline"
                    style={styleDelay(400)}
                  >
                    alive.
                  </span>
                </span>
              </h1>

              <p className="hero-sub">
                Independent developer and designer. Websites, web apps and mobile
                apps — designed, built and launched by one person who cares about
                the details.
              </p>

              <div className="hero-actions">
                <a
                  className="btn btn--lime magnetic"
                  href={whatsApp}
                  target="_blank"
                  rel="noreferrer"
                >
                  Start a project <Arrow />
                </a>
                <a className="btn btn--ghost" href="#work">
                  See the work <Arrow />
                </a>
              </div>

              <ul className="hero-stats">
                <li>
                  <b>4+ yrs</b>
                  <span>experience</span>
                </li>
                <li>
                  <b>3</b>
                  <span>live products</span>
                </li>
                <li>
                  <b>1</b>
                  <span>partner, end to end</span>
                </li>
              </ul>
            </div>

            <div className="hero-visual">
              <span className="hero-art" aria-hidden="true">
                <img src="/art/chrome-orb.jpg" alt="" loading="eager" decoding="async" />
              </span>
              <Sticker />
              <figure className="hero-shot hero-shot--a">
                <img
                  src="/project-previews/qimma.webp"
                  alt="Qimma studio website with a dark layout and lime highlights"
                  width="1920"
                  height="1080"
                  loading="eager"
                  decoding="async"
                />
              </figure>
              <figure className="hero-shot hero-shot--b">
                <img
                  src="/project-previews/bunyan.webp"
                  alt="Bunyan AI app builder landing page"
                  width="1920"
                  height="1080"
                  loading="eager"
                  decoding="async"
                />
              </figure>
              <span className="hero-flag">
                <i /> Available for new work
              </span>
            </div>
          </div>

          <a className="hero-scroll" href="#work" aria-label="Scroll to selected work">
            <span>Scroll</span>
            <i aria-hidden="true" />
          </a>
        </section>

        <Marquee items={ticker} speed="marquee--slow" />

        <section className="section work" id="work">
          <div className="section-inner">
            <div className="work-head">
              <p className="eyebrow">
                <span>01</span> Selected work
              </p>
              <h2 className="section-title reveal">
                Three builds.
                <br />
                Zero <em>templates.</em>
              </h2>
              <p className="section-note reveal" style={styleDelay(80)}>
                Live products I designed and shipped end to end — from the first
                sketch to the last deploy.
              </p>
            </div>

            <div className="work-stack">
              {projects.map((project, index) => (
                <article
                  className={`work-card work-card--${project.theme} reveal`}
                  key={project.slug}
                  style={
                    {
                      ...styleDelay(index * 60),
                      "--i": index,
                    } as CSSProperties
                  }
                >
                  <Link
                    className="work-card-link"
                    href={`/work/${project.slug}`}
                    data-cursor="view"
                    data-cursor-label="VIEW"
                  >
                    <div className="work-card-top">
                      <span className="work-index">
                        0{index + 1} — 0{projects.length}
                      </span>
                      <span className="work-kind">{project.kind}</span>
                      <span>{project.year}</span>
                    </div>

                    <div className="work-card-body">
                      <div className="work-copy">
                        <h3>{project.name}</h3>
                        <p>{project.overview}</p>
                        <ul className="work-tags">
                          {project.tags.map((tag) => (
                            <li key={tag}>{tag}</li>
                          ))}
                        </ul>
                        <span className="work-cta">
                          View case <Arrow />
                        </span>
                      </div>

                      <figure className="work-shot">
                        <img
                          src={project.preview}
                          alt={`${project.name} interface preview`}
                          width="1920"
                          height="1080"
                          loading="lazy"
                          decoding="async"
                        />
                      </figure>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="section-inner about-grid">
            <div>
              <p className="eyebrow">
                <span>02</span> About
              </p>
              <h2 className="section-title reveal">
                One person.
                <br />
                <em>Full</em> build.
              </h2>

              <p className="about-text reveal-words">
                {words.map((word, index) => {
                  const clean = word.replace(/[^a-z]/gi, "").toLowerCase();
                  const isHighlighted = highlighted.has(clean);
                  return (
                    <span
                      className={`kw ${isHighlighted ? "kw--hl" : ""}`.trim()}
                      key={`${word}-${index}`}
                      style={{ "--d": `${index * 16}ms` } as CSSProperties}
                    >
                      {word}{" "}
                    </span>
                  );
                })}
              </p>

              <a
                className="about-link magnetic"
                href={whatsApp}
                target="_blank"
                rel="noreferrer"
              >
                Start a conversation <Arrow />
              </a>
            </div>

            <div className="about-side">
              <div className="stat-grid">
                {stats.map((stat) => (
                  <div className="stat" key={stat.label}>
                    <b>
                      {stat.value}
                      <i>{stat.suffix}</i>
                    </b>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>

              <div className="chips">
                {stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="now-card">
                <div>
                  <span>Local time</span>
                  <strong>{time} — Casablanca</strong>
                </div>
                <em>Open for work</em>
              </div>
            </div>
          </div>
        </section>

        <section className="band" aria-label="How I work">
          <div className="band-media" aria-hidden="true">
            <img src="/art/chrome-band.jpg" alt="" loading="lazy" decoding="async" />
          </div>
          <div className="band-inner">
            <p className="band-kicker">The way I work</p>
            <p className="band-quote reveal">
              Details are the difference between a product that works and one
              that <em>feels</em> right.
            </p>
            <span className="band-meta">Ismail Abelouas — Casablanca, Morocco</span>
          </div>
        </section>

        <section className="section services" id="services">
          <div className="section-inner">
            <div className="services-head">
              <div>
                <p className="eyebrow">
                  <span>03</span> Services
                </p>
                <h2 className="section-title reveal">
                  What I
                  <br />
                  <em>actually</em> do.
                </h2>
              </div>
              <p className="section-note reveal" style={styleDelay(80)}>
                Design and development under one roof. You get one person who can
                take an idea from a sketch to a live product — and still pick up
                the phone after launch.
              </p>
            </div>

            <div className="service-list">
              {services.map((service, index) => (
                <article
                  className="service reveal"
                  key={service.title}
                  style={styleDelay(index * 60)}
                >
                  <span className="service-number">0{index + 1}</span>
                  <div className="service-main">
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                  </div>
                  <span className="service-tag">{service.tag}</span>
                  <span className="service-arrow" aria-hidden="true">
                    <Arrow />
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section process" id="process">
          <div className="section-inner">
            <div className="process-head">
              <p className="eyebrow">
                <span>04</span> Process
              </p>
              <h2 className="section-title reveal">
                Idea to <em>live.</em>
                <br />
                No black boxes.
              </h2>
            </div>

            <ol className="process-grid">
              {steps.map((step, index) => (
                <li className="step reveal" key={step.title} style={styleDelay(index * 80)}>
                  <span className="step-num">0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <span className="step-tag">{step.tag}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-glow" aria-hidden="true" />
          <div className="contact-inner">
            <p className="eyebrow">
              <span>05</span> Contact
            </p>
            <h2 className="contact-title reveal">
              Let&apos;s make
              <br />
              <em>it real.</em>
            </h2>
            <p className="contact-sub reveal" style={styleDelay(80)}>
              Tell me the idea. I&apos;ll tell you how it gets built, what it
              needs, and how long it takes.
            </p>

            <a
              className="contact-mail magnetic"
              href={`mailto:${email}`}
              data-cursor="view"
              data-cursor-label="MAIL"
            >
              {email} <Arrow />
            </a>

            <div className="contact-links">
              <a href={whatsApp} target="_blank" rel="noreferrer">
                WhatsApp <Arrow />
              </a>
              <a href={github} target="_blank" rel="noreferrer">
                GitHub <Arrow />
              </a>
              <a href="#work">Selected work</a>
            </div>

            <div className="contact-meta">
              <span>
                Based in <b>Morocco</b>
              </span>
              <span>
                Local time <b>{time}</b>
              </span>
              <span>
                Replies <b>within a day</b>
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-word" aria-hidden="true">
          Abelouas
        </div>
        <div className="footer-row">
          <span>© 2026 Ismail Abelouas</span>
          <span>Designed &amp; built by me</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}