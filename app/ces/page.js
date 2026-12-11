import CESClient from './CESClient';

export const metadata = {
  title: 'Logic Agency at CES 2027 — Packaging & Supply Chain for Funded Hardware Brands',
  description: 'Meet Logic Agency at CES Jan 6-9. Fractional supply chain operations for funded hardware and consumer electronics brands. Book a 15-minute meeting.',
  robots: { index: true, follow: true },
  alternates: { canonical: '/ces' },
  openGraph: {
    title: 'Logic Agency at CES 2027 — Book a 15-Min Meeting',
    description: 'Packaging and supply chain operations for funded hardware brands. From prototype to retail-ready in 12 weeks. Jan 6-9, Las Vegas.',
    url: 'https://www.logicagencyinc.com/ces',
    type: 'website',
    siteName: 'Logic Agency Inc.',
    images: [{ url: 'https://www.logicagencyinc.com/images/og-ces-2027.jpg', width: 1200, height: 630, alt: 'Logic Agency at CES 2027 — Packaging and Supply Chain for Funded Hardware Brands' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Logic Agency at CES 2027 — Book a 15-Min Meeting',
    description: 'Packaging and supply chain for funded hardware brands. Prototype to retail-ready in 12 weeks. Jan 6-9, Las Vegas.',
    images: [{ url: 'https://www.logicagencyinc.com/images/og-ces-2027.jpg', alt: 'Logic Agency at CES 2027' }],
  },
};

export default function CESPage() {
  return <CESClient />;
}
