import Nav from '@/components/Nav';
import FooterHome from '@/components/FooterHome';
import CaseStudyFaqAccordion from '@/components/CaseStudyFaqAccordion';
import FadeIn from '@/components/FadeIn';
import Image from 'next/image';

const faqs = [
  {
    question: 'How far in advance should we start planning a CES booth?',
    answer: 'At minimum 13 weeks before the show for a custom display program. That covers display design, structural engineering, fabrication, shipping to the venue, and contingency for revisions. Simpler setups with stock fixtures can compress to 8 weeks, but anything with custom backlit displays, integrated video, or multi-format systems needs the full timeline.',
  },
  {
    question: 'Can a retail display designed for a trade show actually work in stores?',
    answer: 'Only if the trade show display is designed with retail constraints from the start. Floor-standing displays need to fit standard aisle widths. Counter units need to stay within planogram dimensions. Materials need to survive daily use, not just four days on a show floor. We design the hero version for the booth, then engineer scaled-down versions with retail-grade durability and cost targets.',
  },
  {
    question: 'How do you reduce product returns caused by confusing packaging?',
    answer: 'Start with the first thing the customer sees when they open the box. If the product looks used, damaged, or unclear, the return happens before they read a manual. We redesign the opening sequence: protective covers, visual seals that signal newness, and setup labels that answer the first three questions a customer will have. The goal is to eliminate confusion in the first 60 seconds.',
  },
  {
    question: 'What does a retail display program cost versus a one-off trade show booth?',
    answer: 'A one-off booth display can run $5,000 to $25,000 depending on size and complexity. A retail display program — where the trade show display is the flagship and you scale down into end caps, counters, and shelf units — costs more upfront but drops per-unit cost significantly at volume. We build the cost framework so your sales team can pitch retailers with real production budgets, not estimates.',
  },
  {
    question: 'Does Logic handle fabrication and shipping to the venue?',
    answer: 'Yes. We manage the full chain from design through fabrication, quality inspection, packing, and freight to the venue. For CES specifically, that includes coordinating with the Las Vegas Convention Center receiving schedule and union labor rules for installation.',
  },
];

const caseStudySchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "From a Confusing Unboxing to a Retail-Ready Display Program — Echo Water Case Study",
  "description": "How Logic helped a consumer-tech wellness brand fix its first impression, launch at CES 2026, and give its sales team a display system that scales from flagship to mass retail.",
  "author": {
    "@type": "Person",
    "name": "Jordan Harper",
    "jobTitle": "Founder & CEO",
    "url": "https://www.logicagencyinc.com"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Logic Agency Inc.",
    "url": "https://www.logicagencyinc.com"
  },
  "mainEntityOfPage": "https://www.logicagencyinc.com/work/echo-water",
  "datePublished": "2026-12-11",
  "dateModified": "2026-12-11",
  "keywords": ["CES booth display design", "retail display packaging", "trade show packaging", "product unboxing redesign", "retail POP display"]
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Logic Agency", "item": "https://www.logicagencyinc.com" },
    { "@type": "ListItem", "position": 2, "name": "Client Work", "item": "https://www.logicagencyinc.com/#results" },
    { "@type": "ListItem", "position": 3, "name": "Echo Water", "item": "https://www.logicagencyinc.com/work/echo-water" }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How far in advance should a brand start planning a CES booth display?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "At minimum 13 weeks for a custom display program covering design, structural engineering, fabrication, shipping, and contingency. Simpler setups with stock fixtures can compress to 8 weeks, but custom backlit displays or multi-format systems need the full timeline."
      }
    },
    {
      "@type": "Question",
      "name": "Can a retail display designed for a trade show work in actual stores?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, if the display is designed with retail constraints from the start. Floor displays must fit standard aisle widths, counter units must stay within planogram dimensions, and materials must survive daily use. Logic designs the hero version for the booth, then engineers scaled-down versions with retail-grade durability and cost targets."
      }
    },
    {
      "@type": "Question",
      "name": "How do you reduce product returns caused by confusing unboxing experiences?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Start with the first thing the customer sees when they open the box. If the product looks used, damaged, or unclear, the return happens before they read a manual. Redesign the opening sequence with protective covers, visual seals that signal newness, and setup labels that answer the first questions a customer will have."
      }
    },
    {
      "@type": "Question",
      "name": "What does a retail display program cost versus a one-off trade show booth?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A one-off booth display can run $5,000 to $25,000 depending on size and complexity. A retail display program — where the trade show display is the flagship and you scale down into end caps, counters, and shelf units — costs more upfront but drops per-unit cost significantly at volume. Logic builds the cost framework so the sales team can pitch retailers with real production budgets, not estimates."
      }
    },
    {
      "@type": "Question",
      "name": "Does Logic handle fabrication and shipping to the venue?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Logic manages the full chain from design through fabrication, quality inspection, packing, and freight to the venue. For CES specifically, that includes coordinating with the Las Vegas Convention Center receiving schedule and union labor rules for installation."
      }
    }
  ]
};

export const metadata = {
  title: 'Echo Water Case Study — CES Booth Display & Retail Packaging | Logic Agency',
  description: 'How Logic helped Echo Water fix a confusing unboxing, build a CES 2026 booth, and create a retail display system scaling from flagship to mass retail. 10+ retail partners across 4 countries.',
  keywords: 'CES booth display design, retail display packaging, trade show packaging, product unboxing redesign, retail POP display, consumer electronics packaging',
  alternates: {
    canonical: 'https://www.logicagencyinc.com/work/echo-water',
  },
  openGraph: {
    title: 'From a Confusing Unboxing to a Retail-Ready Display Program — Echo Water',
    description: 'How Logic fixed a wellness-tech brand\'s first impression, built its CES 2026 booth, and created a display system that scales from flagship to mass retail.',
    url: 'https://www.logicagencyinc.com/work/echo-water',
    type: 'article',
    publishedTime: '2026-12-11',
    authors: ['Jordan Harper'],
    images: [{ url: 'https://www.logicagencyinc.com/images/work/echo-water/display-family-studio.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Echo Water Case Study — CES Booth Display & Retail Packaging',
    description: 'How Logic fixed a confusing unboxing and built a retail display system from CES 2026 to 10+ retail partners.',
    images: ['https://www.logicagencyinc.com/images/work/echo-water/display-family-studio.jpg'],
  },
};

export default function EchoWaterCaseStudy() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          ...caseStudySchema,
          image: 'https://www.logicagencyinc.com/images/work/echo-water/display-family-studio.jpg',
          publisher: {
            ...caseStudySchema.publisher,
            logo: { '@type': 'ImageObject', url: 'https://www.logicagencyinc.com/images/og-homepage.jpg' },
          },
        }) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Nav variant="guide" />

      <section className="cs-hero">
        <div className="cs-hero-inner">
          <div className="breadcrumb"><a href="/">Logic Agency</a> &nbsp;/&nbsp; <a href="/#results">Work</a> &nbsp;/&nbsp; Echo Water</div>
          <div className="cs-eyebrow">Case Study &middot; Retail Display &amp; CES Launch</div>
          <h1>From a Confusing Unboxing to a <span>Retail-Ready Display Program</span></h1>
          <p className="cs-lede">How Logic helped a consumer-tech wellness brand fix its first impression, launch at CES 2026, and give its sales team a display system that scales from flagship to mass retail.</p>
          <div className="cs-meta">
            <div><strong>Jordan Harper</strong>, Logic Agency Inc.</div>
            <div className="cs-meta-pill">Retail Displays</div>
            <div className="cs-meta-pill">CES Launch</div>
            <div className="cs-meta-pill">Unboxing Redesign</div>
            <div>6 min read</div>
          </div>

          <div className="cs-hero-img cs-photo">
            <Image src="/images/work/echo-water/display-family-studio.jpg" alt="Echo Water full display family — backlit tower and wood shelf unit in studio" width={2400} height={1800} sizes="100vw" priority />
          </div>
        </div>
      </section>

      <FadeIn>
        <div className="stat-bar">
          <div className="stat-box">
            <div className="stat-num">10+</div>
            <div className="stat-label">Retail Partners</div>
            <div className="stat-note">Across 4 countries, up from one</div>
          </div>
          <div className="stat-box">
            <div className="stat-num">4</div>
            <div className="stat-label">Display Formats</div>
            <div className="stat-note">One system, flagship to shelf talker</div>
          </div>
          <div className="stat-box">
            <div className="stat-num">13</div>
            <div className="stat-label">Weeks to CES</div>
            <div className="stat-note">From kickoff to a finished booth</div>
          </div>
        </div>
      </FadeIn>

      <article>
        <div className="article-inner">

          <h2 id="the-problem-a-premium-product-that-looked-used-on-arrival">The Problem: A Premium Product That Looked Used on Arrival</h2>

          <p>Echo&apos;s Flask is a $299 smart hydrogen water bottle. Each one is water-tested at the factory to verify the electrolysis system works before it ships. That meant customers opened a premium product with water already inside &mdash; and assumed it was used.</p>

          <p>That drove returns and hurt reviews. The unboxing experience was undermining the product before customers ever used it.</p>

          <div className="callout">
            <p><strong>The packaging wasn&apos;t protecting the brand story.</strong> A $299 consumer-tech product needs to communicate quality, newness, and intention the moment the box opens. Water residue from factory testing communicated the opposite.</p>
          </div>

          <p>At the same time, Echo was carried by just one retailer. The team needed a retail-ready presentation to win bigger buyers at CES 2026 &mdash; not just a booth backdrop, but a display system that a sales rep could pitch to any tier of retailer with real production costs attached.</p>

          <div className="image-compare">
            <div>
              <Image src="/images/work/echo-water/ces-booth-displays.jpg" alt="Echo Water CES 2026 booth with backlit floor-standing displays" width={1600} height={1200} sizes="(max-width: 800px) 100vw, 50vw" />
              <span>CES 2026 Booth</span>
            </div>
            <div>
              <Image src="/images/work/echo-water/counter-pop-display.png" alt="Echo Water counter POP display render for retail deployment" width={1600} height={1200} sizes="(max-width: 800px) 100vw, 50vw" />
              <span>Counter Display (Retail)</span>
            </div>
          </div>
          <p className="img-caption">Left: The 6-ft backlit floor display at CES 2026. Right: The counter POP display designed for retail deployment.</p>

          <h2 id="what-logic-did-four-problems-one-system">What Logic Did: Four Problems, One System</h2>

          <FadeIn>
            <div className="step-list">
              <div className="step">
                <div className="step-n">1</div>
                <div>
                  <h4>Fix the First Five Minutes</h4>
                  <p>We redesigned the opening experience inside the existing box: a molded pulp cover with a blind-embossed seal, and a setup label that explains the water and walks customers through first use. The goal was to turn a moment of confusion into a moment of confidence &mdash; before the customer touches the product.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-n">2</div>
                <div>
                  <h4>Build the Hero Display</h4>
                  <p>We designed a 6-ft backlit cabinet with an integrated video screen, made to sell the technology at a glance. It works on a trade show floor and in a premium store. The display needed to explain hydrogen water to someone walking by in three seconds &mdash; the video screen and product staging handle that without a sales rep present.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-n">3</div>
                <div>
                  <h4>Own the CES Booth</h4>
                  <p>We planned the booth layout and traffic flow, specified matching counters and shelving, and managed fabricators to deliver everything to Las Vegas on schedule. CES has specific receiving windows, union labor requirements, and installation timelines &mdash; missing any of them means your booth isn&apos;t ready when doors open.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-n">4</div>
                <div>
                  <h4>Scale It Down for More Doors</h4>
                  <p>We extended the design into an end cap, a counter display and a shelf talker, with a production cost framework so Echo&apos;s sales team could pitch mass retailers with real budgets. The flagship display tells the story; the scaled versions make it economically viable at hundreds of doors.</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <h2 id="the-outcome-from-one-retailer-to-ten-plus">The Outcome: From One Retailer to Ten-Plus</h2>

          <p>The new unboxing reduced returns and lifted reviews. Echo launched three new products from a finished booth at CES 2026 and now sells through more than ten retail partners, with a display program ready for each tier of retailer.</p>

          <FadeIn>
            <div className="cs-quote">
              <p>&quot;We needed to look retail-ready at CES. Logic took us from concept to a finished booth in about three months.&quot;</p>
              <div className="cs-quote-attr"><span>Echo Water Leadership</span></div>
            </div>
          </FadeIn>

          <p>The display system Echo took to CES wasn&apos;t a one-off booth investment. It was the starting point for a retail program &mdash; each format designed to scale down in cost and complexity while maintaining the same visual identity. That&apos;s what turns a trade show into a sales tool.</p>

          <h3>Related Reading</h3>
          <div className="guide-links">
            <a href="/guides/packaging-sourcing" className="guide-link-card">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v4l3 3"></path></svg>
              <div>
                <h4>How to Source Packaging Without Getting Burned</h4>
                <p>Supplier qualification, landed cost modeling, and overseas sourcing math.</p>
              </div>
              <div className="guide-link-arrow">&rarr;</div>
            </a>
            <a href="/guides/retail-readiness" className="guide-link-card">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 7H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2z"></path><path d="M16 3H8a2 2 0 00-2 2v2h12V5a2 2 0 00-2-2z"></path></svg>
              <div>
                <h4>The Retail Readiness Bible</h4>
                <p>The compliance, packaging, and supply chain work required before a retail launch.</p>
              </div>
              <div className="guide-link-arrow">&rarr;</div>
            </a>
            <a href="/work/audio-enhancement" className="guide-link-card">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>
              <div>
                <h4>Audio Enhancement &mdash; Supplier Transition</h4>
                <p>How Logic managed a factory transition without disrupting product growth.</p>
              </div>
              <div className="guide-link-arrow">&rarr;</div>
            </a>
          </div>

          <CaseStudyFaqAccordion items={faqs} />

        </div>
      </article>

      <section className="sc wh" style={{ padding: '48px 40px' }}>
        <FadeIn>
          <div className="cs-gallery">
            <h3>Project Gallery</h3>
            <div className="cs-gallery-grid">
              <div className="cs-gallery-item">
                <Image src="/images/work/echo-water/display-family-studio.jpg" alt="Echo Water display family — backlit tower and wood shelf unit in studio" width={800} height={600} sizes="(max-width: 640px) 100vw, 33vw" />
                <span>Display Family</span>
              </div>
              <div className="cs-gallery-item">
                <Image src="/images/work/echo-water/ces-booth-displays.jpg" alt="Echo Water CES 2026 booth with backlit floor-standing displays" width={800} height={600} sizes="(max-width: 640px) 100vw, 33vw" />
                <span>CES 2026 Booth</span>
              </div>
              <div className="cs-gallery-item">
                <Image src="/images/work/echo-water/counter-pop-display.png" alt="Echo Water counter POP display render for retail deployment" width={800} height={600} sizes="(max-width: 640px) 100vw, 33vw" />
                <span>Counter POP Display</span>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="cta-band">
        <div className="cta-inner">
          <h2 id="launching-at-a-trade-show">Launching at a <span>trade show?</span></h2>
          <p>From unboxing redesign to a full retail display program, we help brands show up ready &mdash; on the show floor and in every store after it.</p>
          <div className="cta-btns">
            <a href="https://calendly.com/sean-logicagencyinc/30min" className="bt bo" target="_blank" rel="noopener noreferrer">Book a Call &rarr;</a>
            <a href="/guides/retail-readiness" className="bt bw">Retail Readiness Guide</a>
          </div>
          <span className="cta-sub">Logic Agency Inc. &middot; Supply Chain &amp; Packaging Ops on Monthly Retainer</span>
        </div>
      </section>

      <section className="related">
        <div className="related-inner">
          <h3>More Work</h3>
          <div className="related-links">
            <a href="/work/sleepme" className="related-link">
              <h4>SleepMe &mdash; Packaging System Design</h4>
              <p>Nine kit variations, one system, zero oversize fees for a DTC sleep-tech brand.</p>
            </a>
            <a href="/work/kale" className="related-link">
              <h4>Kale &mdash; Prototype to Production</h4>
              <p>From concept render to working hardware in investors&apos; hands in four weeks.</p>
            </a>
          </div>
        </div>
      </section>

      <FooterHome />
    </>
  );
}
