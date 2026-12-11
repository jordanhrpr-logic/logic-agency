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
  { src: '/images/work/audio-enhancement/teacher-box-blue-bg.jpg', alt: 'Audio Enhancement retail packaging' },
  { src: '/images/work/sleepme-chilipad-system.webp', alt: 'SleepMe Chilipad packaging system' },
  { src: '/images/work/epicutis/epicutis-kits-group-grey.jpg', alt: 'Epicutis packaging system' },
  { src: '/images/work/adidas-nemeziz-kit.webp', alt: 'Adidas Nemeziz influencer kit' },
  { src: '/images/work/teal-drones-hard-case.webp', alt: 'Teal Drones hard carry case' },
  { src: '/images/work/echo-water-retail-display.webp', alt: 'Echo Water backlit retail display — CES 2026' },
  { src: '/images/work/zeedog-airleash.webp', alt: 'Zee.Dog AirLeash holographic foil packaging' },
  { src: '/images/work/artilect-packaging.jpg', alt: 'Artilect engineered carton' },
  { src: '/images/work/ces-2027/teal-drones/case-06.jpg', alt: 'Teal Drones product and retail packaging' },
  { src: '/images/work/ces-2027/teal-drones/case-05.jpg', alt: 'Teal Drones packaging system' },
  { src: '/images/work/ces-2027/teal-drones/case-04.jpg', alt: 'Teal Drones packaging detail' },
  { src: '/images/work/ces-2027/teal-drones/case-03.jpg', alt: 'Teal Drones packaging presentation' },
  { src: '/images/work/ces-2027/futuremood/packaging.jpg', alt: 'Futuremood premium packaging system' },
  { src: '/images/work/ces-2027/lifefuels/links-kings.jpg', alt: 'Links & Kings octagonal presentation boxes' },
  { src: '/images/work/ces-2027/v-chocolates/advent-inside.webp', alt: 'V Chocolates advent packaging' },
  { src: '/images/work/audio-enhancement/updated-packaging-interior.jpg', alt: 'Audio Enhancement custom molded interior' },
  { src: '/images/work/sleepme-chilipad-open.webp', alt: 'SleepMe Chilipad dock packaging — open box' },
  { src: '/images/work/epicutis/epicutis-skincare-products.jpg', alt: 'Epicutis skincare products' },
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

const PRIMARY_CASES = [
  {
    slug: 'teal-drones',
    name: 'Teal Drones',
    tag: 'Consumer drones',
    img: '/images/work/ces-2027/teal-drones/case-06.jpg',
    alt: 'Teal Drones product and retail packaging presentation',
    summary: 'Custom hard carry case with precision-cut foam interior. Built to protect a high-value drone system through shipping and retail while delivering a premium unboxing moment.',
    link: '/work/teal-drones',
  },
  {
    slug: 'sleepme',
    name: 'SleepMe',
    tag: 'DTC sleep tech',
    img: '/images/work/sleepme-chilipad-system.webp',
    alt: 'SleepMe Chilipad packaging system — dock, remote, cleaner',
    summary: 'Complete redesign of the Chilipad packaging system. Heavy, oversized product shipping direct to consumer — protection first, then customer experience, uniform brand at delivery, and clear setup guides. Six components, each in its own box, opened in sequence.',
    link: null,
  },
  {
    slug: 'audio-enhancement',
    name: 'Audio Enhancement',
    tag: 'B2B classroom hardware',
    img: '/images/work/audio-enhancement/teacher-box-blue-bg.jpg',
    alt: 'Audio Enhancement teacher microphone retail packaging',
    summary: 'Audio Enhancement outgrew the factory behind their flagship classroom product. Logic stabilized quality, managed the transition to a manufacturing partner producing for global brands, and kept operations running throughout. Zero customer disruption during the move.',
    link: '/work/audio-enhancement',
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
    name: 'Echo Water',
    tag: 'CES retail displays',
    img: '/images/work/echo-water-ces-booth.webp',
    alt: 'Echo Water booth at CES 2026 — backlit retail displays',
    line: 'From concept render to CES 2026 booth, then deployed to retail. Backlit displays built for the show floor.',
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

      {/* PRIMARY CASE STUDIES */}
      <section id="work" className="ces-proof gd">
        <FadeIn>
          <div className="ces-section-inner">
            <div className="ces-ey" style={{ color: 'var(--o)' }}>Selected work</div>
            <h2 style={{ color: '#fff' }}>From prototype to <span className="o">production.</span></h2>
          </div>

          {/* Featured cards live OUTSIDE ces-section-inner so they can be truly full-width */}
          <div className="ces-featured-stack">
            {PRIMARY_CASES.map((cs, i) => (
              <div key={cs.slug} className={`ces-featured-card${i % 2 === 1 ? ' ces-featured-rv' : ''}`}>
                <div className="ces-featured-img">
                  <Image src={cs.img} alt={cs.alt} width={800} height={600} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="ces-featured-body">
                  <div className="ces-proof-tag">{cs.tag}</div>
                  <h3>{cs.name}</h3>
                  <p>{cs.summary}</p>
                  {cs.link && <a href={cs.link} className="ces-case-link">Read the full case study &rarr;</a>}
                </div>
              </div>
            ))}
          </div>

          {/* Quick cards stay in the constrained inner container */}
          <div className="ces-section-inner">
            <div className="ces-proof-grid" style={{ marginTop: 48 }}>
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
        </FadeIn>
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

      {/* POST-CES PROMISE */}
      <section className="ces-promise gd">
        <div className="ces-section-inner" style={{ textAlign: 'center' }}>
          <div className="ces-guarantee-box">
            <h2>After our meeting, we&apos;ll send you a preliminary packaging scope and cost range <span className="o">within 48 hours.</span></h2>
            <p>No proposal required. No NDA needed. Just a straight answer on what it will take to get your product packaged and on shelf.</p>
            <button type="button" className="bt bo" style={{ marginTop: 28 }} onClick={scrollToBooking}>Book Your CES Meeting &rarr;</button>
          </div>
        </div>
      </section>

      <FooterHome />
    </>
  );
}
