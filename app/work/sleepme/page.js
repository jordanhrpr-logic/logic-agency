import Nav from '@/components/Nav';
import FooterHome from '@/components/FooterHome';
import CaseStudyFaqAccordion from '@/components/CaseStudyFaqAccordion';
import FadeIn from '@/components/FadeIn';
import Image from 'next/image';

const faqs = [
  {
    question: 'How do you design a packaging system for a product with many components?',
    answer: 'We start with the full kit map — every component, its dimensions, its weight, and whether it ships alone as a replacement or only inside the master carton. From there we design a modular visual system: one brand language across every box, with structural variants sized to each component. The goal is a single opening experience that works whether the customer ordered one piece or the full set.',
  },
  {
    question: 'How do you keep kits under parcel oversize limits?',
    answer: 'Oversize surcharges are triggered by combined length plus girth exceeding the carrier threshold (typically 130 inches for UPS/FedEx). We engineer the master carton dimensions backward from that limit: choose the internal arrangement, simplify inner packaging to reduce dead space, and test both Single and multi-zone configurations against the measurement before tooling. It is cheaper to redesign the pack-out than to absorb per-shipment surcharges at scale.',
  },
  {
    question: 'What does a competitive packaging audit include?',
    answer: 'We purchase competitor products and document the full unboxing: materials, finishes, plastic use, insert strategy, printed collateral, setup guidance, and sustainability claims. We photograph every step, catalog costs where possible, and score the experience against the client\'s positioning goals. The output is a gap map showing where the brand can lead and where it needs to match expectations.',
  },
  {
    question: 'Can you handle packaging for products that also sell individual replacement parts?',
    answer: 'Yes. The modular approach means every component has its own box that works both inside the master carton and as a standalone shipment. We design a visual hierarchy so the master kit feels complete and curated, while each individual box still represents the brand when it arrives on its own.',
  },
  {
    question: 'How long does a full packaging system redesign take?',
    answer: 'For a multi-component system like SleepMe\'s, plan for 14 to 20 weeks from brief to golden samples. The timeline covers competitive benchmarking, structural design, illustration and print file development, sample rounds, master carton engineering, and pre-production approval. Complexity scales with the number of unique components and configurations, not just the number of SKUs.',
  },
];

const caseStudySchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Packaging That Feels Like a $3,000 Product — SleepMe Case Study",
  "description": "How Logic turned a sleep-tech brand's mix of mismatched boxes into one premium, ship-ready packaging system for every bed size.",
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
  "mainEntityOfPage": "https://www.logicagencyinc.com/work/sleepme",
  "datePublished": "2026-12-11",
  "dateModified": "2026-12-11",
  "keywords": ["sleep tech packaging", "packaging system design", "ChiliPad packaging", "DTC product packaging redesign", "multi-component packaging"]
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Logic Agency", "item": "https://www.logicagencyinc.com" },
    { "@type": "ListItem", "position": 2, "name": "Client Work", "item": "https://www.logicagencyinc.com/#results" },
    { "@type": "ListItem", "position": 3, "name": "SleepMe", "item": "https://www.logicagencyinc.com/work/sleepme" }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do you design packaging for a product with many components?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Start with the full kit map — every component, dimensions, weight, and whether it ships alone or only inside the master carton. Design a modular visual system with one brand language and structural variants sized to each component, so the experience works whether the customer ordered one piece or the full set."
      }
    },
    {
      "@type": "Question",
      "name": "How do you keep DTC kits under parcel oversize limits?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Engineer the master carton dimensions backward from the carrier's combined length-plus-girth threshold (typically 130 inches for UPS/FedEx). Choose the internal arrangement, simplify inner packaging to cut dead space, and test configurations against the measurement before tooling. It is cheaper to redesign the pack-out than to absorb per-shipment surcharges at scale."
      }
    },
    {
      "@type": "Question",
      "name": "What is a competitive packaging audit?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Purchase competitor products and document every step of the unboxing: materials, finishes, inserts, setup guidance, and sustainability claims. Score each against the client's positioning goals. The output is a gap map showing where the brand can lead and where it needs to match category expectations."
      }
    },
    {
      "@type": "Question",
      "name": "Can you handle packaging for products that also sell individual replacement parts?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. The modular approach means every component has its own box that works both inside the master carton and as a standalone shipment. The visual hierarchy ensures the master kit feels complete and curated, while each individual box still represents the brand when it arrives on its own."
      }
    },
    {
      "@type": "Question",
      "name": "How long does a full packaging system redesign take?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "For a multi-component system, plan for 14 to 20 weeks from brief to golden samples. The timeline covers competitive benchmarking, structural design, illustration and print file development, sample rounds, master carton engineering, and pre-production approval. Complexity scales with the number of unique components and configurations, not just the number of SKUs."
      }
    }
  ]
};

export const metadata = {
  title: 'SleepMe Case Study — Packaging System Design | Logic Agency Inc.',
  description: 'How Logic turned SleepMe\'s mix of mismatched boxes into one premium, ship-ready packaging system for every bed size — 9 kit variations, zero oversize fees.',
  keywords: 'sleep tech packaging, packaging system design, ChiliPad packaging, DTC product packaging redesign, multi-component packaging, pack-out optimization',
  alternates: {
    canonical: 'https://www.logicagencyinc.com/work/sleepme',
  },
  openGraph: {
    title: 'Packaging That Feels Like a $3,000 Product — SleepMe Case Study',
    description: 'How Logic turned a sleep-tech brand\'s mix of mismatched boxes into one premium, ship-ready packaging system for every bed size.',
    url: 'https://www.logicagencyinc.com/work/sleepme',
    type: 'article',
    publishedTime: '2026-12-11',
    authors: ['Jordan Harper'],
    images: [{ url: 'https://www.logicagencyinc.com/images/work/sleepme/boxes-flat-lay.jpeg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SleepMe Case Study — Packaging System Design',
    description: 'Nine kit variations, one system, zero oversize fees. How Logic redesigned SleepMe\'s full ChiliPad packaging line.',
    images: ['https://www.logicagencyinc.com/images/work/sleepme/boxes-flat-lay.jpeg'],
  },
};

export default function SleepMeCaseStudy() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          ...caseStudySchema,
          image: metadata.openGraph?.images?.[0]?.url || 'https://www.logicagencyinc.com/images/og-homepage.jpg',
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
          <div className="breadcrumb"><a href="/">Logic Agency</a> &nbsp;/&nbsp; <a href="/#results">Work</a> &nbsp;/&nbsp; SleepMe</div>
          <div className="cs-eyebrow">Case Study &middot; Packaging System Design</div>
          <h1>Packaging That Feels Like a <span>$3,000 Product</span></h1>
          <p className="cs-lede">How Logic turned a sleep-tech brand&apos;s mix of mismatched boxes into one premium, ship-ready packaging system for every bed size.</p>
          <div className="cs-meta">
            <div><strong>Jordan Harper</strong>, Logic Agency Inc.</div>
            <div className="cs-meta-pill">Packaging Design</div>
            <div className="cs-meta-pill">System Engineering</div>
            <div className="cs-meta-pill">DTC Fulfillment</div>
            <div>6 min read</div>
          </div>

          <div className="cs-hero-img cs-photo">
            <Image src="/images/work/sleepme/boxes-flat-lay.jpeg" alt="SleepMe ChiliPad packaging system — all component boxes with blue line illustrations on matte black" width={2400} height={1800} sizes="100vw" priority />
          </div>
        </div>
      </section>

      <FadeIn>
        <div className="stat-bar">
          <div className="stat-box">
            <div className="stat-num">9</div>
            <div className="stat-label">Kit Variations</div>
            <div className="stat-note">One modular system, every bed size</div>
          </div>
          <div className="stat-box">
            <div className="stat-num">2</div>
            <div className="stat-label">Master Carton Configs</div>
            <div className="stat-note">Single Set and Companion Set</div>
          </div>
          <div className="stat-box">
            <div className="stat-num">0</div>
            <div className="stat-label">Oversize Parcel Fees</div>
            <div className="stat-note">Every kit ships at standard rates</div>
          </div>
        </div>
      </FadeIn>

      <article>
        <div className="article-inner">

          <h2 id="the-problem-mismatched-boxes-at-a-premium-price">The Problem: Mismatched Boxes at a Premium Price Point</h2>

          <p>SleepMe&apos;s ChiliPad system includes a cover, dock, remote, hydrolayer, hose and cleaning kit. Each part arrived in packaging that looked like it came from a different company. At a price point where customers expect an experience on par with tech-forward competitors like Eight Sleep, that inconsistency was costing the brand credibility at the moment it mattered most &mdash; the first five minutes after delivery.</p>

          <div className="callout">
            <p><strong>Every part also had to stay individually packed for replacements, and the full kit had to ship without oversize fees.</strong> That is two constraints pulling in opposite directions: premium individual presentation vs. compact master carton dimensions that stay under carrier surcharge thresholds.</p>
          </div>

          <p>The question wasn&apos;t whether SleepMe needed better packaging. It was whether a single system could satisfy all of it &mdash; premium feel, component modularity, replacement-ready individual boxes, and parcel-rate-friendly master cartons &mdash; without multiplying SKUs or exploding costs.</p>

          <div className="image-compare">
            <div>
              <Image src="/images/work/sleepme/boxes-stacked.jpeg" alt="SleepMe packaging — stacked unboxing sequence showing all component boxes" width={1600} height={1200} sizes="(max-width: 800px) 100vw, 50vw" />
              <span>Stacked Unboxing Sequence</span>
            </div>
            <div>
              <Image src="/images/work/sleepme/boxes-lifestyle.jpeg" alt="SleepMe full ChiliPad kit spread on a bed — lifestyle product photography" width={1600} height={1200} sizes="(max-width: 800px) 100vw, 50vw" />
              <span>Full Kit &mdash; Lifestyle</span>
            </div>
          </div>
          <p className="img-caption">Left: stacked component boxes showing the unified visual system. Right: full kit spread for a Single Set configuration.</p>

          <h2 id="what-logic-did-one-system-many-configurations">What Logic Did: One System, Many Configurations</h2>

          <p>Logic handled this as a system design problem, not a box design problem. Each decision had to work across nine kit variations and two master carton configurations without creating separate packaging lines.</p>

          <FadeIn>
            <div className="step-list">
              <div className="step">
                <div className="step-n">1</div>
                <div>
                  <h4>Benchmark the Category</h4>
                  <p>We audited competitors&apos; unboxing experiences, from branding to plastic use to setup guidance, to define where SleepMe could lead. The audit covered Eight Sleep, Ooler, and several DTC wellness brands to establish both the floor and the ceiling for what a sleep-tech customer expects when they open the box.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-n">2</div>
                <div>
                  <h4>Design One Family</h4>
                  <p>We created a consistent visual system across every component box, with custom product illustrations and clear setup drawings. Matte black exterior, blue line art identifying contents, and a typographic hierarchy that works whether the box is the size of a remote control or a full-size cover. One brand language, applied modularly.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-n">3</div>
                <div>
                  <h4>Engineer the Pack-Out</h4>
                  <p>We built two master carton configurations: a Single Set, and a Companion Set that pairs with it for two-zone beds. Both are sized to stay under parcel oversize limits. We simplified inner packaging to cut carton dimensions further &mdash; the goal was maximum protection at minimum combined length-plus-girth, so every configuration ships at standard parcel rates.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-n">4</div>
                <div>
                  <h4>Guide the First Night</h4>
                  <p>We designed quick start guides, dock and remote pamphlets and hangtags, so setup feels as premium as the product. Each printed piece follows the same visual system and anticipates the questions a customer asks during first use &mdash; not a manual they file and forget.</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <h2 id="the-outcome-cohesive-premium-every-bed-size">The Outcome: Cohesive, Premium, Every Bed Size</h2>

          <p>SleepMe now ships a cohesive, premium unboxing across its full product line and every bed size, with fewer, smaller cartons and setup guidance built into the box.</p>

          <FadeIn>
            <div className="cs-quote">
              <p>&quot;Our packaging finally feels like the product inside it. Customers open one cohesive system, whatever bed size they buy.&quot;</p>
              <div className="cs-quote-attr"><span>SleepMe</span> &mdash; Founder</div>
            </div>
          </FadeIn>

          <p>The modular approach means SleepMe can add SKUs or kit configurations without redesigning the packaging system. Each new component gets a box that follows the established visual language and slots into the existing master carton engineering. That is the difference between a packaging project and a packaging program.</p>

          <h2 id="why-system-design-matters-for-dtc-products">Why System Design Matters for DTC Products</h2>

          <p>Most packaging redesigns focus on a single hero box. For multi-component DTC products, the real problem is the system: how every piece works together in the master carton, how individual replacements represent the brand, how illustrations reduce support tickets, and how dimensions affect shipping costs at every volume tier.</p>

          <p>Brands that solve the box without solving the system end up with premium packaging that doesn&apos;t fit the carton, or cartons that fit the carrier limits but deliver an incoherent opening experience. Logic designs both as one decision.</p>

          <FadeIn>
            <h3>Services Delivered</h3>
            <div className="guide-links">
              <div className="guide-link-card" style={{ cursor: 'default' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><path d="M8 12l3 3 5-5"></path></svg>
                <div>
                  <h4>Competitive packaging audit</h4>
                  <p>Category benchmark across sleep-tech competitors.</p>
                </div>
              </div>
              <div className="guide-link-card" style={{ cursor: 'default' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="M9 3v18M3 9h18"></path></svg>
                <div>
                  <h4>Packaging system design</h4>
                  <p>One modular visual system across 9 kit variations.</p>
                </div>
              </div>
              <div className="guide-link-card" style={{ cursor: 'default' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>
                <div>
                  <h4>Structural engineering &amp; pack-out optimization</h4>
                  <p>Master carton configs under oversize thresholds.</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <h3>Related Reading</h3>
          <div className="guide-links">
            <a href="/guides/packaging-system-that-scales" className="guide-link-card">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v4l3 3"></path></svg>
              <div>
                <h4>Building a Packaging System That Scales</h4>
                <p>When to invest in a system vs. a one-off box design.</p>
              </div>
              <div className="guide-link-arrow">&rarr;</div>
            </a>
            <a href="/guides/packaging-cost-reduction" className="guide-link-card">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>
              <div>
                <h4>Packaging Cost Reduction Without Sacrificing Brand</h4>
                <p>Where packaging margin leaks and how brands typically save 15&ndash;30%.</p>
              </div>
              <div className="guide-link-arrow">&rarr;</div>
            </a>
            <a href="/guides/packaging-sourcing" className="guide-link-card">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 7H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2z"></path><path d="M16 3H8a2 2 0 00-2 2v2h12V5a2 2 0 00-2-2z"></path></svg>
              <div>
                <h4>How to Source Packaging Without Getting Burned</h4>
                <p>Supplier qualification, landed cost modeling, and overseas sourcing math.</p>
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
                <Image src="/images/work/sleepme/boxes-flat-lay.jpeg" alt="SleepMe ChiliPad packaging system — all component boxes with blue line illustrations on matte black" width={800} height={600} sizes="(max-width: 640px) 100vw, 33vw" />
                <span>Full System &mdash; Flat Lay</span>
              </div>
              <div className="cs-gallery-item">
                <Image src="/images/work/sleepme/boxes-stacked.jpeg" alt="SleepMe packaging — stacked unboxing sequence showing all component boxes" width={800} height={600} sizes="(max-width: 640px) 100vw, 33vw" />
                <span>Stacked Unboxing Sequence</span>
              </div>
              <div className="cs-gallery-item">
                <Image src="/images/work/sleepme/boxes-lifestyle.jpeg" alt="SleepMe full ChiliPad kit spread on a bed — lifestyle photography" width={800} height={600} sizes="(max-width: 640px) 100vw, 33vw" />
                <span>Lifestyle &mdash; Full Kit</span>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="cta-band">
        <div className="cta-inner">
          <h2 id="ready-to-unify-your-packaging">Ready to unify <span>your packaging?</span></h2>
          <p>Most brands discover the system problem after their third or fourth component ships in a box that doesn&apos;t match. We help you design the system before the inconsistency compounds.</p>
          <div className="cta-btns">
            <a href="https://calendly.com/sean-logicagencyinc/30min" className="bt bo" target="_blank" rel="noopener noreferrer">Book a Call &rarr;</a>
            <a href="/guides/packaging-system-that-scales" className="bt bw">Scaling Guide</a>
          </div>
          <span className="cta-sub">Logic Agency Inc. &middot; Supply Chain &amp; Packaging Ops on Monthly Retainer</span>
        </div>
      </section>

      <section className="related">
        <div className="related-inner">
          <h3>More Work</h3>
          <div className="related-links">
            <a href="/work/echo-water" className="related-link">
              <h4>Echo Water &mdash; CES Launch &amp; Retail Display Program</h4>
              <p>From a confusing unboxing to a retail-ready display program across 10+ retail partners in 4 countries.</p>
            </a>
            <a href="/work/kale" className="related-link">
              <h4>Kale &mdash; Prototype to Production</h4>
              <p>Turning a concept render into hardware families can hold. From investor prototype to beta units in weeks.</p>
            </a>
          </div>
        </div>
      </section>

      <FooterHome />
    </>
  );
}
