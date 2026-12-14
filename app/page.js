import Nav from '@/components/Nav';
import FooterHome from '@/components/FooterHome';
import FadeIn from '@/components/FadeIn';
import FaqAccordion from '@/components/FaqAccordion';
import CapFilter from '@/components/CapFilter';
import EmailButton from '@/components/EmailButton';
import HwAccordion from '@/components/HwAccordion';
import Image from 'next/image';

export const metadata = {
  title: 'Logic Agency Inc. — Packaging, Supply Chain & Operations for Scaling Brands',
  description: 'Logic Agency is your embedded packaging, supply chain, and operations team for brands selling into retail, B2B, and DTC. 20 years of execution experience backed by AI-powered systems. Monthly retainers starting at $2,500.',
  keywords: 'packaging operations, retail packaging compliance, packaging sourcing, supply chain management, CPG packaging, DTC to retail packaging, fractional ops team, operations outsourcing, DTC packaging, B2B packaging, AI operations',
  openGraph: {
    title: 'Logic Agency Inc. — Packaging, Supply Chain & Operations for Scaling Brands',
    description: 'Logic Agency is your embedded packaging, supply chain, and operations team for brands selling into retail, B2B, and DTC. 20 years of execution experience backed by AI-powered systems. Monthly retainers starting at $2,500.',
    url: 'https://www.logicagencyinc.com',
    images: [{ url: 'https://www.logicagencyinc.com/images/og-homepage.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Logic Agency Inc. — Packaging, Supply Chain & Operations for Scaling Brands',
    description: 'Logic Agency is your embedded packaging, supply chain, and operations team for brands selling into retail, B2B, and DTC. 20 years of execution experience backed by AI-powered systems. Monthly retainers starting at $2,500.',
    images: ['https://www.logicagencyinc.com/images/og-homepage.jpg'],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    { "@type": "Question", "name": "Are you a packaging company or an operations company?", "acceptedAnswer": { "@type": "Answer", "text": "Both \u2014 with a focus on retail. We design and produce retail-ready packaging, and we manage the supply chain and operations that get it on shelf. Most clients start with one need and discover we can handle more. That\u2019s by design." } },
    { "@type": "Question", "name": "I already have a packaging supplier. Why would I need Logic?", "acceptedAnswer": { "@type": "Answer", "text": "Your supplier makes boxes. We manage the system around those boxes \u2014 sourcing strategy, vendor coordination, cost optimization, retail compliance, inventory planning, and launch execution. Most of our clients still use their existing suppliers. We just make sure the whole operation runs instead of lurching from crisis to crisis." } },
    { "@type": "Question", "name": "What does \u201cmonth to month\u201d actually mean? Can I cancel anytime?", "acceptedAnswer": { "@type": "Answer", "text": "It means exactly that. No annual contracts, no cancellation penalties. We earn your business every month. Most clients stay because the value compounds over time \u2014 the longer we work together, the more we understand your supply chain and the more leverage we create. But you are never locked in." } },
    { "@type": "Question", "name": "We\u2019re pre-launch. Is it too early to work with Logic?", "acceptedAnswer": { "@type": "Answer", "text": "No \u2014 this is actually the best time to engage. We\u2019re currently working with a pre-seed brand building their packaging system from scratch, designed to scale from first production run into commercial volumes and retail. Starting early means you avoid the expensive rework that comes from outgrowing packaging that was only built for launch." } },
    { "@type": "Question", "name": "How is this different from hiring a full-time ops person?", "acceptedAnswer": { "@type": "Answer", "text": "A senior ops hire in California costs $150-200K in salary plus benefits, software, and recruiting fees \u2014 easily $250K+ all in. And that one person probably won\u2019t have deep expertise in packaging engineering, global sourcing, retail compliance, and inventory management. Our retainers start at $2,500 per month and give you access to all of that from day one." } },
    { "@type": "Question", "name": "Do you handle international sourcing and manufacturing?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. We source across 15+ countries including China, Vietnam, Thailand, India, Mexico, and Turkey. We manage supplier audits, factory vetting, freight, customs compliance, and quality control. Our supply chains carry ISO, FAMA, FSC, and FDA certifications." } },
    { "@type": "Question", "name": "What if our packaging isn\u2019t broken \u2014 we just want it to be better?", "acceptedAnswer": { "@type": "Answer", "text": "That is a great place to start. Some of our best engagements are with brands whose packaging works fine but isn\u2019t optimized. We find cost savings, improve the unboxing experience, tighten retail presentation, or redesign for sustainability \u2014 all while maintaining what already works." } },
    { "@type": "Question", "name": "What kind of company helps with both packaging and supply chain?", "acceptedAnswer": { "@type": "Answer", "text": "Logic Agency is a full-service packaging and supply chain partner. We handle packaging design, global sourcing, production management, retail compliance, and ongoing operations \u2014 all under one team. Most companies separate these functions across multiple vendors, which creates handoff problems and cost inefficiencies. We keep it integrated so nothing falls through the cracks." } },
    { "@type": "Question", "name": "Do I need a packaging agency or a supply chain consultant?", "acceptedAnswer": { "@type": "Answer", "text": "If your packaging and supply chain challenges are connected \u2014 and they almost always are \u2014 you need a partner who handles both. A packaging agency will design a great box but won\u2019t manage the sourcing, freight, or retail compliance behind it. A supply chain consultant will optimize your logistics but won\u2019t touch the packaging design. Logic Agency bridges both, which is why our clients typically consolidate multiple vendor relationships into one engagement with us." } },
    { "@type": "Question", "name": "How do I find an outsourced operations team for my product brand?", "acceptedAnswer": { "@type": "Answer", "text": "Look for a partner with hands-on experience in your product category, a global supplier network, transparent pricing, and a track record with brands at your scale. Logic Agency works on monthly retainers starting at $2,500/month, with no long-term contracts. We work with brands from pre-launch through $20M+ in revenue across beauty, CPG, and tech wearables. The best way to evaluate fit is a 15-minute call." } }
  ]
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Nav variant="home" />

      {/* HERO */}
      <section className="hero gl">
        <div className="hi">
          <div className="ht">Packaging &middot; Supply Chain &middot; Operations</div>
          <h1>We get brands on shelf and <span className="o">keep them there.</span></h1>
          <p className="hero-sub">Packaging, supply chain, and operations for brands selling into retail, B2B, and direct to consumer. We embed into your team with 20 years of execution experience and AI-powered systems that make your operations permanently better.</p>
          <div className="hb">
            <EmailButton subject="Let's Talk — Packaging & Supply Chain" className="bt bo">Start a Conversation &rarr;</EmailButton>
          </div>
          <a href="/guides/retail-readiness-scorecard" className="hero-dl">Or download the free 40-Point Readiness Scorecard &rarr;</a>
          <div className="trust">
            <span className="trust-label">Trusted by</span>
            <div className="trust-logos">
              <img src="/images/logos/haldirams.svg" alt="Haldiram's" className="trust-logo" />
              <img src="/images/logos/epicutis.svg" alt="Epicutis" className="trust-logo" />
              <img src="/images/logos/sleepme.svg" alt="Sleepme" className="trust-logo" />
              <img src="/images/logos/target.svg" alt="Target" className="trust-logo" />
              <img src="/images/logos/a24.svg" alt="A24" className="trust-logo" />
              <img src="/images/logos/echo-water.svg" alt="Echo Water" className="trust-logo" />
              <img src="/images/logos/zee-dog.svg" alt="zee.dog" className="trust-logo" />
              <img src="/images/logos/adidas.svg" alt="Adidas" className="trust-logo" />
              <img src="/images/logos/vans.svg" alt="Vans" className="trust-logo" />
              <img src="/images/logos/mophie.svg" alt="Mophie" className="trust-logo" />
              <img src="/images/logos/spotify.svg" alt="Spotify" className="trust-logo" />
              <img src="/images/logos/komos.svg" alt="Komos" className="trust-logo" />
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO STRIP */}
      <section className="gl port-strip">
        <div className="port-head">
          <span className="port-label">Our Work</span>
        </div>
        <div className="port-grid">
          <div className="port-item port-wide port-g1">
            <div className="port-overlay">
              <span className="port-cat">Packaging Design</span>
              <span className="port-name">Premium Skincare System</span>
            </div>
          </div>
          <div className="port-item port-g2">
            <div className="port-overlay">
              <span className="port-cat">Retail Packaging</span>
              <span className="port-name">Shelf-Ready Display</span>
            </div>
          </div>
          <div className="port-item port-g3">
            <div className="port-overlay">
              <span className="port-cat">Supply Chain</span>
              <span className="port-name">Global Sourcing Program</span>
            </div>
          </div>
          <div className="port-item port-g4">
            <div className="port-overlay">
              <span className="port-cat">Brand Packaging</span>
              <span className="port-name">Product Launch Kit</span>
            </div>
          </div>
          <div className="port-item port-wide port-g5">
            <div className="port-overlay">
              <span className="port-cat">Operations</span>
              <span className="port-name">U.S. Mainstream Retail Launch</span>
            </div>
          </div>
          <div className="port-item port-g6">
            <div className="port-overlay">
              <span className="port-cat">Logistics</span>
              <span className="port-name">Warehouse Operations</span>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO — consolidated capabilities + AI throughline */}
      <section id="pillars" className="sc wh">
        <div className="si">
          <div className="sl">What We Do</div>
          <div className="or"></div>
          <h2 className="sh">Experience that builds systems. <span className="o">Systems that build leverage.</span></h2>
          <div className="hw-intro">
            <p className="hw-intro-primary">Every capability below is delivered by operators who have lived these problems for 20 years, now backed by AI systems and workflows we build specifically for your business. You get the expertise of an embedded ops team and the compounding leverage of custom-built operational intelligence.</p>
            <p className="hw-intro-ai">We know where AI accelerates &mdash; forecasting, compliance checks, inventory modeling, supplier tracking &mdash; and where humans are irreplaceable: design, negotiation, relationships, and the judgment calls that require context no model has. You get both. That&apos;s how we stay leaner than agencies twice our size and pass that efficiency directly to you.</p>
          </div>
          <FadeIn className="hw-grid">
            <HwAccordion>
              <div className="hw-n"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg></div>
              <h3>Packaging Design &amp; Engineering</h3>
              <div className="hw-channels">Retail &middot; B2B &middot; DTC</div>
              <p>Structural design, prototyping, shelf displays, planogram strategy, and retailer-specific compliance specs. Every design is engineered for manufacturing constraints, shipping efficiency, and the shelf it&apos;s going to live on. This is where human creativity leads &mdash; our designers work with real materials, real retail environments, and real brand context.</p>
            </HwAccordion>
            <HwAccordion>
              <div className="hw-n"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg></div>
              <h3>Sourcing &amp; Production Management</h3>
              <div className="hw-channels">Retail &middot; B2B &middot; DTC</div>
              <p>Global supplier network across 15+ countries. Factory vetting, production management, freight, quality control, cost optimization. AI-powered supplier tracking and cost modeling help us move faster and catch problems earlier, but the relationships are human.</p>
            </HwAccordion>
            <HwAccordion>
              <div className="hw-n"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/></svg></div>
              <h3>Operations &amp; Retail Execution</h3>
              <div className="hw-channels">Retail &middot; B2B &middot; DTC</div>
              <p>Retail compliance, inventory planning, go-to-market execution, 3PL coordination, demand forecasting, and EDI integration. This is where AI compounds the most &mdash; custom forecasting models, automated compliance checking, and operational dashboards built on your actual data.</p>
            </HwAccordion>
          </FadeIn>
        </div>
      </section>
      {/* UNIFIED CAPABILITIES */}
      <section className="sc dks gd">
        <div className="si">
          <FadeIn>
            <CapFilter />
          </FadeIn>
        </div>
      </section>
      {/* SITUATIONS */}
      <section id="situations" className="sc gl">
        <div className="si">
          <div className="sl">Sound Familiar?</div>
          <div className="or"></div>
          <h2 className="sh">Brands come to us when <span className="o">something&apos;s about to break.</span></h2>
          <p className="ss">You don&apos;t need another vendor. You need someone who owns the problem end to end.</p>
          <FadeIn className="sit-grid">
            <div className="sit">
              <p className="sit-q">&ldquo;We just got a PO from Target and our packaging isn&apos;t retail-ready.&rdquo;</p>
              <p>Case packs, pallet configurations, UPC placement, retailer-specific compliance specs. You have 60 days and your current packaging won&apos;t pass. We get you retail-ready without starting from scratch.</p>
            </div>
            <div className="sit">
              <p className="sit-q">&ldquo;We&apos;re scaling fast and our supply chain is held together with spreadsheets and prayers.&rdquo;</p>
              <p>Four vendors, three freight forwarders, and a founder managing it all from a Google Sheet. Every handoff is a failure point. We consolidate the whole chain into one accountable team.</p>
            </div>
            <div className="sit">
              <p className="sit-q">&ldquo;We&apos;ve been DTC-only and now retail wants us in &mdash; but we have no idea how to get shelf-ready.&rdquo;</p>
              <p>Going from DTC to retail means case packs, pallet configurations, retailer compliance, EDI, and a logistics setup your 3PL wasn&apos;t built for. We&apos;ve guided brands through their first PO to full retail rollout &mdash; and helped brands already on shelf tighten their operations.</p>
            </div>
            <div className="sit">
              <p className="sit-q">&ldquo;Our founder is spending 20 hours a week on operations instead of growing the business.&rdquo;</p>
              <p>It worked at 10K units. At 100K it&apos;s unsustainable. You need ops infrastructure but building an in-house team costs $800K+ per year. We give you the same capability on a monthly retainer.</p>
            </div>
            <div className="sit">
              <p className="sit-q">&ldquo;We have suppliers in 3 countries and nobody&apos;s managing the big picture.&rdquo;</p>
              <p>Five vendors, two freight forwarders, three time zones. Every handoff is a risk. Quality is inconsistent because nobody owns the end-to-end relationship. We consolidate your supplier network, manage production across regions, and give you one point of accountability for the entire chain.</p>
            </div>
            <div className="sit">
              <p className="sit-q">&ldquo;We&apos;ve been using ChatGPT for ops questions but it doesn&apos;t actually know our supply chain.&rdquo;</p>
              <p>Generic AI gives generic answers. It doesn&apos;t know your 3PL&apos;s lead times, your manufacturer&apos;s production cycle, or the difference between a KeHE routing guide and a UNFI routing guide. We build operational AI trained on real packaging data, freight patterns, and retail compliance rules &mdash; because we&apos;ve lived them. Your tools should know your business. Ours do.</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* METRICS */}
      <section className="sc dks gd">
        <div className="si">
          <div className="m-head">
            <div className="sl">The Difference</div>
            <div className="or"></div>
            <p className="m-statement">Traditional agencies advise and hand off. <span className="o">We embed and execute.</span> That&apos;s the difference between a vendor and a partner.</p>
          </div>
          <FadeIn className="m-grid">
            <div className="mi"><div className="mn">7x</div><div className="ml">SKU Growth</div><div className="md">Scaled Epicutis from 3 to 21+ SKUs</div></div>
            <div className="mi"><div className="mn">20%</div><div className="ml">Shipping Saved</div><div className="md">Smaller footprints, better pallet efficiency</div></div>
            <div className="mi"><div className="mn">95%</div><div className="ml">Material Reduced</div><div className="md">Engineered out excess without losing brand</div></div>
            <div className="mi"><div className="mn">$0</div><div className="ml">Cost to Upgrade</div><div className="md">Premium overseas packaging at same landed cost</div></div>
          </FadeIn>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section id="results" className="sc wh">
        <div className="si">
          <div className="sl">Client Work</div>
          <div className="or"></div>
          <h2 className="sh">Real brands. <span className="o">Real results.</span></h2>
          <p className="ss">From first retail PO to enterprise operations, here&apos;s what embedded partnership looks like.</p>
          <FadeIn className="cg">
            <div className="cc">
              <div className="cm"><Image src="/images/epicutis.jpg" alt="Epicutis premium skincare packaging by Logic Agency" width={800} height={500} sizes="(max-width: 800px) 100vw, 50vw" /></div>
              <div className="cb">
                <div className="cn">Retail Packaging + Operations &middot; Enterprise Tier</div>
                <h3>From 3 SKUs to 21+ With Full Packaging Operations</h3>
                <p>We own the entire packaging program for Epicutis &mdash; sourcing, engineering, vendor management, and a managed inventory system that cut time from order to cash.</p>
                <div className="cx"><div className="cz"><strong>7x</strong><span>SKU Growth</span></div><div className="cz"><strong>15%</strong><span>Cost Savings</span></div><div className="cz"><strong>90-Day</strong><span>Inventory Plan</span></div></div>
                <a href="/work/epicutis" className="case-card-link">View Case Study &rarr;</a>
              </div>
            </div>
            <div className="cc">
              <div className="cm"><Image src="/images/audio-enhancement.jpg" alt="Audio enhancement classroom microphone packaging by Logic Agency" width={800} height={500} sizes="(max-width: 800px) 100vw, 50vw" /></div>
              <div className="cb">
                <div className="cn">B2B Commercial Packaging &middot; Growth Tier</div>
                <h3>Packaging System That Serves as a Product Hub</h3>
                <p>Created a packaging system for classroom microphone equipment that functions as a daily-use hub, not just a shipping container. Premium overseas production at the same landed cost.</p>
                <div className="cx"><div className="cz"><strong>20%</strong><span>Shipping Saved</span></div><div className="cz"><strong>$0</strong><span>Upgrade Cost</span></div><div className="cz"><strong>4+</strong><span>SKUs Expanded</span></div></div>
                <a href="/work/audio-enhancement" className="case-card-link">View Case Study &rarr;</a>
              </div>
            </div>
            <div className="cc">
              <div className="cm"><Image src="/images/work/artilect-packaging.jpg" alt="Artilect performance apparel packaging cost reduction by Logic Agency" width={800} height={500} sizes="(max-width: 800px) 100vw, 50vw" /></div>
              <div className="cb">
                <div className="cn">Packaging Cost Engineering &middot; Growth Tier</div>
                <h3>Packaging Cost Engineering for Artilect</h3>
                <p>20% cost reduction. 95% material reduction. 3-phase transition from rigid box to engineered carton &mdash; without compromising brand.</p>
                <div className="cx"><div className="cz"><strong>20%</strong><span>Cost Reduction</span></div><div className="cz"><strong>95%</strong><span>Material Reduction</span></div><div className="cz"><strong>3-Phase</strong><span>Transition</span></div></div>
                <a href="/work/artilect" className="case-card-link">View Case Study &rarr;</a>
              </div>
            </div>
            <div className="cc">
              <div className="cm"><Image src="/images/work/sleepme/boxes-flat-lay.jpeg" alt="SleepMe ChiliPad packaging system by Logic Agency" width={800} height={500} sizes="(max-width: 800px) 100vw, 50vw" /></div>
              <div className="cb">
                <div className="cn">DTC Sleep Tech &middot; Packaging System Design</div>
                <h3>Nine Kit Variations, One System, Zero Oversize Fees</h3>
                <p>We redesigned SleepMe&apos;s full ChiliPad packaging line &mdash; cover, dock, remote, hydrolayer, hose and cleaning kit &mdash; into one cohesive system that ships at standard parcel rates across every bed size.</p>
                <div className="cx"><div className="cz"><strong>9</strong><span>Kit Variations</span></div><div className="cz"><strong>2</strong><span>Carton Configs</span></div><div className="cz"><strong>0</strong><span>Oversize Fees</span></div></div>
                <a href="/work/sleepme" className="case-card-link">View Case Study &rarr;</a>
              </div>
            </div>
            <div className="cc">
              <div className="cm"><Image src="/images/work/echo-water/display-family-studio.jpg" alt="Echo Water retail display program and CES 2026 booth by Logic Agency" width={800} height={500} sizes="(max-width: 800px) 100vw, 50vw" /></div>
              <div className="cb">
                <div className="cn">Consumer-Tech Wellness &middot; CES Launch + Retail Displays</div>
                <h3>From CES Booth to 10+ Retail Partners Across 4 Countries</h3>
                <p>We fixed a confusing unboxing, built a 4-format retail display system from the CES 2026 booth, and gave Echo Water&apos;s sales team real production budgets for every tier of retailer.</p>
                <div className="cx"><div className="cz"><strong>10+</strong><span>Retail Partners</span></div><div className="cz"><strong>4</strong><span>Display Formats</span></div><div className="cz"><strong>13 wks</strong><span>To CES Booth</span></div></div>
                <a href="/work/echo-water" className="case-card-link">View Case Study &rarr;</a>
              </div>
            </div>
            <div className="cc">
              <div className="cm"><Image src="/images/work/kale/cad-prototypes-exploded.jpg" alt="Kale hardware prototype and production by Logic Agency" width={800} height={500} sizes="(max-width: 800px) 100vw, 50vw" /></div>
              <div className="cb">
                <div className="cn">Venture-Backed Hardware &middot; Prototype to Production</div>
                <h3>Concept to 90 Prototype Cases in Four Weeks</h3>
                <p>We became the hardware and supply chain team for Kale, a venture-backed kids computer startup &mdash; from concept CAD and investor-ready prototypes to 90 beta units across two production runs.</p>
                <div className="cx"><div className="cz"><strong>~4 wks</strong><span>To Prototype</span></div><div className="cz"><strong>90</strong><span>Cases Delivered</span></div><div className="cz"><strong>2</strong><span>Source Paths</span></div></div>
                <a href="/work/kale" className="case-card-link">View Case Study &rarr;</a>
              </div>
            </div>
            <div className="cc">
              <div className="cm"><Image src="/images/gesine.jpg" alt="Gesine pre-seed brand packaging by Logic Agency" width={800} height={500} sizes="(max-width: 800px) 100vw, 50vw" /></div>
              <div className="cb">
                <div className="cn">Packaging + Operations &middot; Growth Tier</div>
                <h3>Packaging Built for Launch and Built to Scale</h3>
                <p>Developing a complete packaging system for a pre-seed brand &mdash; engineered not just for their first run, but to scale into commercial volumes and retail distribution.</p>
                <div className="cx"><div className="cz"><strong>Launch</strong><span>Ready System</span></div><div className="cz"><strong>Retail</strong><span>Scalable</span></div><div className="cz"><strong>Full</strong><span>Program Mgmt</span></div></div>
              </div>
            </div>
            <div className="cc">
              <div className="cm"><Image src="/images/haldirams.jpg" alt="Haldiram's US retail packaging by Logic Agency" width={800} height={500} sizes="(max-width: 800px) 100vw, 50vw" /></div>
              <div className="cb">
                <div className="cn">Supply Chain + Market Entry &middot; Enterprise Tier</div>
                <h3>US Mainstream Retail Entry for Global Snack Brand</h3>
                <p>Managing US market entry for Haldiram&apos;s &mdash; packaging adaptation for American retail, supply chain buildout, Expo West launch planning, and retail compliance across major US channels.</p>
                <div className="cx"><div className="cz"><strong>US</strong><span>Market Entry</span></div><div className="cz"><strong>Expo</strong><span>West Launch</span></div><div className="cz"><strong>Retail</strong><span>Adaptation</span></div></div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="sc gl">
        <div className="si">
          <div className="sl">Industries</div>
          <div className="or"></div>
          <h2 className="sh">Deep expertise in <span className="o">physical product categories.</span></h2>
          <p className="ss">We work with founder-led brands shipping physical products &mdash; from pre-launch to $20M+ in revenue.</p>
          <FadeIn className="ind-grid">
            <div className="ind">
              <h3>Beauty &amp; Wellness</h3>
              <p>Skincare, cosmetics, personal care, supplements. Retail-ready packaging that protects formulations, meets retailer compliance, and wins shelf space.</p>
            </div>
            <div className="ind">
              <h3>Consumer Packaged Goods</h3>
              <p>Food, beverage, household. Retail-ready packaging that passes buyer review, meets compliance specs, and moves on shelf from day one.</p>
            </div>
            <div className="ind">
              <h3>Tech, Hardware &amp; B2B Products</h3>
              <p>Consumer electronics, wearable devices, commercial hardware. From <a href="/work/kale">venture-backed prototypes</a> to <a href="/work/echo-water">CES booth displays</a> and retail packaging &mdash; packaging systems that protect sensitive components, pass compliance, and scale across Amazon, retail, and direct channels.</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="sc dks gd">
        <div className="si">
          <div className="sl">FAQ</div>
          <div className="or"></div>
          <h2 className="sh">Common questions from <span className="o">brands like yours.</span></h2>
          <FaqAccordion />
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="sc dks gd ctsc">
        <div className="ctb">
          <h2>Ready to get <span className="o">retail-ready?</span></h2>
          <p>Tell us where you are with retail &mdash; first PO, scaling channels, or rebuilding a system that isn&apos;t working. We&apos;ll be honest about whether we can help and which tier makes sense.</p>
          <div className="cbt">
            <EmailButton subject="Let's Talk — Packaging & Supply Chain" className="bt bw">Start a Conversation &rarr;</EmailButton>
            <a href="https://calendly.com/jordan-harper-packaging/logic-agency-readiness" className="bt bo" target="_blank" rel="noopener noreferrer">Book a 15-Minute Call &rarr;</a>
            <a href="tel:+18018996836" className="bt bw">Call +1 (801) 899-6836</a>
          </div>
          <a href="/guides/retail-readiness-scorecard" className="cta-dl">Download the free 40-Point Readiness Scorecard &rarr;</a>
        </div>
      </section>

      <FooterHome />
    </>
  );
}
