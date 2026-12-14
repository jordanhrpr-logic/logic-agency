import Nav from '@/components/Nav';
import FooterHome from '@/components/FooterHome';
import GuideFaqAccordion from '@/components/GuideFaqAccordion';
import Image from 'next/image';

const baseUrl = 'https://www.logicagencyinc.com';

export const caseStudyDerivedPosts = {
  'supplier-transition-strategy-scaling-brands': {
    tag: 'Supplier Strategy',
    title: 'How to Switch Suppliers Without Disrupting Production',
    shortTitle: 'Switching Suppliers',
    metaTitle: 'How to Switch Suppliers: The CPG Transition Playbook',
    description: 'Switch manufacturers without supply gaps or quality drift. Parallel-run framework: containment, qualification, pilot QC, and cutover in 60-120 days.',
    keywords: 'supplier transition strategy, manufacturing partner transition, supplier transition scaling brands, supplier quality containment, switching suppliers CPG, vendor transition plan, factory transition, changing manufacturers',
    image: '/images/work/audio-enhancement/teacher-box-blue-bg.jpg',
    imageAlt: 'Audio Enhancement product packaging used as a supplier transition case study',
    time: '11 min read',
    published: '2026-06-22',
    modified: '2026-12-14',
    primaryKeyword: 'supplier transition strategy',
    proofHref: '/work/audio-enhancement',
    proofTitle: 'Audio Enhancement supplier transition',
    proofCopy: 'Audio Enhancement had outgrown the factory behind a visible classroom product component. Logic stabilized current inventory, managed pilot-run QC, and helped move the product toward a manufacturing base built for the next stage of scale.',
    takeaways: [
      'A supplier transition should start before quality drift becomes customer-facing.',
      'The safest transition runs containment, new supplier qualification, and pilot-run QC in parallel.',
      'The first supplier that helps launch a product is not always the supplier that can support scale.',
      'A backup supplier is not qualified until it has completed a real production run, not just a sample.',
      'The goal is operational continuity: customers should not feel the factory change.',
    ],
    sections: [
      {
        h2: 'What Is a Supplier Transition Strategy?',
        body: [
          'A supplier transition strategy is the operating plan for moving production from one supplier to another without creating a supply gap, quality drift, or customer-facing disruption. It covers current inventory, supplier qualification, sample development, pilot production, QC standards, and the handoff between factories.',
          'Most brands treat supplier change as a sourcing project. That is too narrow. The supplier is only one part of the system. The product still needs to ship. Existing inventory still needs to be inspected. Customers still expect the product to look and perform the same.',
          'That is why the safest supplier transition has two tracks: contain the current issue and build the next supplier path at the same time.',
        ],
      },
      {
        h2: 'The First Signal Is Usually Quality Drift',
        body: [
          'Brands rarely decide to change suppliers when everything is calm. The trigger is usually inconsistency: finish variation, slower lead times, batch-to-batch differences, or a supplier that starts missing details it used to manage well.',
          'That does not always mean the supplier became bad. Often it means the business changed. A factory that can support 5,000 units may not be the right factory at 50,000 units. The capabilities that made it useful early can become constraints later.',
          'Audio Enhancement is a clean example. The visible component was small, but the customer saw it every day. Once the finish and craftsmanship started to drift, the risk was not just supplier performance. It was product perception.',
        ],
      },
      {
        h2: 'Containment Comes Before Replacement',
        body: [
          'When quality issues are already inside the system, a new supplier does not fix the product already produced. The first move is containment.',
          'Containment means inspecting existing inventory, removing nonconforming units, documenting what is usable, and protecting packout before the customer sees the problem. It is not strategic work on paper. It is physical operating work.',
          'This is where many transitions fail. The brand focuses on the next supplier while existing inventory continues moving through the system with weak controls. That creates the exact customer-facing risk the transition is supposed to solve.',
        ],
      },
      {
        h2: 'Supplier Qualification Needs a Real Production Run',
        body: [
          'A sample is not a qualified supplier. A factory can make a good sample and still fail when the run has real volume, real timing pressure, and real QC requirements.',
          'The minimum qualification path should include sample review, material and finish validation, lead time confirmation, payment terms, packaging and labeling requirements, pilot production, QC documentation, and a small real purchase order.',
          'The point is to prove execution, not capability. Capability is what the supplier says it can do. Execution is what happens when the calendar is moving and the product has to ship.',
        ],
      },
      {
        h2: 'The Operating Goal Is an Invisible Transition',
        body: [
          'A successful supplier transition should be boring to the customer. The product still arrives. The finish still matches. The replenishment window still holds. The brand does not need to explain the factory change because the market never feels it.',
          'That does not happen by accident. It takes parallel production planning, QC ownership, clear specs, and a team accountable for both the old supplier and the new one during the bridge period.',
          'This is where an embedded operations partner is different from a consultant. A consultant can recommend the switch. An operating partner manages the risk while the switch happens.',
        ],
      },
    ],
    faqs: [
      { q: 'When should a brand start planning a supplier transition?', a: 'A brand should start planning a supplier transition when quality drift, capacity limits, lead time instability, or batch inconsistency begins to appear. Waiting until the supplier fails publicly usually makes the transition more expensive.' },
      { q: 'What is the safest way to change manufacturers?', a: 'The safest way is to run current supplier containment and new supplier qualification in parallel. Existing inventory is inspected while the next supplier completes samples, pilot production, and QC validation.' },
      { q: 'Is a sample enough to qualify a backup supplier?', a: 'No. A sample proves capability, not execution. A supplier is not truly qualified until it completes a production run under real timing, quality, documentation, and packaging requirements.' },
      { q: 'How long does a supplier transition take?', a: 'Most supplier transitions take several weeks to several months depending on tooling, materials, testing, and production timing. The key is starting before the current supplier becomes a hard constraint.' },
      { q: 'Can Logic manage the supplier transition directly?', a: 'Yes. Logic manages supplier qualification, production coordination, QC, and the operating bridge between the current supplier and the next manufacturing partner.' },
    ],
    related: [
      ['/work/audio-enhancement', 'Audio Enhancement Case Study'],
      ['/guides/packaging-sourcing', 'Packaging Sourcing Guide'],
      ['/blog/vendor-diversification-strategy-cpg-brands', 'Vendor Diversification Strategy'],
    ],
  },
  'outgrowing-first-manufacturer': {
    tag: 'Manufacturing',
    title: 'The Hidden Cost of Outgrowing Your First Manufacturer',
    shortTitle: 'Outgrowing Your First Manufacturer',
    metaTitle: 'Outgrowing Your First Manufacturer — Logic Agency Inc.',
    description: 'The first manufacturer that helps launch a product may become the constraint that limits quality, capacity, and growth at the next stage.',
    keywords: 'outgrowing first manufacturer, manufacturer capacity planning, supplier capacity planning consumer brands, factory capacity constraints',
    image: '/images/audio-enhancement.jpg',
    imageAlt: 'B2B hardware packaging and manufacturing scale example',
    time: '10 min read',
    published: '2026-06-22',
    modified: '2026-06-22',
    primaryKeyword: 'outgrowing first manufacturer',
    proofHref: '/work/audio-enhancement',
    proofTitle: 'Audio Enhancement: when the original supplier hit its ceiling',
    proofCopy: 'The Audio Enhancement work shows a common scaling pattern: the supplier that was right early became the bottleneck once the product needed higher consistency at greater volume.',
    takeaways: [
      'The first manufacturer is often chosen for access, flexibility, or low MOQ; scale requires different strengths.',
      'Capacity problems usually show up as quality drift before they show up as formal supplier failure.',
      'A manufacturer can be good and still be wrong for the next stage.',
      'The cost of waiting is usually customer-facing inconsistency, missed replenishment, or rushed transition work.',
      'Brands should qualify the next supplier tier before the current factory becomes the ceiling.',
    ],
    sections: [
      {
        h2: 'Why the First Manufacturer Stops Working',
        body: [
          'The first manufacturer is usually selected under launch pressure. The brand needs someone who will take the order, make the first version, and work with imperfect information. That flexibility matters.',
          'But launch flexibility is not the same as scale readiness. As volume increases, the operating requirement changes from getting the first product out to producing the same product consistently, repeatedly, and on time.',
          'That is where many early suppliers begin to show strain. The relationship is not broken because the supplier stopped caring. It is broken because the business outgrew the supplier model.',
        ],
      },
      {
        h2: 'Capacity Constraints Rarely Announce Themselves Cleanly',
        body: [
          'A factory rarely says, "We can no longer support your growth." The signals are quieter.',
          'Lead times stretch. Finish consistency changes. Batch variation increases. Samples still look fine, but production runs start to drift. Communication gets slower because the supplier is managing more volume than its systems can support.',
          'By the time the problem is obvious, the brand may already have inventory in motion, retail commitments, or customer expectations tied to a supplier that can no longer carry the load.',
        ],
      },
      {
        h2: 'The Real Cost Is Not Just Unit Price',
        body: [
          'Outgrowing a manufacturer is expensive because the cost hides inside disruption. The line item is not always a higher unit cost. It can be delayed replenishment, rush freight, rework, quality sorting, customer service issues, and management time.',
          'For a scaling brand, the highest cost is often focus. The founder, ops lead, or product team spends weeks managing a supplier problem that should have been solved structurally.',
          'That is why the first question is not "Can the supplier still make it?" The better question is "Can this supplier support the next stage without creating operational drag?"',
        ],
      },
      {
        h2: 'How to Know It Is Time to Qualify the Next Tier',
        body: [
          'The trigger is not revenue alone. It is the combination of visibility, volume, and consequence.',
          'If one supplier issue would delay a launch, create a stockout, or affect customer-facing product quality, the brand needs a secondary path. If a component is highly visible, the threshold is even lower because cosmetic inconsistency becomes brand inconsistency.',
          'For Audio Enhancement, a small visible component carried product-perception risk. That made supplier readiness a growth issue, not just a procurement issue.',
        ],
      },
      {
        h2: 'The Next Manufacturer Should Be Proven Before You Need It',
        body: [
          'The worst time to qualify a manufacturer is after the current one has already failed. At that point, every decision is urgent.',
          'The better path is to build a controlled second-source process: confirm specs, request samples, validate materials, run a pilot order, document QC expectations, and keep the supplier warm with real work before the current path breaks.',
          'That is the difference between supplier insurance and supplier scrambling.',
        ],
      },
    ],
    faqs: [
      { q: 'How do I know if my manufacturer cannot keep up?', a: 'Look for quality drift, stretched lead times, inconsistent batches, missed details, and slow responses as order volume increases. Those are usually early signs that the supplier model is under strain.' },
      { q: 'Should I leave a supplier as soon as quality drops?', a: 'Not always. First contain current risk and understand whether the issue is correctable. If the root cause is capacity or capability, start qualifying the next supplier while protecting current inventory.' },
      { q: 'What is manufacturer capacity planning?', a: 'Manufacturer capacity planning means mapping whether a supplier can support the next volume stage, timing requirements, quality standard, and documentation needs before the brand commits to growth plans.' },
      { q: 'Can one factory support launch and scale?', a: 'Sometimes, but not always. Some factories are excellent for early runs and weak at scale. Others require higher MOQs and are better suited once the brand has proven demand.' },
      { q: 'What should brands do before changing factories?', a: 'Document specs, audit current inventory, clarify QC standards, qualify a new supplier through a pilot run, and plan the handoff so current orders keep moving.' },
    ],
    related: [
      ['/work/audio-enhancement', 'Audio Enhancement Case Study'],
      ['/blog/supplier-transition-strategy-scaling-brands', 'Supplier Transition Strategy'],
      ['/blog/supplier-scorecards-cpg-brands', 'Supplier Scorecards'],
    ],
  },
  'managed-packaging-inventory-program': {
    tag: 'Inventory',
    title: 'Managed Packaging Inventory: How Scaling Brands Avoid Urgent Freight',
    shortTitle: 'Managed Packaging Inventory',
    metaTitle: 'Managed Packaging Inventory Program — Logic Agency Inc.',
    description: 'A managed packaging inventory program pre-positions packaging so launches, replenishment, and co-manufacturer needs are not blocked by every new procurement cycle.',
    keywords: 'managed packaging inventory program, packaging inventory management, packaging replenishment, CPG packaging inventory',
    image: '/images/work/epicutis/epicutis-kits-group-grey.jpg',
    imageAlt: 'Epicutis skincare packaging program managed through inventory planning',
    time: '11 min read',
    published: '2026-06-22',
    modified: '2026-06-22',
    primaryKeyword: 'managed packaging inventory program',
    proofHref: '/work/epicutis',
    proofTitle: 'Epicutis: packaging availability as growth infrastructure',
    proofCopy: 'Epicutis started with a narrow packaging need. The relationship expanded into packaging development, managed inventory, and logistics normalization that helped the brand support more SKUs without building a larger internal operations team.',
    takeaways: [
      'Managed packaging inventory pre-positions packaging before production, launch, and replenishment needs become urgent.',
      'The model reduces last-minute freight, procurement gaps, and co-manufacturer delays.',
      'Packaging inventory should be managed by SKU, production need, lead time, and launch calendar.',
      'The value is not just lower freight cost; it is fewer growth delays.',
      'The model works best when packaging complexity is increasing faster than internal ops headcount.',
    ],
    sections: [
      {
        h2: 'What Is a Managed Packaging Inventory Program?',
        body: [
          'A managed packaging inventory program is a system for purchasing, landing, storing, and releasing packaging before each new production need becomes urgent. Instead of treating every carton, insert, display, or component as a separate procurement event, the brand manages packaging as inventory infrastructure.',
          'The goal is simple: packaging should be available when the product, co-manufacturer, or launch calendar needs it.',
          'For growing brands, that matters because packaging lead times often move slower than demand. When the brand waits to order until the need is obvious, the fallback becomes rush freight, delayed production, or partial launch readiness.',
        ],
      },
      {
        h2: 'Why Packaging Inventory Breaks During SKU Growth',
        body: [
          'SKU growth does not just add products. It adds packaging versions, dimensions, inserts, displays, labels, cartons, and replenishment rules.',
          'Each new SKU creates another planning requirement. Which packaging is needed? Where is it stored? Which co-manufacturer needs it? How much is available? What is the reorder trigger? What landed cost should finance allocate to the SKU?',
          'When those answers live in separate emails or supplier updates, the system breaks quietly. The brand usually discovers the problem when a launch is waiting on packaging.',
        ],
      },
      {
        h2: 'The Epicutis Pattern: Packaging Became an Operating System',
        body: [
          'Epicutis did not start as a broad operations engagement. The original ask was a box. But as the brand grew, packaging complexity expanded across more SKUs, displays, primary packaging, and secondary packaging.',
          'Logic built a managed inventory program from its Salt Lake City warehouse. Packaging could be purchased, landed, held, and released as the business needed it.',
          'That changed the operating rhythm. Packaging availability became less dependent on urgent procurement and more connected to forecast, launch timing, and replenishment planning.',
        ],
      },
      {
        h2: 'What the System Needs to Track',
        body: [
          'A useful packaging inventory system tracks more than quantity on hand. It should track SKU association, supplier, MOQ, lead time, landed cost, storage location, co-manufacturer need, reorder point, launch calendar, and quality status.',
          'The most important field is often not inventory count. It is timing. Packaging that exists in the wrong place at the wrong time still creates delay.',
          'This is why packaging inventory sits between sourcing, warehousing, finance, and production. It cannot be managed as a purchasing task alone.',
        ],
      },
      {
        h2: 'How Managed Inventory Reduces Urgent Freight',
        body: [
          'Urgent freight usually happens because the packaging need became visible too late. The product is ready. The order window is closing. The co-manufacturer needs packaging. The only way to close the gap is to pay for speed.',
          'Managed inventory changes that pattern by moving packaging decisions upstream. Bulk orders can be planned around lead time, releases can be tied to production windows, and replenishment can happen before the shortage becomes a crisis.',
          'The savings are useful. The operational confidence is more useful.',
        ],
      },
    ],
    faqs: [
      { q: 'What is managed packaging inventory?', a: 'Managed packaging inventory is the process of purchasing, storing, tracking, and releasing packaging components so production and replenishment are not delayed by every new procurement cycle.' },
      { q: 'When does a brand need managed packaging inventory?', a: 'A brand needs it when packaging complexity, SKU count, launch frequency, or co-manufacturer coordination creates recurring delays, rush freight, or unclear landed costs.' },
      { q: 'Does managed inventory reduce freight costs?', a: 'It can reduce urgent freight by allowing packaging to be ordered and positioned before production windows become urgent. The larger value is usually availability and planning confidence.' },
      { q: 'Where should packaging inventory be stored?', a: 'It should be stored where it can serve production and replenishment most efficiently. For Logic clients, the Salt Lake City warehouse can support managed packaging, kitting, bundling, and release workflows.' },
      { q: 'How does packaging inventory connect to landed cost?', a: 'Each packaging component should be tied to the SKU it supports so finance can allocate cost accurately as the product line expands.' },
    ],
    related: [
      ['/work/epicutis', 'Epicutis Case Study'],
      ['/guides/packaging-system-that-scales', 'Packaging System That Scales'],
      ['/guides/landed-cost-playbook', 'Landed Cost Model by SKU'],
    ],
  },
  'packaging-operations-sku-growth': {
    tag: 'Packaging Ops',
    title: 'Packaging Operations: The System Behind SKU Growth',
    shortTitle: 'Packaging Operations and SKU Growth',
    metaTitle: 'Packaging Operations for SKU Growth — Logic Agency Inc.',
    description: 'SKU growth breaks when packaging is treated as one-off purchasing instead of an operating system across sourcing, inventory, landed cost, and replenishment.',
    keywords: 'packaging operations SKU growth, packaging operations CPG, SKU growth packaging, packaging system that scales',
    image: '/images/work/epicutis/epicutis-gradient.jpg',
    imageAlt: 'Epicutis packaging system supporting SKU expansion',
    time: '10 min read',
    published: '2026-06-22',
    modified: '2026-06-22',
    primaryKeyword: 'packaging operations SKU growth',
    proofHref: '/work/epicutis',
    proofTitle: 'Epicutis: from packaging request to operating system',
    proofCopy: 'Epicutis expanded from a narrow packaging request into a broader packaging and operations relationship. The work supported SKU growth, inventory availability, landed-cost clarity, and more predictable replenishment.',
    takeaways: [
      'SKU growth creates packaging complexity before most brands have the team to manage it.',
      'Packaging operations connect sourcing, inventory, landed cost, co-manufacturers, and launch timing.',
      'The risk is not just bad packaging. It is delayed replenishment, unclear costs, and operational drag.',
      'A packaging system should mature before the SKU count forces it to.',
      'The strongest systems make growth easier to manage without adding unnecessary headcount.',
    ],
    sections: [
      {
        h2: 'SKU Growth Is an Operations Problem',
        body: [
          'SKU growth looks like a product decision from the outside. Internally, it is an operations problem.',
          'Every new SKU adds packaging specifications, supplier coordination, landed-cost allocation, inventory tracking, and replenishment timing. If the packaging system does not mature with the product line, growth creates friction instead of leverage.',
          'That is why brands with strong sales momentum can still feel stuck. The demand is there. The operating system behind the packaging is not.',
        ],
      },
      {
        h2: 'Packaging Touches More Teams Than Founders Expect',
        body: [
          'Packaging is not just a box. It touches finance, purchasing, freight, co-manufacturing, warehousing, retail compliance, and customer experience.',
          'The dimensions affect freight. The material affects damage risk. The MOQ affects cash. The lead time affects launch planning. The cost allocation affects SKU profitability. The label and case pack affect retail readiness.',
          'Treating packaging as a design or procurement task misses the way it behaves once the brand starts scaling.',
        ],
      },
      {
        h2: 'The Epicutis Case: Complexity Grew With the Brand',
        body: [
          'Epicutis started with a simple packaging need. As the relationship expanded, Logic supported packaging development across SKUs, displays, primary packaging, and secondary packaging.',
          'The deeper value was not only packaging creation. It was the operating layer around packaging: managed inventory, cleaner landed-cost visibility, and a more predictable ordering rhythm.',
          'That matters because the brand could support more packaging complexity without forcing its lean internal team to carry every operational detail directly.',
        ],
      },
      {
        h2: 'What a Packaging Operations System Includes',
        body: [
          'A real packaging operations system includes a component library, supplier roster, RFQ history, approved specs, lead times, MOQs, landed cost by SKU, inventory location, reorder triggers, QC standards, and launch timing.',
          'Those pieces do not need to be complicated. They need to be visible and owned.',
          'If no one owns the full system, the gaps show up between teams: supplier to warehouse, warehouse to co-manufacturer, product team to finance, or launch calendar to purchasing.',
        ],
      },
      {
        h2: 'The Goal Is Growth Without Operational Drag',
        body: [
          'The right packaging operations system makes SKU growth easier to manage. It does not remove complexity. It organizes it.',
          'That means new packaging decisions can be made with better information: cost, lead time, inventory, quality, supplier capacity, and retail constraints.',
          'For scaling brands, this is the difference between adding SKUs and absorbing SKU chaos.',
        ],
      },
    ],
    faqs: [
      { q: 'What are packaging operations?', a: 'Packaging operations are the systems that manage packaging specs, suppliers, inventory, landed cost, quality, and replenishment across the product line.' },
      { q: 'Why does SKU growth make packaging harder?', a: 'Each SKU adds new components, suppliers, lead times, costs, inventory needs, and production dependencies. Complexity grows faster than the product count suggests.' },
      { q: 'How do packaging operations affect margin?', a: 'Packaging operations affect margin through unit cost, freight, damage, urgent shipments, MOQ cash requirements, and landed-cost allocation.' },
      { q: 'When should a brand build a packaging system?', a: 'A brand should build it before SKU count, retail expansion, or launch frequency creates recurring delays and unclear costs.' },
      { q: 'Can packaging operations be outsourced?', a: 'Yes. Logic acts as an embedded packaging and operations partner, owning supplier coordination, inventory planning, and execution workflows.' },
    ],
    related: [
      ['/work/epicutis', 'Epicutis Case Study'],
      ['/guides/packaging-system-that-scales', 'Packaging System That Scales'],
      ['/blog/operations-packaging-scaling-brands', 'Operations and Packaging Work Together'],
    ],
  },
  'quality-containment-supplier-transition': {
    tag: 'Quality Control',
    title: 'Quality Containment Before Supplier Replacement',
    shortTitle: 'Quality Containment Before Supplier Replacement',
    metaTitle: 'Quality Containment Before Supplier Replacement — Logic Agency Inc.',
    description: 'Quality containment protects existing inventory and customer-facing product while a brand investigates supplier issues or qualifies a replacement manufacturer.',
    keywords: 'quality containment supplier transition, supplier quality containment, QC process manufacturing transition, product quality containment',
    image: '/images/work/audio-enhancement/old-packaging-1.jpeg',
    imageAlt: 'Audio Enhancement packaging used in supplier quality containment work',
    time: '10 min read',
    published: '2026-06-22',
    modified: '2026-06-22',
    primaryKeyword: 'quality containment supplier transition',
    proofHref: '/work/audio-enhancement',
    proofTitle: 'Audio Enhancement: protect current product while changing supplier paths',
    proofCopy: 'Logic helped Audio Enhancement create an interim QC process around existing product while a stronger manufacturing path was developed. The work protected product consistency during the supplier transition.',
    takeaways: [
      'Quality containment is the first operating move when supplier issues are already in the system.',
      'A replacement supplier does not fix inventory that has already been produced.',
      'Containment protects customers while the root cause and next supplier path are addressed.',
      'The process should define inspection standards, disposition rules, documentation, and ownership.',
      'Containment is not a long-term fix. It is the bridge that prevents current risk from becoming customer-facing.',
    ],
    sections: [
      {
        h2: 'What Is Quality Containment?',
        body: [
          'Quality containment is the temporary operating process used to stop nonconforming product from reaching customers while the brand investigates the supplier issue or changes the production path.',
          'It usually includes inspection, sorting, documentation, quarantine, rework decisions, and clear rules for what can move forward.',
          'In a supplier transition, containment matters because the brand still has product in motion. The new supplier path may take weeks. Customers cannot wait for the root cause analysis.',
        ],
      },
      {
        h2: 'Why Containment Comes Before Replacement',
        body: [
          'Replacing a supplier solves a future supply problem. It does not solve the inventory already produced.',
          'If existing inventory is not contained, the brand can keep shipping the same defect while leadership is focused on the next factory. That creates a trust problem with customers and a coordination problem internally.',
          'Containment buys control. It gives the team a way to protect current product while the longer-term supplier decision is made.',
        ],
      },
      {
        h2: 'What a Containment Process Should Include',
        body: [
          'A containment process needs inspection criteria, trained reviewers, pass/fail rules, documentation, escalation paths, and a clear disposition for each unit.',
          'The process should answer practical questions: what is acceptable, what is rejected, who decides, where rejected units go, what gets reworked, and what gets shipped.',
          'Without those rules, QC becomes opinion-based. That creates inconsistency inside the process meant to fix inconsistency.',
        ],
      },
      {
        h2: 'The Audio Enhancement Lesson',
        body: [
          'Audio Enhancement had a visible component issue. The supplier transition mattered, but the immediate risk was current product quality.',
          'Logic helped build a QC process around existing components so product could keep moving without allowing visible inconsistency to reach the customer.',
          'That is the core lesson: a supplier transition needs a bridge. Containment is the bridge.',
        ],
      },
      {
        h2: 'When Containment Should End',
        body: [
          'Containment is not meant to become permanent. If a brand needs ongoing extraordinary inspection to make a supplier usable, the supplier model is probably wrong.',
          'Containment should end when the root cause has been corrected, a new supplier has been validated, or the product has moved to a stable production path.',
          'The goal is not more inspection forever. The goal is a supply system that produces to standard without constant emergency control.',
        ],
      },
    ],
    faqs: [
      { q: 'What is quality containment in manufacturing?', a: 'Quality containment is a temporary process for inspecting, sorting, holding, or reworking product so nonconforming units do not reach customers while the root issue is addressed.' },
      { q: 'When should a brand use quality containment?', a: 'Use containment when supplier issues have already affected inventory or production and the brand needs to protect customer-facing product while the cause is investigated.' },
      { q: 'Does containment mean the supplier should be replaced?', a: 'Not always. Containment protects the current product while the team determines whether the issue is correctable or whether the supplier has reached its capability ceiling.' },
      { q: 'Who should own the containment process?', a: 'The owner should be someone with authority across supplier communication, QC standards, inventory, and production timing. If ownership is split, defects can keep moving.' },
      { q: 'How does containment relate to supplier transition?', a: 'Containment protects current product while the new supplier is sampled, piloted, and validated. It prevents the transition period from becoming customer-facing disruption.' },
    ],
    related: [
      ['/work/audio-enhancement', 'Audio Enhancement Case Study'],
      ['/blog/supplier-transition-strategy-scaling-brands', 'Supplier Transition Strategy'],
      ['/blog/supply-chain-audit-what-it-finds', 'Supply Chain Audit Findings'],
    ],
  },
};

export function getCaseStudyPost(slug) {
  return caseStudyDerivedPosts[slug];
}

export function buildCaseStudyPostMetadata(slug) {
  const post = getCaseStudyPost(slug);
  return {
    title: post.metaTitle,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `${baseUrl}/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `${baseUrl}/blog/${slug}`,
      type: 'article',
      publishedTime: post.published,
      authors: ['Jordan Harper'],
      images: [{ url: `${baseUrl}${post.image}`, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [`${baseUrl}${post.image}`],
    },
  };
}

function schemaFor(post, slug) {
  const url = `${baseUrl}/blog/${slug}`;
  const image = `${baseUrl}${post.image}`;
  return {
    article: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.description,
      image,
      author: { '@type': 'Person', name: 'Jordan Harper', jobTitle: 'Founder & CEO', url: baseUrl },
      reviewedBy: { '@type': 'Organization', name: 'Logic Agency Operations Team', url: baseUrl },
      publisher: { '@type': 'Organization', name: 'Logic Agency Inc.', url: baseUrl, logo: { '@type': 'ImageObject', url: `${baseUrl}/images/og-homepage.jpg` } },
      mainEntityOfPage: url,
      datePublished: post.published,
      dateModified: post.modified,
      keywords: post.keywords,
    },
    breadcrumb: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Logic Agency', item: baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${baseUrl}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
    faq: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    },
  };
}

export function CaseStudyDerivedPostPage({ slug }) {
  const post = getCaseStudyPost(slug);
  const schemas = schemaFor(post, slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.article) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <Nav variant="guide" />

      <section className="b-hero gd">
        <div className="b-hero-inner">
          <div className="breadcrumb">
            <a href="/">Logic Agency</a> &nbsp;/&nbsp; <a href="/blog">Blog</a>
          </div>
          <span className="b-tag">{post.tag}</span>
          <h1>{post.title}</h1>
          <p className="b-lede">{post.description}</p>
          <div className="b-meta">
            <span><strong>Jordan Harper, Logic Agency Inc.</strong></span>
            <span>Reviewed by Logic Agency Operations Team</span>
            <span>Jun 2026</span>
            <span>{post.time}</span>
          </div>
        </div>
      </section>

      <div className="b-feat">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <Image src={post.image} alt={post.imageAlt} className="b-feat-img" width={1200} height={630} sizes="100vw" priority />
      </div>

      <article className="article gl">
        <div className="article-inner">
          <div className="b-takeaways">
            <p>Key Takeaways</p>
            <ul>
              {post.takeaways.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>

          <div className="case-inline">
            <div className="case-label">Case Study Proof</div>
            <h3>{post.proofTitle}</h3>
            <p>{post.proofCopy}</p>
            <p><a href={post.proofHref} style={{ color: 'var(--o)', fontWeight: 700 }}>Read the case study &rarr;</a></p>
          </div>

          {post.sections.map((section) => {
            const sectionId = section.h2.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
            return (
              <section key={section.h2}>
                <h2 id={sectionId}>{section.h2}</h2>
                {section.body.map((paragraph, pi) => <p key={pi} dangerouslySetInnerHTML={{ __html: paragraph }} />)}
              </section>
            );
          })}

          <div className="b-takeaways">
            <p>Implementation Checklist</p>
            <ul>
              <li>Document the current operating risk in one sentence.</li>
              <li>Identify the owner for supplier, inventory, freight, and finance decisions.</li>
              <li>Link the issue to one business consequence: margin, availability, launch timing, or customer perception.</li>
              <li>Create a 30-day action plan before adding more analysis.</li>
            </ul>
          </div>

          <h2 id="related-reading">Related Reading</h2>
          <div className="guide-links">
            {post.related.map(([href, title]) => (
              <a href={href} className="guide-link-card" key={href}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7" />
                  <path d="M9 7h8v8" />
                  <path d="M5 5h6" />
                  <path d="M5 19h14" />
                </svg>
                <div>
                  <h4>{title}</h4>
                  <p>Continue with a related Logic Agency resource.</p>
                </div>
                <div className="guide-link-arrow">&rarr;</div>
              </a>
            ))}
          </div>
        </div>
      </article>

      <section className="guide-faq-section">
        <div className="guide-faq-inner">
          <h2 id="frequently-asked-questions">Frequently Asked Questions</h2>
          <GuideFaqAccordion items={post.faqs} />
        </div>
      </section>

      <section className="cta-band gd">
        <div className="cta-band-inner">
          <h2 id="book-a-call">Need help turning this into<br /><em>an operating system?</em></h2>
          <p>Logic Agency embeds into packaging, sourcing, inventory, and retail operations so growth does not get trapped inside supplier or packaging constraints.</p>
          <div className="cta-btns">
            <a href="https://calendly.com/sean-logicagencyinc/30min" className="bt bo" target="_blank" rel="noopener noreferrer">Book a Meeting &rarr;</a>
            <a href="https://calendly.com/jordan-harper-packaging/logic-agency-readiness" className="bt bw" target="_blank" rel="noopener noreferrer">Talk to Jordan &rarr;</a>
          </div>
        </div>
      </section>

      <FooterHome />
    </>
  );
}
