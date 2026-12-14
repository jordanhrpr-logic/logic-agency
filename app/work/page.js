import Nav from '@/components/Nav';
import FooterHome from '@/components/FooterHome';
import Image from 'next/image';

const caseStudies = [
  {
    slug: 'sleepme',
    name: 'SleepMe',
    tag: 'DTC Sleep Tech · Packaging System Design',
    description: 'Redesigned the ChiliPad packaging system — 9 kit variations, one modular system, zero oversize parcel fees across all configurations.',
    img: '/images/work/sleepme/boxes-flat-lay.jpeg',
    alt: 'SleepMe ChiliPad packaging system — all component boxes',
  },
  {
    slug: 'echo-water',
    name: 'Echo Water',
    tag: 'Consumer-Tech Wellness · CES Launch',
    description: 'Fixed a confusing unboxing, built the CES 2026 booth, and created a 4-format retail display program now in 10+ retail partners across 4 countries.',
    img: '/images/work/echo-water/display-family-studio.jpg',
    alt: 'Echo Water display family — backlit tower and shelf unit',
  },
  {
    slug: 'kale',
    name: 'Kale',
    tag: 'Venture-Backed Hardware · Prototype to Production',
    description: 'Turned a concept render into 90 prototype cases across two production runs in roughly four weeks for a venture-backed kids computer startup.',
    img: '/images/work/kale/cad-prototypes-exploded.jpg',
    alt: 'Kale device CAD and prototypes',
  },
  {
    slug: 'epicutis',
    name: 'Epicutis',
    tag: 'Premium Skincare · Enterprise Packaging Operations',
    description: 'Scaled from 3 to 21+ SKUs with 15% cost savings and a 90-day rolling inventory plan. Full packaging program ownership.',
    img: '/images/epicutis.jpg',
    alt: 'Epicutis premium skincare packaging by Logic Agency',
  },
  {
    slug: 'audio-enhancement',
    name: 'Audio Enhancement',
    tag: 'B2B Classroom Hardware · Supplier Transition',
    description: 'Supplier transition with 100% pilot-run QC pass rate and zero customer disruption. Doubled manufacturing capacity through managed factory change.',
    img: '/images/work/audio-enhancement/teacher-box-blue-bg.jpg',
    alt: 'Audio Enhancement teacher microphone packaging',
  },
  {
    slug: 'artilect',
    name: 'Artilect',
    tag: 'Performance Apparel · Cost Engineering',
    description: '20% packaging cost reduction and 95% material reduction. 3-phase transition from rigid box to engineered folding carton without compromising brand.',
    img: '/images/work/artilect-packaging.jpg',
    alt: 'Artilect performance apparel packaging',
  },
];

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Client Work — Logic Agency Inc.",
  "description": "Case studies from Logic Agency: packaging design, supply chain operations, and cost engineering for scaling consumer brands.",
  "url": "https://www.logicagencyinc.com/work",
  "mainEntity": caseStudies.map(cs => ({
    "@type": "Article",
    "name": cs.name,
    "description": cs.description,
    "url": `https://www.logicagencyinc.com/work/${cs.slug}`,
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Logic Agency", "item": "https://www.logicagencyinc.com" },
    { "@type": "ListItem", "position": 2, "name": "Client Work", "item": "https://www.logicagencyinc.com/work" },
  ],
};

export const metadata = {
  title: 'Client Work — Packaging & Supply Chain Case Studies | Logic Agency',
  description: 'Case studies from Logic Agency: packaging system design, supplier transitions, cost engineering, retail display programs, and prototype-to-production for scaling consumer brands.',
  keywords: 'packaging case studies, supply chain case studies, CPG packaging, hardware packaging, packaging cost reduction, retail display design',
  alternates: { canonical: 'https://www.logicagencyinc.com/work' },
  openGraph: {
    title: 'Client Work — Logic Agency',
    description: 'Packaging and supply chain case studies for scaling consumer brands.',
    url: 'https://www.logicagencyinc.com/work',
    type: 'website',
    images: [{ url: 'https://www.logicagencyinc.com/images/og-homepage.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Client Work — Logic Agency',
    description: 'Packaging and supply chain case studies for scaling consumer brands.',
  },
};

export default function WorkIndex() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Nav variant="guide" />

      <section className="b-hero gl">
        <div className="b-hero-inner">
          <div className="breadcrumb"><a href="/">Logic Agency</a> &nbsp;/&nbsp; Client Work</div>
          <h1>Client <span className="o">Work</span></h1>
          <p className="b-lede">From prototype to production. Packaging design, supply chain operations, and cost engineering for scaling consumer brands.</p>
        </div>
      </section>

      <section className="sc wh" style={{ padding: '60px 40px 100px' }}>
        <div className="si">
          <div className="cg" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '28px' }}>
            {caseStudies.map(cs => (
              <a key={cs.slug} href={`/work/${cs.slug}`} className="cc" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
                <div className="cm">
                  <Image src={cs.img} alt={cs.alt} width={800} height={500} sizes="(max-width: 800px) 100vw, 50vw" />
                </div>
                <div className="cb">
                  <div className="cn">{cs.tag}</div>
                  <h3>{cs.name}</h3>
                  <p>{cs.description}</p>
                  <span className="case-card-link">View Case Study &rarr;</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <FooterHome />
    </>
  );
}
