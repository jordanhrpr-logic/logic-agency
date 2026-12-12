'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import Script from 'next/script';
import Nav from '@/components/Nav';
import FooterHome from '@/components/FooterHome';
import FadeIn from '@/components/FadeIn';

const CES_FONTS_URL = 'https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap';

const CES_START = new Date('2027-01-06T09:00:00-08:00');
const CALENDLY_URL = 'https://calendly.com/sean-logicagencyinc/30min';

const FAQS = [
  { q: 'How fast can we get retail-ready packaging after our raise?', a: '12 to 20 weeks from approved brief to delivery, depending on format complexity and manufacturing location. Simple folding cartons with stock tooling can land in 8 to 10 weeks. Fully custom rigid structures need the full timeline.' },
  { q: 'What\'s the minimum order for a first production run?', a: 'Format-dependent. Folding cartons start at 1,000 units. Rigid boxes at 500. Influencer and PR kits at 50. Per-unit cost is higher at lower volumes, but production is feasible at every tier.' },
  { q: 'Can you handle both DTC and retail fulfillment?', a: 'Yes. Our Salt Lake City warehouse ships to retail distribution centers, DTC customers, and individual recipients from the same inventory. One operation, two channels.' },
  { q: 'What does fractional ops actually mean?', a: 'You get a senior supply chain and operations lead embedded in your team on a monthly retainer. No equity, no annual contract. The same coverage as a $250K hire at a fraction of the cost, with 20 years of sourcing and production experience behind it.' },
  { q: 'We already have a manufacturer. Can you just handle packaging?', a: 'Yes. We work alongside existing co-manufacturers. Our packaging and supply chain operations complement their production without replacing what already works.' },
  { q: 'What should we have ready before our CES meeting?', a: 'Product specs or prototype, target retail channels, volume estimate for the first 12 months, and a rough timeline. If you don\'t have all of that, that\'s fine. We\'ll help you figure out what\'s missing.' },
];

const REEL_IMAGES = [
  { src: '/images/work/sleepme/boxes-flat-lay.jpeg', alt: 'SleepMe ChiliPad packaging system — all component boxes' },
  { src: '/images/work/echo-water/ces-booth-displays.jpg', alt: 'Echo Water CES 2026 booth — backlit floor displays' },
  { src: '/images/work/kale/device-green-case.jpg', alt: 'Kale kids computer in green protective case' },
  { src: '/images/work/adidas-nemeziz-kit.webp', alt: 'Adidas Nemeziz influencer kit' },
  { src: '/images/work/teal-drones-hard-case.webp', alt: 'Teal Drones hard carry case' },
  { src: '/images/work/echo-water/counter-pop-display.png', alt: 'Echo Water counter POP display render' },
  { src: '/images/work/zeedog-airleash.webp', alt: 'Zee.Dog AirLeash holographic foil packaging' },
  { src: '/images/work/artilect-packaging.jpg', alt: 'Artilect engineered carton' },
  { src: '/images/work/sleepme/boxes-stacked.jpeg', alt: 'SleepMe packaging — stacked unboxing sequence' },
  { src: '/images/work/kale/event-kids-using.jpg', alt: 'Kids using Kale devices at a live event' },
  { src: '/images/work/ces-2027/teal-drones/case-06.jpg', alt: 'Teal Drones product and retail packaging' },
  { src: '/images/work/ces-2027/teal-drones/case-04.jpg', alt: 'Teal Drones packaging detail' },
  { src: '/images/work/ces-2027/futuremood/packaging.jpg', alt: 'Futuremood premium packaging system' },
  { src: '/images/work/ces-2027/lifefuels/links-kings.jpg', alt: 'Links & Kings octagonal presentation boxes' },
  { src: '/images/work/echo-water/display-family-studio.jpg', alt: 'Echo Water display family — backlit tower and shelf unit' },
  { src: '/images/work/audio-enhancement/teacher-box-blue-bg.jpg', alt: 'Audio Enhancement retail packaging' },
  { src: '/images/work/sleepme/boxes-lifestyle.jpeg', alt: 'SleepMe full kit spread on a bed' },
  { src: '/images/work/kale/cad-prototypes-exploded.jpg', alt: 'Kale device CAD and prototypes' },
  { src: '/images/work/adidas-nemeziz-open.webp', alt: 'Adidas Nemeziz influencer kit — opened layers' },
  { src: '/images/work/iuno/packaging.png', alt: 'Iuno skincare packaging system' },
];

const EXPERTISE_AREAS = [
  {
    num: '01',
    title: 'Secure Manufacturing',
    desc: 'We find, vet, and manage the right factory for your product. Domestic or overseas, single-source or dual-qualified. You get production capacity without the 6-month search.',
  },
  {
    num: '02',
    title: 'Ensure Quality',
    desc: 'Golden sample programs, pre-shipment inspection, run-to-run conformity tracking. Consistent output at every volume tier so your brand shows up the same way every time.',
  },
  {
    num: '03',
    title: 'Manage Costs',
    desc: 'Landed-cost modeling, supplier renegotiation, format optimization, freight consolidation. We engineer the program so unit economics improve as you scale.',
  },
  {
    num: '04',
    title: 'Help You Grow',
    desc: 'From first production run to retail expansion. New SKUs, new channels, new retailers — each one builds on the system instead of starting from scratch.',
  },
];

const CASE_SLIDES = [
  {
    slug: 'sleepme',
    name: 'SleepMe',
    tag: 'DTC sleep tech',
    headline: 'Nine kit variations, one system,',
    headlineAccent: 'zero oversize fees',
    subtitle: 'How Logic turned a sleep-tech brand\'s mix of mismatched boxes into one premium, ship-ready packaging system for every bed size.',
    img: '/images/work/sleepme/boxes-stacked.jpeg',
    imgAlt: 'SleepMe ChiliPad dock, remote and carton boxes packed tightly together',
    imgPosition: '50% 42%',
    quote: '"Our packaging finally feels like the product inside it. Customers open one cohesive system, whatever bed size they buy."',
    link: '/work/sleepme',
  },
  {
    slug: 'echo-water',
    name: 'Echo Water',
    tag: 'Consumer-tech wellness',
    headline: 'From a confusing unboxing to a',
    headlineAccent: 'retail-ready',
    headlineSuffix: ' display program',
    subtitle: 'How Logic helped a consumer-tech wellness brand fix its first impression, launch at CES 2026, and give its sales team a display system that scales from flagship to mass retail.',
    img: '/images/work/echo-water/ces-booth-displays.jpg',
    imgAlt: 'Three lit Echo floor displays with video screens at the CES 2026 booth',
    imgPosition: '60% 50%',
    quote: '"We needed to look retail-ready at CES. Logic took us from concept to a finished booth in about three months."',
    link: '/work/echo-water',
  },
  {
    slug: 'kale',
    name: 'Kale',
    tag: 'Venture-backed hardware',
    headline: 'Turning a concept render into',
    headlineAccent: 'hardware',
    headlineSuffix: ' families can hold',
    subtitle: 'How Logic became the hardware and supply chain team for a venture-backed startup building a computer for curious kids, from first prototype to beta units.',
    img: '/images/work/kale/cad-prototypes-exploded.jpg',
    imgAlt: 'Kale case CAD on a tablet, surrounded by prototype parts, calipers and sketches',
    imgPosition: '50% 50%',
    quote: '"Logic got a real device into our hands for our investor meetings, and that changed the conversation."',
    link: '/work/kale',
  },
];

const QUICK_CARDS = [
  {
    name: 'Adidas',
    tag: 'Influencer kits',
    img: '/images/work/adidas-nemeziz-kit.webp',
    alt: 'Adidas Nemeziz influencer kit — boot, ball, layered unboxing',
    line: 'CNC-etched wood presentation boxes and custom influencer kits for global product launches.',
  },
  {
    name: 'Teal Drones',
    tag: 'Consumer drones',
    img: '/images/work/teal-drones-hard-case.webp',
    alt: 'Teal Drones custom hard carry case with precision-cut foam interior',
    line: 'Custom hard carry case with precision-cut foam interior. Built for shipping, retail, and a premium unboxing.',
  },
  {
    name: 'Zee.Dog',
    tag: 'Launch packaging',
    img: '/images/work/zeedog-airleash.webp',
    alt: 'Zee.Dog AirLeash holographic foil packaging',
    line: 'Holographic foil, soft-touch black sleeve, slide-out tray with a printed story inside.',
  },
  {
    name: 'Iuno',
    tag: 'Skincare test kits',
    img: '/images/work/iuno/packaging.png',
    alt: 'Iuno skincare packaging and test kit system',
    line: 'Custom test kit packaging designed for a clinical skincare brand — premium feel at startup volumes.',
  },
];

/* ── TYPEWRITER HOOK ── */
function useTypewriter(text, speed = 80, startDelay = 600) {
  const [displayed, setDisplayed] = useState('');
  const [started, setStarted] = useState(false);
  useEffect(() => { const timer = setTimeout(() => setStarted(true), startDelay); return () => clearTimeout(timer); }, [startDelay]);
  useEffect(() => {
    if (!started || displayed.length >= text.length) return;
    const id = setTimeout(() => setDisplayed(text.slice(0, displayed.length + 1)), speed);
    return () => clearTimeout(id);
  }, [started, displayed, text, speed]);
  return { displayed, done: displayed.length >= text.length, started };
}

/* ── COUNTDOWN ── */
function useCountdown(target) {
  const [mounted, setMounted] = useState(false);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    setMounted(true);
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target - now);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
    passed: diff === 0,
    mounted,
  };
}

/* ── STICKY CTA BAR ── */
function StickyCtaBar({ onBook }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    function onScroll() { setVisible(window.scrollY > window.innerHeight); }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className={`ces-sticky-bar${visible ? ' show' : ''}`}>
      <div className="ces-sticky-inner">
        <span className="ces-sticky-label">CES 2027 &middot; Jan 6&ndash;9 &middot; Las Vegas</span>
        <button type="button" className="ces-sticky-btn" onClick={onBook}>Book a CES Meeting &rarr;</button>
      </div>
    </div>
  );
}

/* ── PRODUCT REEL ── */
function ProductReel({ images }) {
  const half = Math.ceil(images.length / 2);
  const row1 = images.slice(0, half);
  const row2 = images.slice(half);
  return (
    <div className="ces-reel" aria-hidden="true">
      <div className="ces-reel-track">
        {[0, 1].map(set => (
          <div key={set} className="ces-reel-set" aria-hidden={set === 1 ? 'true' : undefined}>
            {row1.map((img, i) => (
              <Image key={`${set}-${i}`} src={img.src} alt={img.alt} width={400} height={300} style={{ height: 'clamp(120px,15vw,200px)', width: 'auto', objectFit: 'cover', borderRadius: 6, flexShrink: 0 }} />
            ))}
          </div>
        ))}
      </div>
      <div className="ces-reel-track ces-reel-rev">
        {[0, 1].map(set => (
          <div key={set} className="ces-reel-set" aria-hidden={set === 1 ? 'true' : undefined}>
            {row2.map((img, i) => (
              <Image key={`${set}-${i}`} src={img.src} alt={img.alt} width={400} height={300} style={{ height: 'clamp(120px,15vw,200px)', width: 'auto', objectFit: 'cover', borderRadius: 6, flexShrink: 0 }} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── SCROLL-TRIGGERED QUOTE TYPEWRITER ── */
function ScrollQuote({ text }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || done) return;
    if (displayed.length >= text.length) { setDone(true); return; }
    const id = setTimeout(() => setDisplayed(text.slice(0, displayed.length + 1)), 25);
    return () => clearTimeout(id);
  }, [visible, displayed, text, done]);

  return (
    <blockquote className="ces-slide-quote" ref={ref} aria-label={text}>
      <span className="ces-quote-sr">{text}</span>
      <span className="ces-quote-visible" aria-hidden="true">
        {visible ? displayed : ' '}
        {visible && !done && <span className="ces-quote-cursor" />}
      </span>
    </blockquote>
  );
}

/* ── EXIT INTENT POPUP ── */
function ExitIntentPopup({ onBook }) {
  const [show, setShow] = useState(false);
  const firedRef = useRef(false);

  useEffect(() => {
    function handleMouseLeave(e) {
      if (firedRef.current) return;
      if (e.clientY <= 0) {
        firedRef.current = true;
        setShow(true);
      }
    }
    const timer = setTimeout(() => {
      if (!firedRef.current) {
        firedRef.current = true;
        setShow(true);
      }
    }, 10000);
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => { document.removeEventListener('mouseleave', handleMouseLeave); clearTimeout(timer); };
  }, []);

  function close() { setShow(false); }
  function handleBook() { close(); onBook(); }

  if (!show) return null;

  return (
    <div className="ces-exit-overlay" onClick={close} role="dialog" aria-modal="true" aria-label="48-hour packaging scope guarantee">
      <div className="ces-exit-modal" onClick={e => e.stopPropagation()}>
        <button type="button" className="ces-exit-close" onClick={close} aria-label="Close">&times;</button>
        <div className="ces-exit-badge">Before you go</div>
        <h2>After our meeting, we&apos;ll send you a preliminary packaging scope and cost range <span className="o">within 48 hours.</span></h2>
        <p>No proposal required. No NDA needed. Just a straight answer on what it will take to get your product packaged and on shelf.</p>
        <button type="button" className="bt bo" style={{ marginTop: 28 }} onClick={handleBook}>Book Your CES Meeting &rarr;</button>
      </div>
    </div>
  );
}

export default function CESClient() {
  const countdown = useCountdown(CES_START);
  const [openFaq, setOpenFaq] = useState(null);
  const typewriter = useTypewriter('Hardware Brands');

  const scrollToBooking = useCallback(() => {
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const eventSchema = {
    "@context": "https://schema.org",
    "@type": "Event",
    "name": "Logic Agency at CES 2027 — Packaging & Supply Chain for Funded Hardware Brands",
    "description": "Meet Logic Agency at CES 2027. Fractional packaging and supply chain operations for funded hardware and consumer electronics brands. Book a 15-minute meeting to discuss your prototype-to-production timeline, retail-readiness gaps, and packaging scope.",
    "startDate": "2027-01-06T09:00:00-08:00",
    "endDate": "2027-01-09T18:00:00-08:00",
    "eventStatus": "https://schema.org/EventScheduled",
    "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
    "location": { "@type": "Place", "name": "Las Vegas Convention Center", "address": { "@type": "PostalAddress", "streetAddress": "3150 Paradise Road", "addressLocality": "Las Vegas", "addressRegion": "NV", "postalCode": "89109", "addressCountry": "US" } },
    "organizer": { "@type": "Organization", "name": "Logic Agency Inc.", "url": "https://www.logicagencyinc.com" },
    "performer": { "@type": "Person", "name": "Jordan Harper", "jobTitle": "Founder & CEO", "url": "https://www.logicagencyinc.com" },
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD", "url": "https://www.logicagencyinc.com/ces", "availability": "https://schema.org/InStock", "validFrom": "2026-11-24" },
    "image": "https://www.logicagencyinc.com/images/og-ces-2027.jpg",
    "url": "https://www.logicagencyinc.com/ces"
  };

  return (
    <>
      <link rel="stylesheet" href={CES_FONTS_URL} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }} />
      <Nav variant="guide" />
      <StickyCtaBar onBook={scrollToBooking} />

      {/* HERO */}
      <section className="ces-hero gd">
        <div className="ces-hero-bg">
          <Image src="/images/work/audio-enhancement/teacher-box-blue-bg.jpg" alt="" width={1200} height={630} priority style={{ position: 'absolute', top: 0, bottom: 0, right: '1%', width: '60%', height: '100%', objectFit: 'contain', objectPosition: '50% 50%', opacity: 0.35 }} aria-hidden="true" />
        </div>
        <div className="ces-hero-inner">
          <div className="ces-badge">CES 2027 &middot; Las Vegas &middot; Jan 6&ndash;9</div>
          <h1>
            Packaging &amp; Supply Chain<br />for Funded{' '}
            <span className="o ces-typewriter">
              {typewriter.started ? typewriter.displayed : 'Hardware Brands'}
              {typewriter.started && !typewriter.done && <span className="ces-cursor" />}
            </span>
          </h1>
          <p className="ces-lede">Before they power it on, they open the box. We make sure that box protects the product, sells the brand, and survives the supply chain.</p>

          {countdown.mounted && !countdown.passed && (
            <div className="ces-countdown">
              <div className="cd-unit"><span className="cd-num" suppressHydrationWarning>{countdown.days}</span><span className="cd-label">Days</span></div>
              <div className="cd-unit"><span className="cd-num" suppressHydrationWarning>{String(countdown.hours).padStart(2, '0')}</span><span className="cd-label">Hours</span></div>
              <div className="cd-unit"><span className="cd-num" suppressHydrationWarning>{String(countdown.minutes).padStart(2, '0')}</span><span className="cd-label">Min</span></div>
              <div className="cd-unit"><span className="cd-num" suppressHydrationWarning>{String(countdown.seconds).padStart(2, '0')}</span><span className="cd-label">Sec</span></div>
            </div>
          )}
          {!countdown.mounted && (
            <div className="ces-countdown">
              <div className="cd-unit"><span className="cd-num">&mdash;</span><span className="cd-label">Days</span></div>
              <div className="cd-unit"><span className="cd-num">&mdash;</span><span className="cd-label">Hours</span></div>
              <div className="cd-unit"><span className="cd-num">&mdash;</span><span className="cd-label">Min</span></div>
              <div className="cd-unit"><span className="cd-num">&mdash;</span><span className="cd-label">Sec</span></div>
            </div>
          )}

          <div className="ces-hero-ctas">
            <button type="button" className="bt bo" onClick={scrollToBooking}>Book a CES Meeting &rarr;</button>
            <a href="#work" className="bt bw">See Our Work &darr;</a>
          </div>
        </div>
      </section>

      {/* PRODUCT PHOTOGRAPHY REEL */}
      <ProductReel images={REEL_IMAGES} />

      {/* POSITIONING BAND */}
      <section className="ces-positioning" aria-label="What we do">
        <div className="ces-section-inner">
          <div className="ces-ey" style={{ color: 'var(--o)' }}>What we do</div>
          <h2 className="ces-pos-head">In the room, on the factory floor, <span className="o">accountable</span> for the outcome.</h2>
          <p className="ces-pos-sub"><strong style={{ color: 'var(--o)' }}>Design, supply chain and cost are one decision.</strong> Every choice changes what the factory builds, how the box ships and what each unit costs. We manage all three as one, so the packaging performs at the right price. <span style={{ color: 'var(--o)' }}>That is why brands trust Logic</span> with the outcome.</p>
        </div>
      </section>

      {/* SECTION HEADING — matches live site's proof section format */}
      <section id="work" className="ces-proof ces-proof-header gd">
        <div className="ces-section-inner">
          <div className="ces-ey" style={{ color: 'var(--o)' }}>Selected work</div>
          <h2 style={{ color: '#fff' }}>From prototype to <span className="o">production.</span></h2>
        </div>
      </section>

      {/* CASE STUDY SLIDES — compact, Bryan's design */}
      <section className="ces-slides gd">
        {CASE_SLIDES.map((cs, i) => (
          <div key={cs.slug} className={`ces-slide${i % 2 === 1 ? ' ces-slide-rv' : ''}`}>
            <div className="ces-slide-text">
              <div className="ces-slide-top">
                <div className="ces-proof-tag">{cs.tag}</div>
                <h3 className="ces-slide-name">{cs.name}</h3>
                <p className="ces-slide-sub">{cs.subtitle}</p>
                <a href={cs.link} className="ces-slide-cta">View case study <span aria-hidden="true">&rarr;</span></a>
              </div>
              {cs.quote && (
                <div className="ces-slide-quote-wrap">
                  <span className="ces-slide-quote-mark" aria-hidden="true">&ldquo;</span>
                  <ScrollQuote text={cs.quote} />
                </div>
              )}
            </div>
            <a href="https://www.logicagencyinc.com" className="ces-slide-img" target="_blank" rel="noopener noreferrer">
              <Image src={cs.img} alt={cs.imgAlt} width={820} height={760} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: cs.imgPosition }} priority={i === 0} />
              <div className="ces-slide-overlay">
                <p>{cs.headline} <span className="o">{cs.headlineAccent}</span>{cs.headlineSuffix || ''}</p>
              </div>
            </a>
          </div>
        ))}
      </section>

      {/* QUICK CARDS */}
      <section className="ces-proof gd">
        <div className="ces-section-inner">
          <div className="ces-proof-grid">
            {QUICK_CARDS.map(card => (
              <div key={card.name} className="ces-proof-card">
                <div className="ces-proof-img">
                  <Image src={card.img} alt={card.alt} width={600} height={400} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px 8px 0 0' }} />
                </div>
                <div className="ces-proof-body">
                  <div className="ces-proof-tag">{card.tag}</div>
                  <h3>{card.name}</h3>
                  <p>{card.line}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE HELP YOU GROW — areas of expertise */}
      <section className="ces-flow gd" style={{ backgroundColor: 'var(--ces-ink,#0d0c0b)', borderBottom: '1px solid var(--ces-line,#2c2824)' }}>
        <FadeIn>
          <div className="ces-section-inner">
            <div className="ces-ey" style={{ color: 'var(--o)' }}>How we help</div>
            <h2 style={{ color: 'var(--ces-fg,#f3efe9)' }}>We do these things so <span className="o">you can grow.</span></h2>
            <div className="ces-flow-grid">
              {EXPERTISE_AREAS.map(area => (
                <div key={area.num} className="ces-flow-step">
                  <span className="ces-flow-num">{area.num}</span>
                  <h3>{area.title}</h3>
                  <p>{area.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </section>

      {/* CALENDLY BOOKING */}
      <section id="book" className="ces-book gl">
        <div className="ces-section-inner" style={{ textAlign: 'center' }}>
          <div className="ces-ey">Book a meeting</div>
          <h2>We&apos;re walking the floor <span className="o">Jan 6&ndash;9.</span></h2>
          <p style={{ color: 'var(--gr)', maxWidth: 520, margin: '0 auto 40px' }}>Book 15 minutes and we&apos;ll come to you. Or schedule a post-CES call if the timing is better. If we&apos;re not the right fit, we&apos;ll say so.</p>

          <div className="calendly-inline-widget" data-url={`${CALENDLY_URL}?hide_gdpr_banner=1&background_color=f3f3f3&text_color=212121&primary_color=FF600A`} style={{ minWidth: 320, height: 700, margin: '0 auto', maxWidth: 680 }} />
          <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="afterInteractive" />
        </div>
      </section>

      {/* FAQ — below booking for SEO, doesn't interrupt conversion flow */}
      <section className="ces-faq gd" itemScope itemType="https://schema.org/FAQPage">
        <FadeIn>
          <div className="ces-section-inner">
            <div className="ces-ey" style={{ color: 'var(--o)' }}>Questions operators ask</div>
            <h2 style={{ color: '#fff' }}>Quick <span className="o">Answers</span></h2>
            <div className="ces-faq-list">
              {FAQS.map((faq, i) => (
                <div key={i} className={`ces-faq-item${openFaq === i ? ' open' : ''}`} itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
                  <button type="button" className="ces-faq-btn" onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}>
                    <span itemProp="name">{faq.q}</span>
                    <span className="ces-faq-toggle">{openFaq === i ? '−' : '+'}</span>
                  </button>
                  {openFaq === i && <div className="ces-faq-answer" itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer"><div itemProp="text">{faq.a}</div></div>}
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </section>

      <ExitIntentPopup onBook={scrollToBooking} />

      <FooterHome />
    </>
  );
}
