import Nav from '@/components/Nav';
import FooterHome from '@/components/FooterHome';
import GuideFaqAccordion from '@/components/GuideFaqAccordion';
import Image from 'next/image';
import BlogStickyToc from '@/components/BlogStickyToc';
import FadeIn from '@/components/FadeIn';

const faqs = [
  { question: 'How much does UN38.3 testing cost?', answer: 'UN38.3 testing typically runs $2,000-$5,000 per battery model. The cost depends on the number of cells, configurations (packed with equipment, contained in equipment, standalone), and whether you need testing for air transport classification. If you use an off-the-shelf battery with existing UN38.3 documentation from the cell manufacturer, you may not need to retest — but you still need the summary document on file.' },
  { question: 'What is the difference between Section I and Section II lithium batteries?', answer: 'Section II batteries are small lithium batteries that meet specific watt-hour and lithium content limits — under 100 Wh for lithium-ion, under 2g lithium content for lithium-metal. Most consumer electronics batteries qualify. Section II batteries can ship with less restrictive packaging and labeling than Section I. Section I applies to larger batteries that exceed those limits and requires full dangerous goods shipping procedures.' },
  { question: 'What happens if Amazon suspends my ASIN for battery documentation issues?', answer: 'ASIN suspension for battery non-compliance typically takes 2-4 weeks to resolve. You need to submit a corrected battery exemption sheet, UN38.3 test summary, and an appeal explaining your corrective action. During the hold, the product cannot be sold, which kills sales velocity and can cost you organic ranking. Prevention is significantly cheaper than recovery.' },
  { question: 'Can I ship lithium batteries by air freight?', answer: 'Yes, with restrictions. Section II lithium-ion batteries packed with or contained in equipment can ship as cargo on passenger and cargo aircraft. Standalone lithium-ion batteries over 100 Wh are restricted to cargo-only aircraft. All lithium batteries shipped by air must meet IATA Dangerous Goods Regulations and have proper packaging, labeling, and documentation. State of charge must be at or below 30% for standalone shipments.' },
  { question: 'Do I need a battery exemption sheet for every SKU?', answer: 'Yes. Each unique product configuration that contains a lithium battery needs its own battery exemption sheet. If the same battery is used in multiple products, the exemption sheet must reference each specific product. Amazon requires a battery exemption sheet per ASIN, and customs authorities may request one per shipment.' },
  { question: 'What markings are required on lithium battery packaging?', answer: 'At minimum: the UN lithium battery handling label (UN3481 for lithium-ion packed with equipment, UN3091 for lithium-metal), a Class 9 hazard label for Section I batteries, the shipper and consignee details, and a handling instruction indicating the package contains lithium batteries. The marks must be durable and legible. Retail packaging does not need the full dangerous goods markings, but master cartons and shipping containers do.' },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Lithium Battery Packaging Compliance for Consumer Electronics",
  "description": "UN38.3 testing, shipping classifications, packaging marking requirements, Amazon FBA battery documentation, and air freight restrictions for consumer electronics with lithium batteries.",
  "author": { "@type": "Person", "name": "Jordan Harper", "jobTitle": "Founder & CEO", "url": "https://www.logicagencyinc.com" },
  "publisher": { "@type": "Organization", "name": "Logic Agency Inc.", "url": "https://www.logicagencyinc.com" },
  "mainEntityOfPage": "https://www.logicagencyinc.com/blog/lithium-battery-packaging-compliance",
  "datePublished": "2026-12-14",
  "dateModified": "2026-12-14",
  "keywords": ["lithium battery packaging", "UN38.3 testing", "battery shipping requirements", "lithium battery compliance", "Amazon FBA battery documentation"]
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Logic Agency", "item": "https://www.logicagencyinc.com" },
    { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.logicagencyinc.com/blog" },
    { "@type": "ListItem", "position": 3, "name": "Lithium Battery Packaging Compliance", "item": "https://www.logicagencyinc.com/blog/lithium-battery-packaging-compliance" }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } }))
};

export const metadata = {
  title: 'Lithium Battery Packaging Compliance for Consumer Electronics — Logic Agency',
  description: 'UN38.3 testing costs $2,000-$5,000. Shipping classifications, packaging markings, Amazon FBA battery docs, and air freight restrictions for CE brands.',
  keywords: 'lithium battery packaging, UN38.3 testing cost, battery shipping requirements, lithium battery compliance, Amazon FBA battery documentation, lithium ion shipping, battery exemption sheet',
  alternates: { canonical: 'https://www.logicagencyinc.com/blog/lithium-battery-packaging-compliance' },
  openGraph: {
    title: 'Lithium Battery Packaging Compliance for Consumer Electronics',
    description: 'UN38.3 testing, shipping classifications, packaging markings, and Amazon FBA battery documentation for hardware brands.',
    url: 'https://www.logicagencyinc.com/blog/lithium-battery-packaging-compliance',
    type: 'article',
    publishedTime: '2026-12-14',
    authors: ['Jordan Harper'],
    images: [{ url: 'https://www.logicagencyinc.com/images/work/audio-enhancement/old-packaging-1.jpeg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lithium Battery Packaging Compliance for Consumer Electronics',
    description: 'UN38.3 testing, shipping classifications, and Amazon FBA battery docs for hardware brands.',
    images: ['https://www.logicagencyinc.com/images/work/audio-enhancement/old-packaging-1.jpeg'],
  },
};

const tocSections = [
  { id: 'why-lithium-battery-compliance-matters', label: 'Why This Matters' },
  { id: 'un38-3-testing', label: 'UN38.3 Testing' },
  { id: 'shipping-classifications', label: 'Shipping Classifications' },
  { id: 'packaging-marking-requirements', label: 'Marking Requirements' },
  { id: 'amazon-fba-battery-documentation', label: 'Amazon FBA Batteries' },
  { id: 'air-freight-restrictions', label: 'Air Freight Restrictions' },
  { id: 'common-failure-modes', label: 'Common Failures' },
  { id: 'how-logic-handles-battery-compliance', label: 'How Logic Helps' },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ ...articleSchema, image: 'https://www.logicagencyinc.com/images/work/audio-enhancement/old-packaging-1.jpeg', publisher: { ...articleSchema.publisher, logo: { '@type': 'ImageObject', url: 'https://www.logicagencyinc.com/images/og-homepage.jpg' } } }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Nav variant="guide" />

      <section className="b-hero gd">
        <div className="b-hero-inner">
          <div className="breadcrumb"><a href="/">Logic Agency</a> &nbsp;/&nbsp; <a href="/blog">Blog</a></div>
          <span className="b-tag">Hardware Operations</span>
          <h1>Lithium Battery Packaging Compliance for Consumer Electronics</h1>
          <p className="b-lede">Every consumer electronics product with a rechargeable battery ships with a compliance burden attached. UN38.3 testing, dangerous goods classification, packaging marks, Amazon battery exemption sheets, and air freight restrictions. Miss any one of them and you get held at customs, suspended on Amazon, or rejected by your 3PL. Here is what the requirements actually are.</p>
          <div className="b-meta">
            <span><strong>Jordan Harper, Logic Agency Inc.</strong></span>
            <span>Dec 2026</span>
            <span>12 min read</span>
          </div>
        </div>
      </section>

      <div className="b-feat">
        <Image src="/images/work/audio-enhancement/old-packaging-1.jpeg" alt="Consumer electronics packaging with lithium battery compliance labeling" className="b-feat-img" width={1200} height={630} sizes="100vw" priority />
      </div>

      <article className="article-with-sticky-toc gl">
        <BlogStickyToc sections={tocSections} />
        <div className="article-inner">

          <div className="b-takeaways">
            <p>Key Takeaways</p>
            <ul>
              <li>UN38.3 testing is required for every lithium battery before it can be shipped commercially. Cost: $2,000&ndash;$5,000 per battery model.</li>
              <li>Section II classification covers most consumer electronics batteries (under 100 Wh). It allows simpler packaging and labeling.</li>
              <li>Amazon requires a battery exemption sheet per ASIN. Missing documentation triggers listing suspension that takes 2&ndash;4 weeks to resolve.</li>
              <li>Air freight has a 30% state-of-charge limit for standalone lithium batteries. Packed with equipment is less restrictive.</li>
              <li>Master cartons need UN lithium battery handling labels and Class 9 hazard markings. Retail packaging does not.</li>
            </ul>
          </div>

          <h2 id="why-lithium-battery-compliance-matters">Why This Matters for Hardware Brands</h2>

          <p>Lithium battery regulations exist because lithium-ion cells can catch fire if damaged, short-circuited, or overcharged. The regulations are not theoretical. UPS and FedEx have both had aircraft incidents caused by improperly shipped lithium batteries. The result is a layered compliance system that touches testing, packaging, labeling, documentation, and shipping mode.</p>

          <p>For a hardware brand shipping a Bluetooth speaker, wireless headphones, smart home device, or any product with a rechargeable battery, compliance is not optional. It is a gate that opens or closes your access to air freight, Amazon FBA, international distribution, and retail partners.</p>

          <h2 id="un38-3-testing">UN38.3 Testing: The Foundation</h2>

          <p>UN38.3 is a set of eight tests that confirm a lithium cell or battery can withstand altitude simulation, thermal cycling, vibration, shock, external short circuit, impact, overcharge, and forced discharge without fire, explosion, or leakage.</p>

          <p>Every lithium battery must pass UN38.3 before it can be transported commercially. No exceptions. The testing must be performed by an accredited laboratory, and the results documented in a UN38.3 Test Summary that travels with the battery through the supply chain.</p>

          <FadeIn>
          <div className="callout">
            <p><strong>If you use an off-the-shelf battery cell or module,</strong> the cell manufacturer likely has UN38.3 documentation. Request it before you order. If the manufacturer cannot provide a UN38.3 Test Summary, do not use that cell. You will need the document for every shipment, every Amazon listing, and every customs entry.</p>
          </div>
          </FadeIn>

          <h3>What UN38.3 Testing Costs</h3>

          <table>
            <thead><tr><th>Battery Type</th><th>Cost Range</th><th>Timeline</th></tr></thead>
            <tbody>
              <tr><td>Single lithium-ion cell</td><td>$2,000&ndash;$3,000</td><td>4&ndash;6 weeks</td></tr>
              <tr><td>Battery pack (multiple cells)</td><td>$3,000&ndash;$5,000</td><td>6&ndash;8 weeks</td></tr>
              <tr><td>Multiple configurations</td><td>$4,000&ndash;$8,000+</td><td>8&ndash;10 weeks</td></tr>
            </tbody>
          </table>

          <p>If your cell manufacturer provides existing UN38.3 documentation, you skip the testing cost entirely. You still need the Test Summary on file and referenced in your shipping documents.</p>

          <h2 id="shipping-classifications">Shipping Classifications: Section I vs. Section II</h2>

          <p>The distinction between Section I and Section II determines how much packaging, labeling, and documentation your shipments require.</p>

          <div className="audit-step"><div className="audit-n">I</div><div><h4>Section I &mdash; Large Lithium Batteries</h4><p>Batteries that exceed the watt-hour or lithium content limits: over 100 Wh for lithium-ion, over 2g lithium content for lithium-metal. These require full dangerous goods shipping procedures: trained shippers, DG packaging, full documentation, Class 9 hazard labels, and cargo-aircraft-only restrictions for standalone batteries. Most consumer electronics do not fall into Section I.</p></div></div>

          <div className="audit-step"><div className="audit-n">II</div><div><h4>Section II &mdash; Small Lithium Batteries</h4><p>Batteries under 100 Wh (lithium-ion) or under 2g lithium content (lithium-metal). This covers the vast majority of consumer electronics: smartphones, headphones, speakers, wearables, smart home devices, tablets, handheld gaming devices. Section II batteries ship with simplified packaging requirements and reduced documentation, but still need the UN lithium battery handling label on master cartons.</p></div></div>

          <FadeIn>
          <div className="callout">
            <p><strong>Quick math:</strong> A typical 3.7V, 2,000 mAh lithium-ion battery is 7.4 Wh. Well under the 100 Wh limit. Even a laptop battery at 3.7V, 10,000 mAh is only 37 Wh. You have to get into power tools, e-bikes, or medical equipment before Section I becomes relevant.</p>
          </div>
          </FadeIn>

          <h2 id="packaging-marking-requirements">Packaging Marking Requirements</h2>

          <p>Lithium battery markings apply to the shipping container, not the retail box. Your retail packaging does not need dangerous goods labels. But the master carton, pallet, and any shipping container must carry the correct marks.</p>

          <h3>Required Marks for Section II (Most Consumer Electronics)</h3>

          <ul>
            <li><strong>UN lithium battery handling label.</strong> White diamond with red hatching border. Shows the UN number (UN3481 for lithium-ion packed with equipment, UN3091 for lithium-metal), shipper phone number, and a checkmark indicating the applicable configuration.</li>
            <li><strong>Shipper and consignee information.</strong> Name, address, and phone number of both parties on the master carton.</li>
            <li><strong>&ldquo;Contains lithium ion batteries&rdquo; statement.</strong> Clear text on the master carton exterior, visible without opening.</li>
          </ul>

          <h3>Additional Marks for Section I</h3>

          <ul>
            <li>Class 9 miscellaneous dangerous goods label (black and white diamond)</li>
            <li>Cargo Aircraft Only label (if applicable)</li>
            <li>Full shipper&rsquo;s declaration for dangerous goods</li>
            <li>Proper Shipping Name and UN number on the outer packaging</li>
          </ul>

          <h2 id="amazon-fba-battery-documentation">Amazon FBA Battery Documentation</h2>

          <p>Amazon has its own battery compliance layer on top of the transportation regulations. Every ASIN that contains a lithium battery needs a battery exemption sheet filed in Seller Central. Without it, the listing gets suspended.</p>

          <h3>What Amazon Requires Per ASIN</h3>

          <ul>
            <li><strong>Battery type:</strong> Lithium-ion or lithium-metal</li>
            <li><strong>Configuration:</strong> Contained in equipment, packed with equipment, or standalone</li>
            <li><strong>Watt-hour rating</strong> (lithium-ion) or <strong>lithium content</strong> (lithium-metal)</li>
            <li><strong>Number of batteries per product</strong></li>
            <li><strong>UN38.3 Test Summary</strong> on file</li>
            <li><strong>Battery exemption sheet</strong> (Amazon&rsquo;s template)</li>
          </ul>

          <p>File these before your first FBA shipment. If Amazon flags your product after it is already in FBA, the ASIN goes down while you resolve the documentation. That means zero sales during the hold period &mdash; typically 2&ndash;4 weeks for a first-time appeal.</p>

          <h2 id="air-freight-restrictions">Air Freight Restrictions</h2>

          <p>Lithium batteries face the strictest regulations in air freight. The rules differ by battery type, configuration, and whether the aircraft carries passengers.</p>

          <table>
            <thead><tr><th>Configuration</th><th>Passenger Aircraft</th><th>Cargo Aircraft</th></tr></thead>
            <tbody>
              <tr><td>Contained in equipment (Section II)</td><td>Allowed</td><td>Allowed</td></tr>
              <tr><td>Packed with equipment (Section II)</td><td>Allowed</td><td>Allowed</td></tr>
              <tr><td>Standalone (Section II)</td><td>Allowed with restrictions</td><td>Allowed</td></tr>
              <tr><td>Standalone (Section I, &gt;100 Wh)</td><td>Prohibited</td><td>Allowed with full DG</td></tr>
            </tbody>
          </table>

          <FadeIn>
          <div className="callout">
            <p><strong>State of charge limit:</strong> Standalone lithium-ion batteries (not installed in a device) shipped by air must be at a state of charge no greater than 30%. This applies to spare batteries, replacement batteries, and batteries shipped separately from the device. Batteries installed in the product (&ldquo;contained in equipment&rdquo;) do not have a state-of-charge requirement for air transport.</p>
          </div>
          </FadeIn>

          <h2 id="common-failure-modes">Common Failure Modes</h2>

          <div className="audit-step"><div className="audit-n">1</div><div><h4>Missing UN38.3 Test Summary</h4><p>The most common failure. The battery passed testing, but nobody requested the Test Summary document from the cell manufacturer. Without it on file, every shipment is non-compliant.</p></div></div>

          <div className="audit-step"><div className="audit-n">2</div><div><h4>Wrong UN number on master carton</h4><p>UN3481 is lithium-ion. UN3091 is lithium-metal. Using the wrong number creates a documentation mismatch that customs and carriers will catch.</p></div></div>

          <div className="audit-step"><div className="audit-n">3</div><div><h4>Battery exemption sheet not filed before FBA shipment</h4><p>Amazon does not always flag this immediately. The ASIN may sell for weeks before Amazon&rsquo;s compliance sweep catches it. The suspension hits hardest during peak sales periods.</p></div></div>

          <div className="audit-step"><div className="audit-n">4</div><div><h4>Standalone batteries shipped above 30% state of charge</h4><p>Spare batteries or replacement packs shipped by air must be at or below 30% SoC. If your factory ships them fully charged, your freight forwarder should catch it &mdash; but if they do not, the carrier or customs will.</p></div></div>

          <div className="audit-step"><div className="audit-n">5</div><div><h4>No trained shipper on record</h4><p>IATA requires that anyone who offers lithium batteries for air transport must have completed dangerous goods training. Your freight forwarder handles this for most brands, but if you ship direct from your warehouse, someone on staff needs the certification.</p></div></div>

          <h2 id="how-logic-handles-battery-compliance">How Logic Handles Battery Compliance</h2>

          <p>For hardware brands we work with, battery compliance is built into the packaging and logistics program from the beginning. We coordinate with the cell manufacturer to obtain UN38.3 documentation before the first production order. We spec the master carton markings into the packaging engineering files. We file the Amazon battery exemption sheets before the first FBA shipment.</p>

          <p>The <a href="/work/audio-enhancement">Audio Enhancement case study</a> is a good example. The product ships with a lithium-ion battery, requires <a href="/blog/fcc-certification-consumer-electronics">FCC certification</a>, and sells through both Amazon FBA and direct channels. The compliance documentation was set up in parallel with the packaging design &mdash; not as an afterthought.</p>

          <h2 id="faq" className="b-faq-h">FAQ</h2>

          <h3>How much does UN38.3 testing cost?</h3>
          <p>$2,000&ndash;$5,000 per battery model. If your cell manufacturer provides existing documentation, you may not need to retest.</p>

          <h3>What is the difference between Section I and Section II?</h3>
          <p>Section II covers small batteries under 100 Wh (lithium-ion) or 2g lithium content (lithium-metal). Most consumer electronics qualify. Section I covers larger batteries and requires full dangerous goods procedures.</p>

          <h3>What happens if Amazon suspends my ASIN for battery issues?</h3>
          <p>Expect a 2&ndash;4 week hold while you submit corrected documentation and an appeal. Zero sales during the hold.</p>

          <h3>Can I ship lithium batteries by air?</h3>
          <p>Yes, with restrictions. Batteries in devices ship freely. Standalone batteries over 100 Wh are cargo-aircraft-only. All standalone lithium-ion batteries shipped by air must be at 30% state of charge or below.</p>

          <h3>Do I need a battery exemption sheet for every ASIN?</h3>
          <p>Yes. Amazon requires a separate battery exemption sheet for each ASIN containing a lithium battery.</p>

          <h3>What markings go on the master carton?</h3>
          <p>UN lithium battery handling label (UN3481 or UN3091), shipper and consignee info, and a &ldquo;contains lithium ion batteries&rdquo; statement. Retail packaging does not need these marks.</p>

        </div>
      </article>

      <section className="guide-faq-section">
        <div className="guide-faq-inner">
          <h2 id="frequently-asked-questions">Frequently Asked Questions</h2>
          <GuideFaqAccordion items={[
            { q: 'How much does UN38.3 testing cost?', a: '$2,000-$5,000 per battery model. If your cell manufacturer provides existing documentation, you may skip testing entirely — but you still need the Test Summary on file.' },
            { q: 'What is the difference between Section I and Section II lithium batteries?', a: 'Section II covers small batteries under 100 Wh (lithium-ion) or 2g lithium content (lithium-metal). Most consumer electronics qualify. Section I covers larger batteries and requires full dangerous goods shipping procedures.' },
            { q: 'What happens if Amazon suspends my ASIN for battery documentation?', a: 'ASIN suspension takes 2-4 weeks to resolve. You submit corrected documentation and an appeal. Zero sales during the hold, plus potential organic ranking loss.' },
            { q: 'Can I ship lithium batteries by air freight?', a: 'Yes, with restrictions. Batteries contained in equipment ship on passenger and cargo aircraft. Standalone batteries over 100 Wh are cargo-only. All standalone lithium-ion batteries must be at 30% state of charge or below for air transport.' },
            { q: 'Do I need a battery exemption sheet for every Amazon ASIN?', a: 'Yes. Each ASIN containing a lithium battery needs its own exemption sheet filed in Seller Central before the first FBA shipment.' },
            { q: 'What markings are required on lithium battery packaging?', a: 'Master cartons need the UN lithium battery handling label, shipper/consignee details, and a "contains lithium batteries" statement. Retail packaging does not need dangerous goods markings.' },
          ]} />
        </div>
      </section>

      <div className="article gl">
        <div className="article-inner">
          <h2 id="related-reading">Related Reading</h2>
          <div className="guide-links">
            <a href="/work/audio-enhancement" className="guide-link-card">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7" /><path d="M9 7h8v8" /><path d="M5 5h6" /><path d="M5 19h14" /></svg>
              <div><h4>Audio Enhancement Case Study</h4><p>Packaging, compliance, and logistics for a classroom microphone with lithium batteries.</p></div>
              <div className="guide-link-arrow">&rarr;</div>
            </a>
            <a href="/blog/fcc-certification-consumer-electronics" className="guide-link-card">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7" /><path d="M9 7h8v8" /><path d="M5 5h6" /><path d="M5 19h14" /></svg>
              <div><h4>FCC Certification: Timeline, Cost &amp; What Delays It</h4><p>8&ndash;12 weeks and $3K&ndash;$15K+. The companion certification most hardware brands run in parallel.</p></div>
              <div className="guide-link-arrow">&rarr;</div>
            </a>
            <a href="/blog/hardware-packaging-amazon-fba" className="guide-link-card">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7" /><path d="M9 7h8v8" /><path d="M5 5h6" /><path d="M5 19h14" /></svg>
              <div><h4>Hardware Packaging That Survives Amazon FBA</h4><p>SIOC, DIM weight, prep fees, and designing for Amazon and retail together.</p></div>
              <div className="guide-link-arrow">&rarr;</div>
            </a>
          </div>
        </div>
      </div>

      <section className="cta-band gd">
        <div className="cta-band-inner">
          <h2 id="shipping-lithium-batteries">Shipping a Product With<br /><em>Lithium Batteries?</em></h2>
          <p>Logic manages the full compliance package for hardware brands &mdash; UN38.3 documentation, packaging marks, Amazon battery exemption sheets, and freight coordination. One team, one retainer.</p>
          <div className="cta-btns">
            <a href="https://calendly.com/sean-logicagencyinc/30min" className="bt bo" target="_blank" rel="noopener noreferrer">Book a Meeting &rarr;</a>
            <a href="mailto:jordan@logicagencyinc.com?subject=Lithium%20Battery%20Compliance" className="bt bg">Start a Conversation &rarr;</a>
          </div>
        </div>
      </section>

      <FooterHome />
    </>
  );
}
