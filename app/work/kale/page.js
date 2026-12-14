import Nav from '@/components/Nav';
import FooterHome from '@/components/FooterHome';
import CaseStudyFaqAccordion from '@/components/CaseStudyFaqAccordion';
import FadeIn from '@/components/FadeIn';
import Image from 'next/image';

const faqs = [
  {
    question: 'How fast can Logic turn a concept design into a physical prototype?',
    answer: 'It depends on the product complexity and manufacturing method. For Kale, we went from concept CAD to a painted, working prototype in roughly four weeks. Simpler enclosures with off-the-shelf tooling can be faster. Complex assemblies with multiple moving parts, custom materials, or regulatory requirements take longer. The key variable is usually tooling lead time, not design iteration.',
  },
  {
    question: 'What is the difference between US and China prototype sourcing?',
    answer: 'US prototyping is faster for iteration — you can get CNC or 3D-printed parts in days and visit the shop in person. China prototyping is cheaper at higher quantities and closer to production tooling, but adds shipping time and communication overhead. For Kale, we ran both paths in parallel so the team could compare cost, quality, and timeline with real data before committing to a production path.',
  },
  {
    question: 'Can Logic help with investor-ready prototypes specifically?',
    answer: 'Yes. An investor prototype has different requirements than a production unit — it needs to look and feel finished, demonstrate the core interaction, and survive a demo day. It does not need to be built on production tooling. We optimize for speed and presentation quality at this stage, then transition to production-grade tooling once funding is secured.',
  },
  {
    question: 'What does design for manufacturing mean in practice?',
    answer: 'It means making design decisions that account for how the product will actually be built at scale. Draft angles so parts release from molds cleanly, wall thicknesses that prevent sink marks, snap fits instead of screws where possible, material choices that balance cost and durability. For Kale, it meant rebuilding a concept render into CAD geometry that a factory could actually tool and produce — not just a shape that looks good on screen.',
  },
  {
    question: 'Does Logic stay involved after the prototype phase?',
    answer: 'Yes. The prototype phase is where we prove the product works. The next phase — production tooling, supplier qualification, BOM finalization, and launch logistics — is where most hardware startups stall. Logic maps the full path from prototype to mass production and manages the transition so the founder can focus on go-to-market.',
  },
];

const caseStudySchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "How Logic Turned a Concept Render Into Hardware Families Can Hold",
  "description": "Logic became the hardware and supply chain team for Kale, a venture-backed startup building a computer for curious kids, managing the path from first prototype to beta units.",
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
  "mainEntityOfPage": "https://www.logicagencyinc.com/work/kale",
  "datePublished": "2026-12-11",
  "dateModified": "2026-12-11",
  "keywords": ["hardware prototype", "design for manufacturing", "prototype to production", "venture-backed hardware", "product development"]
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Logic Agency", "item": "https://www.logicagencyinc.com" },
    { "@type": "ListItem", "position": 2, "name": "Client Work", "item": "https://www.logicagencyinc.com/#results" },
    { "@type": "ListItem", "position": 3, "name": "Kale", "item": "https://www.logicagencyinc.com/work/kale" }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How fast can a hardware startup get from concept to a working prototype?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Timeline depends on product complexity. Simple enclosures with off-the-shelf tooling can reach a working prototype in 2-3 weeks. Complex assemblies with custom molds, multiple materials, and moving parts typically take 4-8 weeks. The key variable is usually tooling lead time, not design iteration speed."
      }
    },
    {
      "@type": "Question",
      "name": "Should a hardware startup prototype in the US or China?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Both paths have trade-offs. US prototyping offers faster iteration cycles and easier communication. China prototyping is more cost-effective at higher quantities and closer to production tooling. Many startups benefit from running both paths in parallel to compare cost, quality, and timeline with real data before committing to a production supplier."
      }
    },
    {
      "@type": "Question",
      "name": "What is design for manufacturing and why does it matter for startups?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Design for manufacturing (DFM) means making design decisions that account for how the product will be built at scale — draft angles, wall thicknesses, material choices, and assembly methods. A concept render that looks great on screen may be impossible or prohibitively expensive to manufacture. DFM bridges the gap between industrial design and factory production."
      }
    },
    {
      "@type": "Question",
      "name": "Can Logic help with investor-ready prototypes specifically?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. An investor prototype has different requirements than a production unit — it needs to look and feel finished, demonstrate the core interaction, and survive a demo day. It does not need to be built on production tooling. Logic optimizes for speed and presentation quality at this stage, then transitions to production-grade tooling once funding is secured."
      }
    },
    {
      "@type": "Question",
      "name": "Does Logic stay involved after the prototype phase?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. The prototype phase is where the product is proven. The next phase — production tooling, supplier qualification, BOM finalization, and launch logistics — is where most hardware startups stall. Logic maps the full path from prototype to mass production and manages the transition so the founder can focus on go-to-market."
      }
    }
  ]
};

export const metadata = {
  title: 'Kale Case Study — From Concept to Hardware Families Can Hold | Logic Agency',
  description: 'How Logic became the hardware and supply chain team for Kale, a venture-backed kids computer startup. From concept CAD to 90 prototype cases in two production runs.',
  keywords: 'hardware prototype, design for manufacturing, prototype to production, venture-backed hardware, product development, kids computer',
  alternates: {
    canonical: 'https://www.logicagencyinc.com/work/kale',
  },
  openGraph: {
    title: 'How Logic Turned a Concept Render Into Hardware Families Can Hold',
    description: 'Logic became the hardware team for Kale, managing the path from concept CAD to 90 prototype cases across two production runs — in roughly four weeks.',
    url: 'https://www.logicagencyinc.com/work/kale',
    type: 'article',
    publishedTime: '2026-12-11',
    authors: ['Jordan Harper'],
    images: [{ url: 'https://www.logicagencyinc.com/images/work/kale/cad-prototypes-exploded.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kale — From Concept to Hardware Families Can Hold',
    description: 'How Logic became the hardware team for a venture-backed kids computer startup, from first prototype to beta units.',
    images: ['https://www.logicagencyinc.com/images/work/kale/cad-prototypes-exploded.jpg'],
  },
};

export default function KaleCaseStudy() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          ...caseStudySchema,
          image: 'https://www.logicagencyinc.com/images/work/kale/cad-prototypes-exploded.jpg',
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
          <div className="breadcrumb"><a href="/">Logic Agency</a> &nbsp;/&nbsp; <a href="/#results">Work</a> &nbsp;/&nbsp; Kale</div>
          <div className="cs-eyebrow">Case Study &middot; Hardware &amp; Product Development</div>
          <h1>Turning a Concept Render Into <span>Hardware Families Can Hold</span></h1>
          <p className="cs-lede">How Logic became the hardware and supply chain team for a venture-backed startup building a computer for curious kids, from first prototype to beta units.</p>
          <div className="cs-meta">
            <div><strong>Jordan Harper</strong>, Logic Agency Inc.</div>
            <div className="cs-meta-pill">Design for Manufacturing</div>
            <div className="cs-meta-pill">Prototype Sourcing</div>
            <div className="cs-meta-pill">Hardware Development</div>
            <div>6 min read</div>
          </div>

          <div className="cs-hero-img cs-photo">
            <Image src="/images/work/kale/cad-prototypes-exploded.jpg" alt="Kale device CAD exploded view on tablet surrounded by physical prototypes and calipers" width={2400} height={1800} sizes="100vw" priority />
          </div>
        </div>
      </section>

      <FadeIn>
        <div className="stat-bar">
          <div className="stat-box">
            <div className="stat-num">~4 wks</div>
            <div className="stat-label">Concept to Prototype</div>
            <div className="stat-note">Working prototype in investors&apos; hands</div>
          </div>
          <div className="stat-box">
            <div className="stat-num">90</div>
            <div className="stat-label">Prototype Cases</div>
            <div className="stat-note">Delivered across event and beta runs</div>
          </div>
          <div className="stat-box">
            <div className="stat-num">2</div>
            <div className="stat-label">Prototype Paths</div>
            <div className="stat-note">US and China evaluated side by side</div>
          </div>
        </div>
      </FadeIn>

      <article>
        <div className="article-inner">

          <h2 id="the-challenge">The Challenge: A Vision Without a Hardware Team</h2>

          <p>Kale had a strong product vision, a concept design, and a fundraising calendar, but no in-house hardware team. The product is a computer for curious kids &mdash; a protective case that wraps a Samsung tablet with a stored pen, a tilt-up drawing angle, a camera cover, a carry strap, and clip-on characters.</p>

          <p>Every one of those details had to be manufacturable, fast, and at a cost the team could defend to investors. A concept render is not a product. The gap between &ldquo;this looks right on screen&rdquo; and &ldquo;this can be built at 1,000 units&rdquo; is where most hardware startups stall.</p>

          <div className="callout">
            <p><strong>The core problem was not design &mdash; it was execution.</strong> Kale needed a team that could take a concept and turn it into real hardware on an investor timeline, not a product development timeline.</p>
          </div>

          <div className="image-compare">
            <div>
              <Image src="/images/work/kale/event-kids-using.jpg" alt="Kids using Kale devices at a live event with Curious Kids banner" width={1600} height={1200} sizes="(max-width: 800px) 100vw, 50vw" />
              <span>Live Event &mdash; 50 Working Units</span>
            </div>
            <div>
              <Image src="/images/work/kale/device-green-case.jpg" alt="Kale device in green protective case" width={1600} height={1200} sizes="(max-width: 800px) 100vw, 50vw" />
              <span>Beta Unit &mdash; Production-Ready Case</span>
            </div>
          </div>
          <p className="img-caption">From investor demo to beta families &mdash; real devices built on real tooling.</p>

          <h2 id="our-approach">Our Approach: Four Moves in Parallel</h2>

          <FadeIn>
            <div className="step-list">
              <div className="step">
                <div className="step-n">1</div>
                <div>
                  <h4>Get It in Hand Fast</h4>
                  <p>We rebuilt the concept into production-ready CAD with our industrial design partner and delivered a painted, working prototype in time for Kale&apos;s investor presentation. Roughly four weeks from concept to a device investors could hold.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-n">2</div>
                <div>
                  <h4>Answer the Hard Questions Early</h4>
                  <p>We priced a per-unit bill of materials at 1,000 units, mapped US and China prototype paths with their trade-offs, and started the Samsung accessory authorization process. These are the questions investors ask &mdash; and the answers Kale had ready.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-n">3</div>
                <div>
                  <h4>Run the Prototype Factory</h4>
                  <p>We managed tooling, test-fit iterations, and air freight for 50 event units in San Francisco, then 40 beta sets for Kale&apos;s founding families. Two production runs, two different purposes, same quality standard.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-n">4</div>
                <div>
                  <h4>Solve Problems Before They Reach the Founder</h4>
                  <p>When new molds produced soft panels, we moved production back to proven tooling, added a new cap, pen holder and insert, designed a simple mailer for a cleaner unboxing, and still delivered within weeks. The founder learned about the problem after it was fixed.</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <h2 id="the-outcome">The Outcome: Real Hardware on an Investor Timeline</h2>

          <p>Kale walked into its investor meetings with a real device, ran its first live event with 50 working units, and put beta hardware in families&apos; homes. That sequence &mdash; from concept render to devices in the hands of kids &mdash; happened in months, not years.</p>

          <p>Kale is now planning a spring 2027 launch, with Logic mapping the path to mass production.</p>

          <FadeIn>
            <div className="cs-quote">
              <p>&ldquo;Logic got a real device into our hands for our investor meetings, and that changed the conversation.&rdquo;</p>
              <div className="cs-quote-attr"><span>Max Forsey</span> &mdash; Founder, Kale</div>
            </div>
          </FadeIn>

          <h2 id="why-this-matters">Why This Matters for Venture-Backed Hardware Startups</h2>

          <p>Hardware startups fail in the gap between concept and production. The design looks perfect in a render. The pitch deck has a timeline. But nobody on the team has sourced tooling, negotiated with a mold shop, managed an air freight shipment, or inspected a pilot run.</p>

          <p>Logic fills that gap &mdash; not as consultants who hand over a report, but as the team that manages the factories, runs the QC, and ships the units. For early-stage hardware companies, that means the founder can focus on fundraising and product vision while the physical product actually gets built.</p>

          <h3>Services Delivered</h3>
          <div className="guide-links">
            <div className="guide-link-card" style={{ cursor: 'default' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>
              <div>
                <h4>Design for Manufacturing &middot; Factory and Prototype Sourcing</h4>
                <p>BOM and Cost Modeling &middot; Sample and Tooling Management &middot; Hardware Hiring Support &middot; Launch Planning</p>
              </div>
            </div>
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
                <Image src="/images/work/kale/cad-prototypes-exploded.jpg" alt="Kale device CAD exploded view on tablet surrounded by physical prototypes" width={800} height={600} sizes="(max-width: 640px) 100vw, 33vw" />
                <span>CAD &amp; Prototypes</span>
              </div>
              <div className="cs-gallery-item">
                <Image src="/images/work/kale/device-green-case.jpg" alt="Kale device in green protective case — production-ready beta unit" width={800} height={600} sizes="(max-width: 640px) 100vw, 33vw" />
                <span>Beta Unit</span>
              </div>
              <div className="cs-gallery-item">
                <Image src="/images/work/kale/event-kids-using.jpg" alt="Kids using Kale devices at a live event" width={800} height={600} sizes="(max-width: 640px) 100vw, 33vw" />
                <span>Live Event &mdash; San Francisco</span>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="cta-band">
        <div className="cta-inner">
          <h2 id="concept-needs-to-be-real">Have a product concept that <span>needs to be real?</span></h2>
          <p>Most hardware startups stall between concept and production. We bridge that gap &mdash; from CAD to tooling to finished units, managed as one project.</p>
          <div className="cta-btns">
            <a href="https://calendly.com/sean-logicagencyinc/30min" className="bt bo" target="_blank" rel="noopener noreferrer">Book a Call &rarr;</a>
            <a href="/ces" className="bt bw">See Us at CES 2027</a>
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
              <p>One premium, ship-ready packaging system for a sleep-tech brand with nine kit variations and zero oversize fees.</p>
            </a>
            <a href="/work/echo-water" className="related-link">
              <h4>Echo Water &mdash; CES Launch &amp; Retail Displays</h4>
              <p>From a confusing unboxing to a retail-ready display program across 10+ retailers in 4 countries.</p>
            </a>
          </div>
        </div>
      </section>

      <FooterHome />
    </>
  );
}
