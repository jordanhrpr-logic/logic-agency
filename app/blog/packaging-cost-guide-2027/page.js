import Nav from '@/components/Nav';
import FooterHome from '@/components/FooterHome';
import GuideFaqAccordion from '@/components/GuideFaqAccordion';
import Image from 'next/image';
import BlogStickyToc from '@/components/BlogStickyToc';
import FadeIn from '@/components/FadeIn';

const faqs = [
  { question: 'How much does product packaging cost per unit?', answer: 'It depends on format, material, finish, and volume. A stock folding carton at 5,000+ units runs $0.50-$2.00. A rigid box with custom insert runs $3.00-$12.00. A thermoformed tray runs $0.30-$1.00. At low volumes (under 1,000), per-unit cost is 2-5x higher because setup and tooling charges are amortized across fewer units.' },
  { question: 'What are the hidden costs of product packaging?', answer: 'The five hidden costs most founders miss: (1) DIM weight surcharges from oversized packaging — $2-5 per shipment compounding across every order. (2) Tooling depreciation — a $6,000 mold spread over 5,000 units adds $1.20 each. (3) Warehousing — bulk packaging inventory takes space and ties up cash. (4) Duty and tariff on imported packaging materials — 3-7% depending on material and origin. (5) Assembly labor if the package requires hand-packing or multi-step insertion.' },
  { question: 'When does premium packaging pay for itself?', answer: 'When it reduces returns, increases perceived value enough to support a higher price, or earns retail placement that plain packaging would not. For consumer electronics above $100 retail, a $3-$5 rigid box often pays for itself through reduced shipping damage alone. For beauty at $40+ retail, premium packaging supports the price premium directly. Below $25 retail, every dollar in packaging comes directly from margin.' },
  { question: 'How much does packaging tooling cost?', answer: 'Folding carton die-cutting tools run $500-$2,000. Rigid box tooling runs $1,000-$3,000. Thermoform molds run $2,000-$6,000. Injection-molded inserts run $5,000-$15,000+. Molded pulp tooling runs $3,000-$8,000. Tooling is a one-time cost that amortizes over production volume — at 10,000 units, a $6,000 mold adds $0.60 per unit. At 50,000, it adds $0.12.' },
  { question: 'Should I source packaging domestically or internationally?', answer: 'Domestic for volumes under 5,000 units, speed requirements under 4 weeks, and products where you need frequent iteration. International (typically China or Vietnam) for volumes above 5,000-10,000 where per-unit savings of 30-50% justify 8-14 week lead times and freight costs. Many brands run a dual-source strategy: domestic for speed, international for cost at scale.' },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "How Much Does Product Packaging Cost in 2027?",
  "description": "Real packaging cost ranges by format and product category. Folding cartons, rigid boxes, custom inserts, tooling, and the hidden costs most founders miss.",
  "author": { "@type": "Person", "name": "Jordan Harper", "jobTitle": "Founder & CEO", "url": "https://www.logicagencyinc.com" },
  "publisher": { "@type": "Organization", "name": "Logic Agency Inc.", "url": "https://www.logicagencyinc.com" },
  "mainEntityOfPage": "https://www.logicagencyinc.com/blog/packaging-cost-guide-2027",
  "datePublished": "2026-12-14",
  "dateModified": "2026-12-14",
  "keywords": ["packaging cost", "product packaging cost", "packaging design cost", "how much does packaging cost", "packaging cost per unit", "packaging tooling cost"]
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Logic Agency", "item": "https://www.logicagencyinc.com" },
    { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.logicagencyinc.com/blog" },
    { "@type": "ListItem", "position": 3, "name": "Packaging Cost Guide 2027", "item": "https://www.logicagencyinc.com/blog/packaging-cost-guide-2027" }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } }))
};

export const metadata = {
  title: 'How Much Does Product Packaging Cost in 2027? — Logic Agency',
  description: 'Real packaging cost ranges by format: folding cartons $0.50-$2, rigid boxes $3-$12, tooling $500-$15K. What drives cost up, hidden fees, and when premium packaging is worth it.',
  keywords: 'packaging cost, product packaging cost, how much does packaging cost, packaging design cost, packaging cost per unit, packaging tooling cost, packaging budget',
  alternates: { canonical: 'https://www.logicagencyinc.com/blog/packaging-cost-guide-2027' },
  openGraph: {
    title: 'How Much Does Product Packaging Cost in 2027?',
    description: 'Real cost ranges by format and category. Tooling, per-unit, hidden fees, and when premium packaging is worth the investment.',
    url: 'https://www.logicagencyinc.com/blog/packaging-cost-guide-2027',
    type: 'article',
    publishedTime: '2026-12-14',
    authors: ['Jordan Harper'],
    images: [{ url: 'https://www.logicagencyinc.com/images/work/sleepme/boxes-flat-lay.jpeg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Much Does Product Packaging Cost in 2027?',
    description: 'Folding cartons $0.50-$2, rigid boxes $3-$12, tooling $500-$15K. The real numbers by format and what drives cost.',
    images: ['https://www.logicagencyinc.com/images/work/sleepme/boxes-flat-lay.jpeg'],
  },
};

const tocSections = [
  { id: 'cost-by-format', label: 'Cost by Format' },
  { id: 'cost-by-category', label: 'Cost by Category' },
  { id: 'what-drives-cost', label: 'What Drives Cost' },
  { id: 'when-premium-pays', label: 'When Premium Pays' },
  { id: 'reducing-cost-without-reducing-quality', label: 'Reducing Cost' },
  { id: 'budgeting-framework', label: 'Budget Framework' },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ ...articleSchema, image: 'https://www.logicagencyinc.com/images/work/sleepme/boxes-flat-lay.jpeg', publisher: { ...articleSchema.publisher, logo: { '@type': 'ImageObject', url: 'https://www.logicagencyinc.com/images/og-homepage.jpg' } } }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Nav variant="guide" />

      <section className="b-hero gd">
        <div className="b-hero-inner">
          <div className="breadcrumb"><a href="/">Logic Agency</a> &nbsp;/&nbsp; <a href="/blog">Blog</a></div>
          <span className="b-tag">Packaging Economics</span>
          <h1>How Much Does Product Packaging Cost in 2027?</h1>
          <p className="b-lede">Every founder asks this question. Most get a useless answer: &ldquo;it depends.&rdquo; It does depend &mdash; on format, material, finish, volume, sourcing country, and a half-dozen hidden line items nobody mentions until the invoice arrives. Here are the real numbers.</p>
          <div className="b-meta">
            <span><strong>Jordan Harper, Logic Agency Inc.</strong></span>
            <span>Dec 2026</span>
            <span>14 min read</span>
          </div>
        </div>
      </section>

      <div className="b-feat">
        <Image src="/images/work/sleepme/boxes-flat-lay.jpeg" alt="SleepMe ChiliPad packaging system — multiple box formats flat lay" className="b-feat-img" width={1200} height={630} sizes="100vw" priority />
      </div>

      <article className="article-with-sticky-toc gl">
        <BlogStickyToc sections={tocSections} />
        <div className="article-inner">

          <div className="b-takeaways">
            <p>Key Takeaways</p>
            <ul>
              <li>Folding cartons run $0.50&ndash;$2.00/unit at scale. Rigid boxes run $3.00&ndash;$12.00. Tooling adds $500&ndash;$15,000 one-time.</li>
              <li>DIM weight surcharges, duties, warehousing, and assembly labor are the hidden costs that inflate packaging budgets 20&ndash;40% above quoted per-unit price.</li>
              <li>Premium packaging pays for itself above $100 retail (electronics) or $40 retail (beauty) through damage reduction and perceived value. Below $25, every dollar comes from margin.</li>
              <li>Domestic sourcing makes sense under 5,000 units or 4-week deadlines. International saves 30&ndash;50% at 5,000+ units but adds 8&ndash;14 weeks.</li>
              <li>The most expensive mistake: designing packaging without DIM weight targets. Oversized boxes cost $2&ndash;$5 per shipment forever.</li>
            </ul>
          </div>

          <h2 id="cost-by-format">Cost by Packaging Format</h2>

          <p>Packaging cost starts with the format. Each format has a different cost structure, minimum order quantity, tooling requirement, and lead time. The right choice depends on your product, your channel, and your volume.</p>

          <table>
            <thead><tr><th>Format</th><th>Per-Unit Cost (5K+ qty)</th><th>Tooling</th><th>Lead Time</th><th>Best For</th></tr></thead>
            <tbody>
              <tr><td>Folding carton (SBS)</td><td>$0.50&ndash;$2.00</td><td>$500&ndash;$2,000</td><td>3&ndash;5 weeks</td><td>Most consumer products</td></tr>
              <tr><td>Rigid box (set-up box)</td><td>$3.00&ndash;$12.00</td><td>$1,000&ndash;$3,000</td><td>4&ndash;8 weeks</td><td>Premium unboxing, gifting</td></tr>
              <tr><td>Corrugated mailer</td><td>$0.50&ndash;$2.00</td><td>$300&ndash;$1,000</td><td>2&ndash;4 weeks</td><td>DTC e-commerce</td></tr>
              <tr><td>Thermoformed tray</td><td>$0.30&ndash;$1.00</td><td>$2,000&ndash;$6,000</td><td>4&ndash;6 weeks</td><td>Multi-component kitting</td></tr>
              <tr><td>Molded pulp insert</td><td>$0.40&ndash;$1.50</td><td>$3,000&ndash;$8,000</td><td>6&ndash;10 weeks</td><td>Sustainable protection</td></tr>
              <tr><td>Injection-molded insert</td><td>$0.20&ndash;$0.80</td><td>$5,000&ndash;$15,000</td><td>8&ndash;12 weeks</td><td>High-volume precision fit</td></tr>
              <tr><td>EVA/foam insert</td><td>$1.00&ndash;$5.00</td><td>$500&ndash;$2,000</td><td>2&ndash;4 weeks</td><td>Heavy or fragile products</td></tr>
            </tbody>
          </table>

          <p>These are per-unit ranges at production volume (5,000+ units) from established suppliers. At low volume (under 1,000), multiply per-unit cost by 2&ndash;5x. At very high volume (50,000+), costs drop another 15&ndash;30%.</p>

          <h2 id="cost-by-category">Cost by Product Category</h2>

          <p>Packaging cost as a percentage of COGS varies dramatically by category. These ranges represent what we see across the brands Logic works with:</p>

          <table>
            <thead><tr><th>Category</th><th>Typical Format</th><th>Packaging Cost/Unit</th><th>% of COGS</th><th>What Drives Cost</th></tr></thead>
            <tbody>
              <tr><td>Beauty/skincare ($30&ndash;$80 retail)</td><td>Rigid box or premium carton</td><td>$2.00&ndash;$6.00</td><td>8&ndash;15%</td><td>Finish quality, insert complexity, bottle/tube coordination</td></tr>
              <tr><td>Consumer electronics ($50&ndash;$300 retail)</td><td>Folding carton + tray insert</td><td>$1.50&ndash;$5.00</td><td>3&ndash;8%</td><td>ESD protection, regulatory labels, multi-component kitting</td></tr>
              <tr><td>Food &amp; beverage ($3&ndash;$15 retail)</td><td>Folding carton or flexible</td><td>$0.15&ndash;$0.80</td><td>5&ndash;12%</td><td>Barrier properties, FDA compliance, speed-to-shelf</td></tr>
              <tr><td>Supplements ($25&ndash;$60 retail)</td><td>Bottle + carton + shrink band</td><td>$0.80&ndash;$2.50</td><td>5&ndash;10%</td><td>Child resistance, tamper evidence, label complexity</td></tr>
              <tr><td>Apparel ($30&ndash;$150 retail)</td><td>Poly bag or folding carton</td><td>$0.30&ndash;$3.00</td><td>2&ndash;5%</td><td>Presentation vs. protection tradeoff, sustainability</td></tr>
              <tr><td>Spirits ($25&ndash;$200 retail)</td><td>Rigid box or carton + fitment</td><td>$2.00&ndash;$10.00</td><td>5&ndash;12%</td><td>Weight, breakage protection, shelf presence</td></tr>
            </tbody>
          </table>

          <FadeIn>
          <div className="callout">
            <p><strong>The rule of thumb:</strong> If packaging exceeds 15% of COGS and you are not in the premium or luxury tier, you are likely over-specified for your stage. <a href="/work/artilect">Artilect</a> was spending premium-tier packaging money on a brand that had outgrown the need for premium packaging signals. Logic engineered a 20% cost reduction and 95% material reduction without changing the brand perception.</p>
          </div>
          </FadeIn>

          <h2 id="what-drives-cost">What Actually Drives Packaging Cost</h2>

          <p>Per-unit price is the number everyone asks about. But five other factors determine total packaging cost &mdash; and most founders do not see them until the first quarter&apos;s actuals come in.</p>

          <div className="audit-step"><div className="audit-n">1</div><div><h4>Tooling amortization</h4><p>A $6,000 thermoform mold adds $1.20 per unit at 5,000 units. At 50,000, it adds $0.12. The same mold, radically different economics. Plan your tooling investment against your first 12&ndash;18 months of volume, not just the first order.</p></div></div>

          <div className="audit-step"><div className="audit-n">2</div><div><h4>DIM weight surcharges</h4><p>Carriers charge the greater of actual weight or dimensional weight. A box that is 1 inch too large in every dimension adds $2&ndash;$5 per shipment in oversize charges. Over 10,000 DTC shipments, that is $20,000&ndash;$50,000. <a href="/work/sleepme">SleepMe&apos;s</a> packaging redesign eliminated oversize parcel fees across all 9 kit configurations by engineering every box to fit within standard carrier thresholds.</p></div></div>

          <div className="audit-step"><div className="audit-n">3</div><div><h4>Finish and decoration</h4><p>Every finish adds cost: foil stamping ($0.15&ndash;$0.50/unit at scale), embossing ($0.10&ndash;$0.30), spot UV ($0.10&ndash;$0.25), soft-touch lamination ($0.08&ndash;$0.20). At low volume, setup charges make these disproportionately expensive. A foil stamp that adds $0.20 at 10,000 units adds $3.00 at 500 units.</p></div></div>

          <div className="audit-step"><div className="audit-n">4</div><div><h4>Import duties and freight</h4><p>Packaging imported from China faces 3&ndash;7% duty depending on material classification (paper, plastic, metal). Ocean freight adds $0.05&ndash;$0.30 per unit depending on cubic volume. Air freight for rush orders adds $0.50&ndash;$3.00 per unit. These costs are invisible in the supplier quote but real in your landed cost.</p></div></div>

          <div className="audit-step"><div className="audit-n">5</div><div><h4>Assembly labor</h4><p>If the package requires hand insertion, tissue wrapping, card placement, or multi-step assembly, labor adds $0.25&ndash;$1.50 per unit depending on complexity and location. A package that takes 30 seconds to assemble at $18/hour labor costs $0.15. A package that takes 3 minutes costs $0.90.</p></div></div>

          <h2 id="when-premium-pays">When Premium Packaging Pays for Itself</h2>

          <p>Not every product needs a rigid box with foil stamping. The question is whether the incremental cost produces a measurable return.</p>

          <p><strong>Premium pays off when:</strong></p>
          <ul>
            <li>The product retails above $100 and ships via carrier network. A $3&ndash;$5 rigid box reduces shipping damage claims that cost $15&ndash;$40 each in reverse logistics.</li>
            <li>The product competes on shelf against established brands. Retail buyers evaluate packaging alongside the product. Weak packaging loses shelf placement.</li>
            <li>The unboxing experience generates social content. Consumer electronics and beauty products with strong unboxing drive organic reach that paid advertising cannot replicate.</li>
          </ul>

          <p><strong>Premium is a waste when:</strong></p>
          <ul>
            <li>The product retails below $25. At that price point, every dollar of packaging comes directly from already-thin margin.</li>
            <li>The brand is pre-product-market-fit. Spending $8 per box on a product you might reformulate in 6 months is burning cash on the wrong problem.</li>
            <li>The primary channel is Amazon. Amazon customers care about the product, not the box. SIOC-certified packaging that skips the overbox saves more money than a rigid box generates in perceived value.</li>
          </ul>

          <h2 id="reducing-cost-without-reducing-quality">How to Reduce Packaging Cost Without Reducing Quality</h2>

          <p>The seven levers that produce 15&ndash;30% cost reduction without touching brand perception:</p>

          <FadeIn>
          <div className="cd-grid">
            <div className="cd-card"><div className="cd-num">1</div><h3>DIM weight engineering</h3><p>Right-size every box to the nearest carrier threshold. This one change saved <a href="/work/sleepme">SleepMe</a> oversize fees across 9 kit configurations.</p></div>
            <div className="cd-card"><div className="cd-num">2</div><h3>Format transition</h3><p>Move from rigid to folding carton when the brand no longer needs the premium signal. <a href="/work/artilect">Artilect</a> saved 20% on landed cost with a rigid-to-carton transition.</p></div>
            <div className="cd-card"><div className="cd-num">3</div><h3>Finish engineering</h3><p>Replace foil stamping with metallic ink. Replace soft-touch lamination with matte varnish. Visual impact stays. Cost drops 30&ndash;50% on that line item.</p></div>
            <div className="cd-card"><div className="cd-num">4</div><h3>Insert simplification</h3><p>Replace molded inserts with die-cut corrugated or folded card stock. Per-unit savings of $0.30&ndash;$1.00 with minimal protection tradeoff for products under 2 lbs.</p></div>
            <div className="cd-card"><div className="cd-num">5</div><h3>Vendor consolidation</h3><p>Running boxes, inserts, and labels through one supplier eliminates 2&ndash;3 margin stacks and coordination overhead.</p></div>
            <div className="cd-card"><div className="cd-num">6</div><h3>Volume commitment</h3><p>Committing to 6&ndash;12 months of volume (not just one PO) earns 5&ndash;15% price breaks from most suppliers. The tradeoff is cash tied up in inventory.</p></div>
            <div className="cd-card"><div className="cd-num">7</div><h3>Dual sourcing</h3><p>Domestic for rush orders and small runs. International for planned production. The blended cost is lower than either source alone.</p></div>
          </div>
          </FadeIn>

          <h2 id="budgeting-framework">Packaging Budget Framework for New Products</h2>

          <p>If you are launching a product and need to budget packaging before you have quotes, use these ranges as planning numbers:</p>

          <table>
            <thead><tr><th>Phase</th><th>What It Covers</th><th>Budget Range</th></tr></thead>
            <tbody>
              <tr><td>Design and engineering</td><td>Structural design, dieline, 3D renders, production files</td><td>$2,000&ndash;$8,000</td></tr>
              <tr><td>Prototyping</td><td>Short-run samples for testing, investor demos, photography</td><td>$1,000&ndash;$5,000</td></tr>
              <tr><td>Tooling</td><td>Die-cutting tools, molds, plates</td><td>$500&ndash;$15,000</td></tr>
              <tr><td>First production run (1,000&ndash;5,000 units)</td><td>Materials, printing, finishing, assembly</td><td>$2,000&ndash;$25,000</td></tr>
              <tr><td>Freight and duties (international)</td><td>Ocean/air shipping, customs, duties</td><td>$500&ndash;$5,000</td></tr>
            </tbody>
          </table>

          <p><strong>Total packaging budget for a new product launch: $6,000&ndash;$58,000</strong> depending on format, volume, and sourcing. The median for consumer electronics brands Logic works with is $12,000&ndash;$25,000 for the first run including tooling.</p>

          <h2 id="faq" className="b-faq-h">FAQ</h2>

          <h3>How much does product packaging cost per unit?</h3>
          <p>$0.50&ndash;$2.00 for folding cartons at 5,000+ units. $3.00&ndash;$12.00 for rigid boxes. $0.30&ndash;$1.00 for thermoformed inserts. At low volumes (under 1,000), multiply these ranges by 2&ndash;5x.</p>

          <h3>What are the hidden costs of packaging?</h3>
          <p>DIM weight surcharges, tooling amortization, import duties (3&ndash;7%), warehouse storage, and assembly labor. Together these typically add 20&ndash;40% above the quoted per-unit price.</p>

          <h3>When is premium packaging worth the cost?</h3>
          <p>Above $100 retail (electronics) or $40 retail (beauty). Below $25, premium packaging eats margin without measurable return.</p>

          <h3>How much does packaging tooling cost?</h3>
          <p>$500&ndash;$2,000 for folding carton dies. $2,000&ndash;$6,000 for thermoform molds. $5,000&ndash;$15,000+ for injection molds. Tooling is a one-time cost that amortizes over production volume.</p>

          <h3>Should I source packaging domestically or internationally?</h3>
          <p>Domestic under 5,000 units or when you need delivery in under 4 weeks. International at 5,000+ for 30&ndash;50% per-unit savings but 8&ndash;14 week lead times.</p>

        </div>
      </article>

      <section className="guide-faq-section">
        <div className="guide-faq-inner">
          <h2 id="frequently-asked-questions">Frequently Asked Questions</h2>
          <GuideFaqAccordion items={[
            { q: 'How much does product packaging cost per unit?', a: '$0.50-$2.00 for folding cartons at 5,000+ units. $3.00-$12.00 for rigid boxes. At low volumes under 1,000, multiply by 2-5x. The range depends on format, material, finish, and sourcing country.' },
            { q: 'What are the hidden costs of product packaging?', a: 'DIM weight surcharges ($2-5/shipment for oversized boxes), tooling amortization, import duties (3-7%), warehousing, and assembly labor. Together these add 20-40% above the quoted per-unit price.' },
            { q: 'When does premium packaging pay for itself?', a: 'Above $100 retail for electronics (damage reduction) or $40 retail for beauty (perceived value). Below $25 retail, premium packaging eats margin without measurable return.' },
            { q: 'How much does packaging tooling cost?', a: 'Folding carton dies: $500-$2,000. Thermoform molds: $2,000-$6,000. Injection molds: $5,000-$15,000+. Tooling is one-time and amortizes across production volume.' },
            { q: 'Should I source packaging domestically or internationally?', a: 'Domestic under 5,000 units or when you need delivery in under 4 weeks. International at 5,000+ for 30-50% savings but 8-14 week lead times. Many brands run both.' },
          ]} />
        </div>
      </section>

      <div className="article gl">
        <div className="article-inner">
          <h2 id="related-reading">Related Reading</h2>
          <div className="guide-links">
            <a href="/work/artilect" className="guide-link-card">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7" /><path d="M9 7h8v8" /><path d="M5 5h6" /><path d="M5 19h14" /></svg>
              <div><h4>Artilect &mdash; 20% Cost, 95% Material Reduction</h4><p>How a phased format transition saved cost without changing brand perception.</p></div>
              <div className="guide-link-arrow">&rarr;</div>
            </a>
            <a href="/guides/packaging-cost-reduction" className="guide-link-card">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7" /><path d="M9 7h8v8" /><path d="M5 5h6" /><path d="M5 19h14" /></svg>
              <div><h4>Packaging Cost Reduction Guide</h4><p>The five hidden cost drivers and where brands typically save 15&ndash;30%.</p></div>
              <div className="guide-link-arrow">&rarr;</div>
            </a>
            <a href="/blog/packaging-cost-per-unit-benchmarks" className="guide-link-card">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7" /><path d="M9 7h8v8" /><path d="M5 5h6" /><path d="M5 19h14" /></svg>
              <div><h4>Packaging Cost Per Unit Benchmarks by Category</h4><p>Beauty, food, supplements, electronics, spirits. Real ranges and COGS percentages.</p></div>
              <div className="guide-link-arrow">&rarr;</div>
            </a>
          </div>
        </div>
      </div>

      <section className="cta-band gd">
        <div className="cta-band-inner">
          <h2 id="need-packaging-cost-analysis">Need a Packaging<br /><em>Cost Analysis?</em></h2>
          <p>Tell us your product, your volume, and your budget. We will tell you what the packaging should cost and where you are likely overpaying.</p>
          <a href="https://calendly.com/sean-logicagencyinc/30min" className="bt bo" target="_blank" rel="noopener noreferrer">Book a Meeting &rarr;</a>
        </div>
      </section>

      <FooterHome />
    </>
  );
}
