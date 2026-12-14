import Nav from '@/components/Nav';
import FooterHome from '@/components/FooterHome';
import CaseStudyFaqAccordion from '@/components/CaseStudyFaqAccordion';
import Image from 'next/image';

const faqs = [
  {
    question: 'What is a managed packaging inventory program?',
    answer: "A managed packaging inventory program means Logic purchases and lands packaging at its warehouse on the brand's behalf, then releases it as production, replenishment, and launch needs arise. Instead of every packaging need triggering a new procurement cycle, inventory is pre-positioned and available within days.",
  },
  {
    question: 'How does Logic help brands reduce urgent air freight on packaging?',
    answer: 'By normalizing the packaging ordering cycle. When packaging is pre-positioned in a U.S. warehouse, brands can order in bulk, allocate to production on a predictable cadence, and avoid the planning failures that force expensive air shipments at the last minute.',
  },
  {
    question: 'At what point does a CPG brand need packaging operations support?',
    answer: 'When packaging complexity starts slowing down launches and replenishment. The signals: urgent freight becoming a regular cost, unclear landed costs across SKUs, co-manufacturers holding excess inventory, and the founder or ops team managing packaging procurement directly.',
  },
  {
    question: 'Can a scaling brand grow SKU count without adding operations headcount?',
    answer: "Yes, when the packaging and inventory operating load is carried by a fractional operations partner. Logic handles supplier coordination, inventory planning, landed cost tracking, and co-manufacturer replenishment so the brand's team can focus on product and growth.",
  },
  {
    question: 'What does Logic Agency actually own in a packaging relationship?',
    answer: 'Execution, not just recommendations. Logic owns the vendor relationships, manages inventory, runs the replenishment system, coordinates with co-manufacturers, and is accountable for packaging availability across launches and restocks. It is fractional operations, not consulting.',
  },
];

const caseStudySchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'A Supply Chain Built to Grow With the Brand — Signum / Epicutis Case Study',
  description: 'How Logic took a science-led skincare brand from five boxes to a full packaging and supply program — 3x+ year-over-year order growth, 5 to 38 SKUs, and more than a million units a year.',
  author: { '@type': 'Person', name: 'Jordan Harper', jobTitle: 'Founder & CEO', url: 'https://www.logicagencyinc.com' },
  publisher: { '@type': 'Organization', name: 'Logic Agency Inc.', url: 'https://www.logicagencyinc.com' },
  mainEntityOfPage: 'https://www.logicagencyinc.com/work/epicutis',
  datePublished: '2026-06-16',
  dateModified: '2026-12-14',
  keywords: ['packaging operations', 'managed inventory', 'fractional supply chain', 'CPG scaling', 'primary packaging sourcing', 'skincare packaging'],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Logic Agency', item: 'https://www.logicagencyinc.com' },
    { '@type': 'ListItem', position: 2, name: 'Client Work', item: 'https://www.logicagencyinc.com/work' },
    { '@type': 'ListItem', position: 3, name: 'Epicutis', item: 'https://www.logicagencyinc.com/work/epicutis' },
  ],
};

export const metadata = {
  title: 'Signum / Epicutis Case Study — A Supply Chain Built to Grow | Logic Agency',
  description: 'How Logic took Epicutis from 5 boxes to 38 packaging SKUs with 3x+ year-over-year order growth. Packaging design, primary packaging sourcing, production management, and flexible terms.',
  keywords: 'Epicutis case study, Signum Biosciences packaging, packaging operations management, managed inventory program, CPG packaging supply chain, skincare packaging, primary packaging sourcing',
  alternates: {
    canonical: 'https://www.logicagencyinc.com/work/epicutis',
  },
  openGraph: {
    title: 'A Supply Chain Built to Grow With the Brand — Signum / Epicutis',
    description: 'How Logic took a science-led skincare brand from five boxes to a full packaging and supply program — 3x+ year-over-year order growth and 38 packaging SKUs.',
    url: 'https://www.logicagencyinc.com/work/epicutis',
    type: 'article',
    publishedTime: '2026-06-16',
    modifiedTime: '2026-12-14',
    authors: ['Jordan Harper'],
    images: [{ url: 'https://www.logicagencyinc.com/images/work/epicutis/epicutis-kits-group-grey.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Signum / Epicutis — A Supply Chain Built to Grow With the Brand',
    description: 'From 5 boxes to 38 packaging SKUs. 3x+ year-over-year order growth. How Logic became the packaging and supply chain team for a scaling skincare brand.',
    images: ['https://www.logicagencyinc.com/images/work/epicutis/epicutis-kits-group-grey.jpg'],
  },
};

export default function EpicutisCaseStudy() {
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Nav variant="guide" />

      <section className="cs-hero">
        <div className="cs-hero-inner">
          <div className="breadcrumb">
            <a href="/">Logic Agency</a> &nbsp;/&nbsp; <a href="/work">Work</a> &nbsp;/&nbsp; Epicutis
          </div>
          <div className="cs-eyebrow">Case Study &middot; Packaging &amp; Supply Chain</div>
          <h1>A Supply Chain Built to <span>Grow With the Brand</span></h1>
          <p className="cs-lede">How Logic took a science-led skincare brand from five boxes to a full packaging and supply program, and gave it the terms to keep growing.</p>
          <div className="cs-meta">
            <div><strong>Jordan Harper</strong>, Logic Agency Inc.</div>
            <div className="cs-meta-pill">Packaging Design</div>
            <div className="cs-meta-pill">Primary Packaging</div>
            <div className="cs-meta-pill">Production Management</div>
            <div>7 min read</div>
          </div>
          <div className="cs-hero-img cs-photo">
            <Image src="/images/work/epicutis/epicutis-kits-group-grey.jpg" alt="Epicutis skincare packaging system — boxes, bottles, pumps, and jars managed by Logic Agency" width={2500} height={1875} sizes="100vw" priority />
          </div>
        </div>
      </section>

      <div className="stat-bar">
        <div className="stat-box">
          <div className="stat-num">3x+</div>
          <div className="stat-label">Year-Over-Year Order Growth</div>
          <div className="stat-note">2025 to 2026</div>
        </div>
        <div className="stat-box">
          <div className="stat-num">5 &rarr; 38</div>
          <div className="stat-label">Packaging SKUs</div>
          <div className="stat-note">Boxes, bottles, pumps, jars, refills</div>
        </div>
        <div className="stat-box">
          <div className="stat-num">1M+</div>
          <div className="stat-label">Units Per Year</div>
          <div className="stat-note">Shipped to 5 fillers and warehouses</div>
        </div>
      </div>

      <article>
        <div className="article-inner">
          <h2 id="the-challenge">The Challenge: More Than a Box Supplier</h2>
          <p>When Signum brought Epicutis to Logic in 2023, the brand needed premium packaging that matched clinical-grade skincare. As the line grew into retail kits, hotel and private jet partnerships and refillable formats, Signum needed more than a box supplier. It needed packaging, bottles, pumps and jars made reliably at scale, delivered to several contract fillers, and financed in a way that didn&apos;t stall growth.</p>

          <div className="callout">
            <p><strong>The problem was not packaging design.</strong> It was the operating system behind packaging: sourcing, production management, logistics to multiple fillers, and payment terms that could keep pace with a brand growing faster than its cash cycle.</p>
          </div>

          <div className="case-photo">
            <Image src="/images/work/epicutis/epicutis-gradient.jpg" alt="Epicutis packaging range — premium skincare boxes and bottles" width={2500} height={1875} sizes="(max-width: 800px) 100vw, 50vw" />
          </div>

          <h2 id="what-logic-did">What Logic Did: Four Moves, One Partner</h2>

          <div className="step-list">
            <div className="step">
              <div className="step-n">1</div>
              <div>
                <h3>Start Premium</h3>
                <p>We designed and produced the launch set boxes, from rigid sample sets to a luxury kit with a stainless steel badge. The first impression had to match the clinical-grade positioning of the product inside.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-n">2</div>
              <div>
                <h3>Expand Into Primary Packaging</h3>
                <p>We took on SPF bottles, airless pumps, refills and jars, so one partner owned every component that touches the product. This eliminated the coordination overhead of managing separate suppliers for boxes, bottles, and closures.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-n">3</div>
              <div>
                <h3>Build Terms That Fund Growth</h3>
                <p>We structured deposit-and-balance terms and production timed ahead of peak seasons, so Signum could place bigger orders without tying up cash. The payment structure became part of the growth engine, not a constraint on it.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-n">4</div>
              <div>
                <h3>Run the Logistics</h3>
                <p>We plan container groupings and ship direct to each filler and warehouse, with an order tracker Signum&apos;s team can see. Dozens of ocean containers a year, coordinated across 5 delivery points.</p>
              </div>
            </div>
          </div>

          <div className="case-photo-pair">
            <div className="case-photo-half">
              <Image src="/images/work/epicutis/epicutis-skincare-products.jpg" alt="Epicutis skincare products — bottles and jars with premium finishes" width={1600} height={1200} sizes="(max-width: 800px) 100vw, 50vw" />
            </div>
            <div className="case-photo-half">
              <Image src="/images/work/epicutis/recovery-care-set.jpg" alt="Epicutis Recovery Care Set — premium gift box with stainless steel badge" width={1721} height={2048} sizes="(max-width: 800px) 100vw, 50vw" />
            </div>
          </div>

          <h2 id="the-outcome">The Outcome: Growth the Numbers Show</h2>
          <p>Signum&apos;s order volume with Logic more than tripled from 2025 to 2026. Its packaging line grew from 5 SKUs to 38, shipping more than a million units a year across dozens of ocean containers.</p>

          <div className="inline-stats">
            <div className="inline-stat">
              <div className="n">$130K</div>
              <div className="l">First year (Sep&ndash;Dec 2023)</div>
            </div>
            <div className="inline-stat">
              <div className="n">$650K</div>
              <div className="l">2025</div>
            </div>
            <div className="inline-stat">
              <div className="n">$2.4M+</div>
              <div className="l">2026 (through Dec 7)</div>
            </div>
          </div>

          <p>What started as five boxes for a launch became a full packaging and supply chain program: secondary packaging, primary packaging, production management, flexible payment terms, container planning, and order tracking across every filler and warehouse in the network.</p>

          <div className="cs-quote">
            <blockquote>&ldquo;Logic has grown with us from our first five boxes to our full packaging line. They are the reason we can scale without adding a supply chain team.&rdquo;</blockquote>
            <div className="cs-quote-attr"><span>Kristin</span> &mdash; Signum Biosciences / Epicutis</div>
          </div>

          <h2 id="why-this-matters">Why This Matters for Scaling Brands</h2>
          <p>Packaging becomes more complicated as a brand grows. At the beginning, the problem is usually simple: make the box, hit the launch, get product out the door. At scale, packaging becomes an inventory problem, a co-manufacturer problem, a replenishment problem, and a launch calendar problem.</p>
          <p>The brands that navigate this well are the ones that recognize the shift early and find a partner who can carry the operating load &mdash; not just the design work. Logic&apos;s role with Epicutis was to turn packaging from a recurring urgent problem into a system the brand could grow through instead of around.</p>

          <h3>Services Delivered</h3>
          <div className="guide-links">
            <div className="guide-link-card" style={{ cursor: 'default' }}>
              <div className="guide-link-body">
                <div className="guide-link-tag">Service</div>
                <h4>Packaging design &amp; primary packaging sourcing</h4>
                <p>Boxes, bottles, pumps, jars, refills &mdash; every component that touches the product.</p>
              </div>
            </div>
            <div className="guide-link-card" style={{ cursor: 'default' }}>
              <div className="guide-link-body">
                <div className="guide-link-tag">Service</div>
                <h4>Production management &amp; flexible terms</h4>
                <p>Deposit-and-balance terms, peak-season production timing, and cash-flow-friendly ordering.</p>
              </div>
            </div>
            <div className="guide-link-card" style={{ cursor: 'default' }}>
              <div className="guide-link-body">
                <div className="guide-link-tag">Service</div>
                <h4>Freight, container planning &amp; order tracking</h4>
                <p>Dozens of ocean containers a year, coordinated across 5 delivery points with real-time visibility.</p>
              </div>
            </div>
          </div>

          <h3>Related Reading</h3>
          <div className="guide-links">
            <a href="/guides/packaging-system-that-scales" className="guide-link-card">
              <div className="guide-link-body">
                <div className="guide-link-tag">Guide</div>
                <h4>Building a Packaging System That Scales</h4>
                <p>When one-off packaging decisions become a system problem and how to fix it.</p>
              </div>
              <div className="guide-link-arrow">&rarr;</div>
            </a>
            <a href="/guides/packaging-cost-reduction" className="guide-link-card">
              <div className="guide-link-body">
                <div className="guide-link-tag">Guide</div>
                <h4>Packaging Cost Reduction Without Sacrificing Brand</h4>
                <p>Where packaging margin silently leaks and how brands typically save 15-30%.</p>
              </div>
              <div className="guide-link-arrow">&rarr;</div>
            </a>
            <a href="/guides/fractional-supply-chain-operations" className="guide-link-card">
              <div className="guide-link-body">
                <div className="guide-link-tag">Guide</div>
                <h4>Fractional Supply Chain Operations</h4>
                <p>What the fractional model actually costs and when it beats a full-time hire.</p>
              </div>
              <div className="guide-link-arrow">&rarr;</div>
            </a>
          </div>

          <CaseStudyFaqAccordion items={faqs} />
        </div>
      </article>

      <section className="cta-band gd">
        <div className="cta-band-inner">
          <h2 id="ready-to-scale-your-packaging">Ready to scale <span>your packaging?</span></h2>
          <p>Most brands find out their packaging system isn&apos;t ready during a launch or a retail PO. Tell us where the friction is and we&apos;ll be honest about what it takes to fix it.</p>
          <div className="cta-btns">
            <a href="https://calendly.com/sean-logicagencyinc/30min" className="bt bo">Book a Meeting &rarr;</a>
            <a href="/guides/packaging-system-that-scales" className="bt bw">Scaling Guide</a>
          </div>
        </div>
      </section>

      <section className="related">
        <div className="related-inner">
          <h3>More Work</h3>
          <div className="related-links">
            <a href="/work/sleepme" className="related-link">
              <h4>SleepMe &mdash; Packaging System Design</h4>
              <p>Nine kit variations, one modular system, zero oversize parcel fees.</p>
            </a>
            <a href="/work/echo-water" className="related-link">
              <h4>Echo Water &mdash; CES Launch &amp; Retail Display Program</h4>
              <p>From a confusing unboxing to 10+ retail partners across 4 countries.</p>
            </a>
            <a href="/work/kale" className="related-link">
              <h4>Kale &mdash; Prototype to Production</h4>
              <p>Concept render to 90 prototype cases in roughly four weeks.</p>
            </a>
          </div>
        </div>
      </section>

      <FooterHome />
    </>
  );
}
