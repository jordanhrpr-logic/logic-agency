import Nav from '@/components/Nav';
import FooterHome from '@/components/FooterHome';
import GuideFaqAccordion from '@/components/GuideFaqAccordion';
import FadeIn from '@/components/FadeIn';
import Image from 'next/image';
import BlogStickyToc from '@/components/BlogStickyToc';

const faqs = [
  { question: 'How long does prototype packaging take from brief to golden sample?', answer: 'Plan for 4-8 weeks depending on complexity. Simple folding cartons with stock tooling can be faster. Custom molded inserts, rigid boxes with multi-step finishes, or structural designs requiring new tooling push toward 8-12 weeks. The key variable is usually tooling lead time, not design iteration.' },
  { question: 'What is the minimum order quantity for prototype packaging?', answer: 'It depends on the format. Domestic folding cartons start at 500-1,000 units. Rigid boxes start at 300-500. Molded pulp inserts start at 1,000-3,000. International suppliers typically require higher MOQs (5,000-10,000+) but at lower per-unit cost. For true prototypes — 10-50 units — expect to pay 5-10x the production per-unit price for short-run digital or hand-assembled samples.' },
  { question: 'Should we prototype packaging in the US or China?', answer: 'US for speed and iteration. You can get CNC or digitally printed samples in days and visit the shop in person. China for cost at higher quantities and production-representative samples. Many hardware startups run both paths in parallel to compare cost, quality, and timeline with real data before committing.' },
  { question: 'When should a hardware startup transition from prototype to production packaging?', answer: 'After funding is secured and the product design is locked for manufacturing. The packaging transition typically happens 4-6 months before the target ship date. Production tooling takes 6-10 weeks, and you need time for sample approval, pilot runs, and any revisions.' },
  { question: 'What is the biggest packaging mistake hardware startups make?', answer: 'Waiting until after the product is designed to think about packaging. The product dimensions, weight, component layout, and shipping configuration all affect packaging cost and timeline. A product that is 1 inch too wide for a standard shipping box adds $2-5 per unit in oversize surcharges across every shipment.' },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Prototype Packaging: What Hardware Brands Need to Know Before the First Run",
  "description": "The packaging decisions hardware startups face between working prototype and first shipment. Materials, MOQs, timelines, common mistakes, and when to start.",
  "author": { "@type": "Person", "name": "Jordan Harper", "jobTitle": "Founder & CEO", "url": "https://www.logicagencyinc.com" },
  "publisher": { "@type": "Organization", "name": "Logic Agency Inc.", "url": "https://www.logicagencyinc.com" },
  "mainEntityOfPage": "https://www.logicagencyinc.com/blog/prototype-packaging",
  "datePublished": "2026-12-14",
  "dateModified": "2026-12-14",
  "keywords": ["prototype packaging", "hardware startup packaging", "first production run packaging", "packaging MOQ", "packaging timeline"]
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Logic Agency", "item": "https://www.logicagencyinc.com" },
    { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.logicagencyinc.com/blog" },
    { "@type": "ListItem", "position": 3, "name": "Prototype Packaging for Hardware Brands", "item": "https://www.logicagencyinc.com/blog/prototype-packaging" }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } }))
};

export const metadata = {
  title: 'Prototype Packaging: What Hardware Brands Need Before the First Run',
  description: 'The packaging decisions hardware startups face between working prototype and first shipment. Materials, MOQs, timelines, and the mistakes that add $10K+ to first runs.',
  keywords: 'prototype packaging, hardware startup packaging, first production run packaging, packaging MOQ, packaging for startups, packaging timeline hardware, product packaging prototype',
  alternates: { canonical: 'https://www.logicagencyinc.com/blog/prototype-packaging' },
  openGraph: {
    title: 'Prototype Packaging: What Hardware Brands Need Before the First Run',
    description: 'Materials, MOQs, timelines, and the mistakes that add $10K+ to your first packaging run.',
    url: 'https://www.logicagencyinc.com/blog/prototype-packaging',
    type: 'article',
    publishedTime: '2026-12-14',
    authors: ['Jordan Harper'],
    images: [{ url: 'https://www.logicagencyinc.com/images/work/kale/cad-prototypes-exploded.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prototype Packaging: What Hardware Brands Need Before the First Run',
    description: 'Materials, MOQs, timelines, and the mistakes that add $10K+ to your first packaging run.',
    images: ['https://www.logicagencyinc.com/images/work/kale/cad-prototypes-exploded.jpg'],
  },
};

const tocSections = [
  { id: 'why-prototype-packaging-is-different', label: 'Why Prototype Packaging Is Different' },
  { id: 'when-to-start', label: 'When to Start' },
  { id: 'materials-and-formats', label: 'Materials and Formats' },
  { id: 'moq-reality', label: 'MOQ Reality at Low Volumes' },
  { id: 'common-mistakes', label: 'Six Costly Mistakes' },
  { id: 'us-vs-china', label: 'US vs. China Sourcing' },
  { id: 'how-logic-helps', label: 'How Logic Helps' },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ ...articleSchema, image: 'https://www.logicagencyinc.com/images/work/kale/cad-prototypes-exploded.jpg', publisher: { ...articleSchema.publisher, logo: { '@type': 'ImageObject', url: 'https://www.logicagencyinc.com/images/og-homepage.jpg' } } }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Nav variant="guide" />

      <section className="b-hero gd">
        <div className="b-hero-inner">
          <div className="breadcrumb"><a href="/">Logic Agency</a> &nbsp;/&nbsp; <a href="/blog">Blog</a></div>
          <span className="b-tag">Hardware Operations</span>
          <h1>Prototype Packaging: What Hardware Brands Need to Know Before the First Run</h1>
          <p className="b-lede">You have a working prototype. Investors are in. The product is real. Now you need boxes. The packaging decisions you make in the next 60 days will determine whether your first shipment arrives on time, on budget, and without 30% of units crushed in transit. Here is what most hardware founders learn the hard way.</p>
          <div className="b-meta">
            <span><strong>Jordan Harper, Logic Agency Inc.</strong></span>
            <span>Dec 2026</span>
            <span>11 min read</span>
          </div>
        </div>
      </section>

      <div className="b-feat">
        <Image src="/images/work/kale/cad-prototypes-exploded.jpg" alt="Kale device CAD and prototype packaging by Logic Agency" className="b-feat-img" width={1200} height={630} sizes="100vw" priority />
      </div>

      <article className="article-with-sticky-toc gl">
        <BlogStickyToc sections={tocSections} />
        <div className="article-inner">

          <div className="b-takeaways">
            <p>Key Takeaways</p>
            <ul>
              <li>Start packaging design when the product form factor is locked &mdash; not after tooling is complete.</li>
              <li>Prototype packaging costs 5&ndash;10x production per-unit price. Budget $3,000&ndash;$8,000 for the first sample round.</li>
              <li>US prototyping is faster for iteration (days). China prototyping is cheaper at volume (weeks).</li>
              <li>The biggest cost mistake: designing a product 1 inch too wide for standard shipping, adding $2&ndash;5 per unit in oversize surcharges forever.</li>
              <li>Plan 4&ndash;8 weeks from packaging brief to golden sample. Add 6&ndash;10 weeks for production tooling after approval.</li>
            </ul>
          </div>

          <h2 id="why-prototype-packaging-is-different">Why Prototype Packaging Is Different From Production Packaging</h2>

          <p>Prototype packaging serves a different job than production packaging. A prototype package needs to protect the product, present the brand, and survive a demo day. It does not need to be built on production tooling, hit retail compliance specs, or run on a packaging line at 200 units per hour.</p>

          <p>This distinction matters because founders who skip straight to production tooling before the product design is locked waste $15,000&ndash;$40,000 on molds that need to be re-cut when the product changes. And the product almost always changes.</p>

          <p>The right sequence: investor-ready prototype packaging first. Production-grade packaging second. The two have different requirements, different timelines, and different budgets.</p>

          <div className="callout">
            <p><strong>Proof point:</strong> When Logic worked with <a href="/work/kale">Kale</a>, a venture-backed kids computer startup, we went from concept CAD to 90 painted, working prototype cases across two production runs in roughly four weeks. The prototype packaging was designed to survive investor demos and beta testing &mdash; not mass production. Production tooling came later, after the form factor was locked.</p>
          </div>

          <h2 id="when-to-start">When to Start Thinking About Packaging</h2>

          <p>Earlier than you think. The ideal time is when the product form factor is locked but tooling has not started. That gives packaging engineering 8&ndash;12 weeks of runway to work in parallel with production tooling rather than waiting for it.</p>

          <p>Here is the timeline most funded hardware brands follow:</p>

          <div className="audit-step"><div className="audit-n">1</div><div><h4>Months 1&ndash;2: Product design locks</h4><p>Final dimensions, weight, component layout, and material are set. This is when packaging engineering should start. The product team provides a 3D CAD file, BOM, and target retail price. Packaging design cannot start without confirmed product dimensions &mdash; and changing them later invalidates everything downstream.</p></div></div>

          <div className="audit-step"><div className="audit-n">2</div><div><h4>Months 2&ndash;3: Prototype packaging</h4><p>Structural design, material selection, and first samples. For investor demos and beta units, this means CNC-cut or digitally printed short runs of 10&ndash;100 units. Quality needs to be high enough to present, not production-perfect. Budget $3,000&ndash;$8,000 for the sample round.</p></div></div>

          <div className="audit-step"><div className="audit-n">3</div><div><h4>Months 3&ndash;5: Production tooling</h4><p>Die cutting tools, injection molds, or thermoform tooling for the production format. Lead time is 6&ndash;10 weeks depending on complexity. This runs in parallel with product tooling. The packaging BOM is finalized here &mdash; material, finish, insert, and assembly method.</p></div></div>

          <div className="audit-step"><div className="audit-n">4</div><div><h4>Months 5&ndash;6: Pilot run and golden sample</h4><p>First production packaging run of 500&ndash;2,000 units. QC the pilot before committing to the full order. The golden sample &mdash; the approved reference unit &mdash; becomes the standard every future run is measured against.</p></div></div>

          <h2 id="materials-and-formats">Materials and Format Decisions</h2>

          <p>The packaging format determines cost, timeline, and minimum order quantity. Here are the options hardware startups actually choose between:</p>

          <FadeIn>
          <div className="ba-table">
          <table>
            <thead><tr><th>Format</th><th>Best For</th><th>MOQ (Domestic)</th><th>Unit Cost Range</th><th>Tooling Cost</th></tr></thead>
            <tbody>
              <tr><td>Folding carton (SBS/kraft)</td><td>Most consumer electronics</td><td>500&ndash;1,000</td><td>$0.80&ndash;$3.00</td><td>$500&ndash;$2,000</td></tr>
              <tr><td>Rigid box (set-up box)</td><td>Premium unboxing</td><td>300&ndash;500</td><td>$3.00&ndash;$12.00</td><td>$1,000&ndash;$3,000</td></tr>
              <tr><td>Corrugated mailer</td><td>DTC shipping</td><td>500&ndash;1,000</td><td>$0.50&ndash;$2.00</td><td>$300&ndash;$1,000</td></tr>
              <tr><td>Molded pulp insert</td><td>Sustainable protection</td><td>1,000&ndash;3,000</td><td>$0.40&ndash;$1.50</td><td>$3,000&ndash;$8,000</td></tr>
              <tr><td>Thermoformed tray</td><td>Multi-component kitting</td><td>1,000&ndash;2,000</td><td>$0.30&ndash;$1.00</td><td>$2,000&ndash;$6,000</td></tr>
              <tr><td>EVA/foam insert</td><td>Heavy or fragile products</td><td>100&ndash;500</td><td>$1.00&ndash;$5.00</td><td>$500&ndash;$2,000</td></tr>
            </tbody>
          </table>
          </div>
          </FadeIn>

          <p>The format decision is not just about aesthetics. It determines your COGS, your shipping cost (DIM weight), your assembly time, and whether the package survives the carrier network. A rigid box that looks premium but adds 40% to DIM weight costs more in shipping over the product&apos;s lifetime than the box itself.</p>

          <h2 id="moq-reality">MOQ Reality at Low Volumes</h2>

          <p>Hardware startups face a catch-22: you need packaging to ship product, but you do not have the volume to justify production tooling. Here is how to navigate it:</p>

          <FadeIn>
          <div className="cd-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            <div className="cd-card" style={{ borderTop: '3px solid var(--o)' }}>
              <div className="cd-num" style={{ fontSize: '20px', letterSpacing: '-1px' }}>10&ndash;50</div>
              <h3 style={{ fontSize: '13px', marginBottom: '8px' }}>Investor Samples &amp; Beta</h3>
              <p>Digitally printed folding cartons or hand-assembled rigid boxes. No tooling required.</p>
              <div style={{ marginTop: '12px', padding: '12px', background: 'var(--ow)', borderRadius: '8px' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--gr)', marginBottom: '6px' }}>Economics</div>
                <div style={{ fontSize: '14px', color: 'var(--bk)' }}><strong style={{ color: 'var(--o)' }}>$10&ndash;$30</strong> per unit</div>
                <div style={{ fontSize: '14px', color: 'var(--bk)' }}><strong>$500&ndash;$1,500</strong> total spend</div>
                <div style={{ fontSize: '12px', color: 'var(--gr)', marginTop: '4px' }}>5&ndash;10 business days domestic</div>
              </div>
            </div>
            <div className="cd-card" style={{ borderTop: '3px solid var(--o)' }}>
              <div className="cd-num" style={{ fontSize: '20px', letterSpacing: '-1px' }}>100&ndash;500</div>
              <h3 style={{ fontSize: '13px', marginBottom: '8px' }}>Crowdfunding &amp; Early Sales</h3>
              <p>Domestic short-run production. Quality is production-grade but per-unit cost is 2&ndash;3x higher than at 5,000 units.</p>
              <div style={{ marginTop: '12px', padding: '12px', background: 'var(--ow)', borderRadius: '8px' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--gr)', marginBottom: '6px' }}>Economics</div>
                <div style={{ fontSize: '14px', color: 'var(--bk)' }}><strong style={{ color: 'var(--o)' }}>2&ndash;3x</strong> production per-unit cost</div>
                <div style={{ fontSize: '14px', color: 'var(--bk)' }}><strong>$2,000&ndash;$5,000</strong> total incl. setup</div>
                <div style={{ fontSize: '12px', color: 'var(--gr)', marginTop: '4px' }}>Setup fees amortized over run</div>
              </div>
            </div>
            <div className="cd-card" style={{ borderTop: '3px solid var(--o)' }}>
              <div className="cd-num" style={{ fontSize: '20px', letterSpacing: '-1px' }}>1K&ndash;5K</div>
              <h3 style={{ fontSize: '13px', marginBottom: '8px' }}>First Retail Order / Series&nbsp;A</h3>
              <p>Production tooling makes sense here. Die-cutting tools and molds pay for themselves. International sourcing viable at the upper end.</p>
              <div style={{ marginTop: '12px', padding: '12px', background: 'var(--ow)', borderRadius: '8px' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--gr)', marginBottom: '6px' }}>Economics</div>
                <div style={{ fontSize: '14px', color: 'var(--bk)' }}><strong style={{ color: 'var(--o)' }}>$0.30&ndash;$12</strong> per unit (format-dependent)</div>
                <div style={{ fontSize: '14px', color: 'var(--bk)' }}><strong>$500&ndash;$8,000</strong> tooling investment</div>
                <div style={{ fontSize: '12px', color: 'var(--gr)', marginTop: '4px' }}>See format table above for ranges</div>
              </div>
            </div>
          </div>
          </FadeIn>

          <div className="callout">
            <p><strong>The MOQ trap:</strong> Some suppliers quote artificially low MOQs to win the order, then deliver poor quality or miss lead times. If a supplier says they can do 200 rigid boxes at $4 each, ask who else they produce for at that volume. If the answer is nobody, the quote is not real.</p>
          </div>

          <h2 id="common-mistakes">Six Mistakes That Add $10K+ to First Runs</h2>

          <FadeIn>
          <div className="cd-grid">
            <div className="cd-card"><div className="cd-num">1</div><h3>Designing packaging before the product is locked</h3><p>Every product dimension change cascades into the packaging: insert shape, box size, DIM weight, pallet configuration. One product revision can invalidate $5,000&ndash;$15,000 in packaging tooling.</p></div>
            <div className="cd-card"><div className="cd-num">2</div><h3>Ignoring DIM weight until the first invoice</h3><p>Carriers charge by DIM weight, not actual weight. A box that is 1 inch too tall in every dimension adds $2&ndash;$5 per shipment in oversize surcharges. Over 10,000 units, that is $20,000&ndash;$50,000.</p></div>
            <div className="cd-card"><div className="cd-num">3</div><h3>Specifying premium finishes at prototype volumes</h3><p>Foil stamping, embossing, spot UV, and soft-touch coating all require setup charges that only make sense at scale. At 500 units, a foil stamp adds $3&ndash;$5 per unit. At 10,000 units, it adds $0.15&ndash;$0.30.</p></div>
            <div className="cd-card"><div className="cd-num">4</div><h3>Skipping drop testing</h3><p>If the product breaks in the box during shipping, every return costs $15&ndash;$40 in reverse logistics plus the replacement unit. A $500 drop test up front prevents this. ISTA 2A or 3A is the standard for parcel shipments.</p></div>
            <div className="cd-card"><div className="cd-num">5</div><h3>Ordering production tooling from an overseas supplier without samples</h3><p>Saving $1,000 on tooling by going overseas without a sample round risks a $10,000 re-cut if the first production run does not match the design intent. Always approve a golden sample before committing to a full order.</p></div>
            <div className="cd-card"><div className="cd-num">6</div><h3>Not planning for multi-channel from day one</h3><p>A package designed only for DTC will fail Amazon SIOC testing and retail compliance. Building in dual-channel capability from the start costs $500&ndash;$1,000 more. Retrofitting it later costs $5,000&ndash;$15,000 in redesign and new tooling.</p></div>
          </div>
          </FadeIn>

          <h2 id="us-vs-china">US vs. China Prototype Sourcing</h2>

          <p>Both paths have trade-offs. The right choice depends on timeline, volume, and how close your product design is to final.</p>

          <FadeIn>
          <div className="ba-table">
          <table>
            <thead><tr><th>Factor</th><th>US Prototyping</th><th>China Prototyping</th></tr></thead>
            <tbody>
              <tr><td>Speed</td><td>CNC/3D-printed in 3&ndash;5 days. Full samples in 1&ndash;2 weeks.</td><td>Samples in 2&ndash;4 weeks. Add 1&ndash;2 weeks shipping.</td></tr>
              <tr><td>Cost</td><td>2&ndash;3x higher per-unit at low volumes</td><td>Lower per-unit, but higher freight and communication overhead</td></tr>
              <tr><td>Iteration</td><td>Visit the shop in person. Same-day feedback.</td><td>Communication lag. Time zone offset. Revisions take longer.</td></tr>
              <tr><td>Production fidelity</td><td>Close to production but different tooling</td><td>Closer to actual production tooling and processes</td></tr>
              <tr><td>Best for</td><td>Fast iteration, investor demos, design validation</td><td>Production-representative samples, cost validation at volume</td></tr>
            </tbody>
          </table>
          </div>
          </FadeIn>

          <p>The most effective approach for funded startups: prototype in the US for speed, then get production samples from the factory that will actually make the final product. This gives you the best of both &mdash; fast iteration and production-accurate validation.</p>

          <h2 id="how-logic-helps">How Logic Approaches Prototype Packaging</h2>

          <p>Logic works with funded hardware brands from the first packaging brief through production. The process:</p>

          <ul>
            <li><strong>Competitive benchmarking.</strong> We buy and document competitor products to understand category expectations for materials, finish, and unboxing experience.</li>
            <li><strong>Structural design.</strong> CAD-based packaging engineering that accounts for product dimensions, protection requirements, DIM weight targets, and multi-channel compatibility.</li>
            <li><strong>Parallel path sourcing.</strong> US samples for speed, international quotes for production cost. Real data to compare before committing.</li>
            <li><strong>DFM review.</strong> Every design is reviewed against manufacturing constraints before tooling. See our <a href="/blog/dfm-packaging-checklist">DFM checklist</a> for what this covers.</li>
            <li><strong>Golden sample QC.</strong> 100% inspection on pilot runs. The golden sample becomes the reference standard for all future production.</li>
          </ul>

          <p>The goal is not just a box. It is a packaging system that works from investor demo through mass production &mdash; without starting over at each stage.</p>

          <h2 id="faq" className="b-faq-h">FAQ</h2>

          <h3>How long does prototype packaging take?</h3>
          <p>4&ndash;8 weeks from brief to golden sample for most hardware products. Simple formats can be faster. Complex structural designs with custom inserts push toward 8&ndash;12 weeks.</p>

          <h3>What is the minimum order for prototype packaging?</h3>
          <p>For true prototypes (10&ndash;50 units), expect digital printing or hand assembly at $10&ndash;$30 per unit. For short-run production (500&ndash;1,000), domestic suppliers can produce at 2&ndash;3x the scaled per-unit cost.</p>

          <h3>Should we prototype packaging in the US or China?</h3>
          <p>US for speed and iteration. China for production-representative samples and cost validation. Many startups run both paths in parallel.</p>

          <h3>When should we transition from prototype to production packaging?</h3>
          <p>After funding is secured and product design is locked. Production tooling takes 6&ndash;10 weeks, so plan 4&ndash;6 months before your target ship date.</p>

          <h3>What is the most expensive packaging mistake?</h3>
          <p>Ordering production tooling before the product design is finalized. One dimension change can invalidate $5,000&ndash;$15,000 in molds and die-cutting tools.</p>

        </div>
      </article>

      <section className="guide-faq-section">
        <div className="guide-faq-inner">
          <h2 id="frequently-asked-questions">Frequently Asked Questions</h2>
          <GuideFaqAccordion items={[
            { q: 'How long does prototype packaging take from brief to golden sample?', a: 'Plan for 4-8 weeks depending on complexity. Simple folding cartons can be faster. Custom molded inserts or rigid boxes push toward 8-12 weeks. The key variable is usually tooling lead time.' },
            { q: 'What is the minimum order quantity for prototype packaging?', a: 'For true prototypes (10-50 units), expect $10-$30 per unit with digital printing. Short-run production (500-1,000) runs 2-3x the scaled per-unit cost. International suppliers typically require 5,000-10,000+ MOQ.' },
            { q: 'Should we prototype packaging in the US or China?', a: 'US for speed — CNC or digital samples in days, easy to visit. China for cost at volume and production-representative samples. Many startups run both paths in parallel.' },
            { q: 'When should a hardware startup switch to production packaging?', a: 'After funding is secured and product design is locked. Plan 4-6 months before target ship date. Production tooling takes 6-10 weeks plus sample approval and pilot run.' },
            { q: 'What is the biggest packaging cost mistake hardware startups make?', a: 'Designing the product without considering packaging dimensions. A product 1 inch too wide for a standard shipping box adds $2-5 per unit in oversize surcharges across every shipment.' },
          ]} />
        </div>
      </section>

      <div className="article gl">
        <div className="article-inner">
          <h2 id="related-reading">Related Reading</h2>
          <div className="guide-links">
            <a href="/work/kale" className="guide-link-card">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7" /><path d="M9 7h8v8" /><path d="M5 5h6" /><path d="M5 19h14" /></svg>
              <div><h4>Kale &mdash; From Concept to Production</h4><p>How Logic turned a concept render into 90 prototype cases in roughly four weeks.</p></div>
              <div className="guide-link-arrow">&rarr;</div>
            </a>
            <a href="/guides/prototype-to-production-hardware" className="guide-link-card">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7" /><path d="M9 7h8v8" /><path d="M5 5h6" /><path d="M5 19h14" /></svg>
              <div><h4>Prototype to Production: Hardware Playbook</h4><p>The 6&ndash;9 month timeline for funded hardware brands.</p></div>
              <div className="guide-link-arrow">&rarr;</div>
            </a>
            <a href="/blog/consumer-electronics-packaging-guide" className="guide-link-card">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7" /><path d="M9 7h8v8" /><path d="M5 5h6" /><path d="M5 19h14" /></svg>
              <div><h4>Consumer Electronics Packaging Guide</h4><p>ESD, regulatory labeling, retail anti-theft, and Amazon SIOC for CE brands.</p></div>
              <div className="guide-link-arrow">&rarr;</div>
            </a>
          </div>
        </div>
      </div>

      <section className="cta-band gd">
        <div className="cta-band-inner">
          <h2 id="need-packaging-for-your-hardware">Need Packaging for Your<br /><em>Hardware Product?</em></h2>
          <p>Logic manages the full packaging program for funded hardware brands &mdash; from first prototype through mass production. Tell us your product, your timeline, and your volume target.</p>
          <a href="https://calendly.com/sean-logicagencyinc/30min" className="bt bo" target="_blank" rel="noopener noreferrer">Book a Meeting &rarr;</a>
        </div>
      </section>

      <FooterHome />
    </>
  );
}
