export type NavGroup = {
  title: string;
  links: Array<{ href: string; label: string }>;
};

export type Stat = {
  value: string;
  label: string;
};

export type HighlightCard = {
  title: string;
  copy: string;
};

export type PageSection = {
  title: string;
  body: string[];
  bullets?: string[];
  cards?: HighlightCard[];
};

export type MarketingPage = {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  heroTitle: string;
  heroBody: string;
  heroBullets: string[];
  primaryCta: { href: string; label: string };
  secondaryCta: { href: string; label: string };
  stats: Stat[];
  sections: PageSection[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  organization: string;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  industry: string;
  geography: string;
  metrics: Stat[];
  tags: string[];
};

export type Testimonial = {
  slug: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  highlight: string;
};

export type Resource = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  href: string;
};

export type HeaderNavSection = {
  title: string;
  links: Array<{ href: string; label: string; description?: string }>;
};

export const headerSections: HeaderNavSection[] = [
  {
    title: "Product",
    links: [
      { href: "/", label: "Iguana Overview", description: "Healthcare integration engine" },
      {
        href: "/professional-services",
        label: "Services & Support",
        description: "Implementation and long-term support",
      },
      { href: "/pricing", label: "Pricing", description: "Trial and commercial options" },
    ],
  },
  {
    title: "Our Customers",
    links: [
      { href: "/case-studies", label: "Case Studies", description: "Healthcare delivery stories" },
      { href: "/testimonials", label: "Testimonials", description: "Customer proof and references" },
    ],
  },
  {
    title: "About Us",
    links: [
      { href: "/our-method", label: "Our Method", description: "How projects are delivered" },
      {
        href: "/company-overview",
        label: "Company Overview",
        description: "Team and positioning overview",
      },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/resources", label: "Content Hub", description: "Guides and solution content" },
      {
        href: "/hl7-integration-engine",
        label: "HL7 Guide",
        description: "HL7 integration engine overview",
      },
      {
        href: "/fhir-integration-engine",
        label: "FHIR Guide",
        description: "FHIR workflow overview",
      },
      { href: "/resources", label: "Blog", description: "Latest interoperability content" },
      { href: "/resources", label: "Help Center", description: "Documentation and support" },
    ],
  },
];

export const memberLinks = [
  { href: "/pricing", label: "Iguana Licensing" },
  { href: "/resources", label: "Online Training" },
  { href: "/resources", label: "IguanaX Documentation" },
  { href: "/contact", label: "Technical Support" },
];

export const utilityLinks = [
  { href: "/resources", label: "Download" },
  { href: "/contact", label: "Contact Us" },
];

export const navigation: NavGroup[] = [
  {
    title: "Product",
    links: [
      { href: "/", label: "Iguana Overview" },
      { href: "/professional-services", label: "Services & Support" },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  {
    title: "Our Customers",
    links: [
      { href: "/case-studies", label: "Case Studies" },
      { href: "/testimonials", label: "Testimonials" },
    ],
  },
  {
    title: "About Us",
    links: [
      { href: "/our-method", label: "Our Method" },
      { href: "/company-overview", label: "Company Overview" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/resources", label: "Content Hub" },
      { href: "/hl7-integration-engine", label: "HL7 Guide" },
      { href: "/fhir-integration-engine", label: "FHIR Guide" },
    ],
  },
];

export const footerGroups: NavGroup[] = [
  ...navigation,
  {
    title: "Members",
    links: [
      { href: "/pricing", label: "Iguana Licensing" },
      { href: "/resources", label: "Online Training" },
      { href: "/resources", label: "IguanaX Documentation" },
      { href: "/contact", label: "Technical Support" },
    ],
  },
];

export const homePage: MarketingPage = {
  slug: "home",
  title: "Healthcare Integration Engine",
  description:
    "Build, monitor, and support healthcare interfaces with Iguana and a services-led delivery model.",
  eyebrow: "Healthcare Integration Experts",
  heroTitle: "Healthcare data integration software backed by an implementation team.",
  heroBody:
    "This Next.js build recreates the iNTERFACEWARE information architecture around Iguana, HL7 and FHIR integrations, case studies, services, pricing, and contact conversion.",
  heroBullets: [
    "Deploy HL7, FHIR, Epic, and custom workflows faster.",
    "Pair the platform with integration specialists and managed delivery.",
    "Capture leads and content in Supabase instead of hardcoded forms.",
  ],
  primaryCta: { href: "/contact", label: "Book a Demo" },
  secondaryCta: { href: "/case-studies", label: "See Case Studies" },
  stats: [
    { value: "24/7", label: "interface visibility and monitoring workflows" },
    { value: "HL7 + FHIR", label: "integration patterns ready for adaptation" },
    { value: "Services-led", label: "delivery model aligned with the live site" },
  ],
  sections: [
    {
      title: "Why teams evaluate Iguana",
      body: [
        "The public site positions Iguana as a healthcare integration engine that combines interface development, data transformation, monitoring, and long-term support.",
        "This recreation keeps that framing while moving reusable content into a data layer so the app can scale cleanly.",
      ],
      cards: [
        {
          title: "Fast interface delivery",
          copy: "Start from proven HL7, FHIR, and EHR integration patterns instead of rebuilding plumbing from scratch.",
        },
        {
          title: "Operational clarity",
          copy: "Expose queue health, failures, acknowledgements, and implementation status in a readable control surface.",
        },
        {
          title: "Supportable architecture",
          copy: "Use page templates, shared sections, and Supabase-backed records for long-term content maintenance.",
        },
      ],
    },
    {
      title: "Platform plus services",
      body: [
        "The reference site leans on a combination of software and professional services. This build mirrors that structure through dedicated services, pricing, company, and methodology pages.",
      ],
      bullets: [
        "Implementation support for hospitals, labs, payers, and digital health vendors.",
        "Data translation for HL7 v2, FHIR, XML, JSON, flat files, and custom APIs.",
        "Migration narratives for Mirth, Rhapsody, and Corepoint-style estates.",
      ],
    },
  ],
};

export const homepageHighlights = [
  {
    title: "Trusted by healthcare integration teams",
    copy: "Mirror the software-first trust cues from the live site with credibility blocks and customer proof near the fold.",
  },
  {
    title: "Backed by services and support",
    copy: "Keep the product, delivery, and support story in one place instead of splitting them into unrelated pages.",
  },
  {
    title: "Built for HL7, FHIR, and Epic workflows",
    copy: "Structure the UI around the same healthcare interoperability language used across interfaceware.com.",
  },
];

export const homepageLogos = [
  "Dexios",
  "Availity",
  "Labcorp",
  "Eastern Health",
  "Cureatr",
  "Medicfusion",
];

export const homepageFeatureCards = [
  {
    title: "Fast interface development",
    copy: "Build, test, and update healthcare interfaces without hiding logic inside unreadable flows.",
  },
  {
    title: "Operational visibility",
    copy: "Surface queue health, failures, acknowledgements, and message flow in one control surface.",
  },
  {
    title: "Services-led delivery",
    copy: "Reflect the live site’s software plus implementation model instead of presenting a standalone tool.",
  },
  {
    title: "Migration support",
    copy: "Position Iguana as a maintainable alternative when teams are reviewing Mirth, Rhapsody, or Corepoint.",
  },
  {
    title: "FHIR modernization",
    copy: "Show how FHIR initiatives coexist with older HL7 and file-based integration estates.",
  },
  {
    title: "Supportable architecture",
    copy: "Keep implementation ownership clear for the teams that inherit the solution after launch.",
  },
];

export const marketingPages: Record<string, MarketingPage> = {
  "hl7-integration-engine": {
    slug: "hl7-integration-engine",
    title: "HL7 Integration Engine",
    description: "Connect, transform, and monitor HL7 v2 healthcare interfaces.",
    eyebrow: "Product Page",
    heroTitle: "HL7 integration built for real-world interoperability work.",
    heroBody:
      "This page focuses on HL7 message translation, operational monitoring, and services-backed delivery for complex healthcare environments.",
    heroBullets: [
      "Parse ADT, ORM, ORU, SIU, DFT, and custom HL7 variants.",
      "Normalize routing logic with repeatable interface patterns.",
      "Reduce maintenance overhead through readable transformations.",
    ],
    primaryCta: { href: "/contact", label: "Talk to an HL7 Expert" },
    secondaryCta: { href: "/resources", label: "Explore Resources" },
    stats: [
      { value: "ADT/ORM/ORU", label: "common message families covered" },
      { value: "Bidirectional", label: "flows across EHRs, labs, and devices" },
      { value: "Ops-ready", label: "monitoring and alerting designed in" },
    ],
    sections: [
      {
        title: "What an HL7 engine needs to handle",
        body: [
          "A credible healthcare integration engine has to manage inconsistent source systems, strict delivery expectations, and ongoing maintenance after go-live.",
          "The live iNTERFACEWARE site emphasizes implementation depth as much as software capability, so this page does the same.",
        ],
        bullets: [
          "Message parsing, validation, enrichment, and transformation.",
          "Operational dashboards for interface traffic and failure diagnosis.",
          "A maintainable path for new interfaces after first deployment.",
        ],
      },
    ],
  },
  "fhir-integration-engine": {
    slug: "fhir-integration-engine",
    title: "FHIR Integration Engine",
    description: "Integrate modern FHIR workflows into established healthcare ecosystems.",
    eyebrow: "FHIR",
    heroTitle: "Bridge FHIR APIs with the systems that still run healthcare.",
    heroBody:
      "This page focuses on translating between FHIR-first projects and the broader integration estate around HL7, custom APIs, flat files, and legacy data contracts.",
    heroBullets: [
      "Map resources into downstream operational systems.",
      "Support mixed HL7/FHIR modernization programs.",
      "Keep implementation logic visible enough for support teams to own it.",
    ],
    primaryCta: { href: "/contact", label: "Discuss a FHIR Project" },
    secondaryCta: { href: "/case-studies", label: "Read Implementations" },
    stats: [
      { value: "REST + Events", label: "patterns supported across workflows" },
      { value: "Hybrid", label: "FHIR coexistence with HL7 v2 environments" },
      { value: "Reusable", label: "templates for recurring interoperability needs" },
    ],
    sections: [
      {
        title: "FHIR in context",
        body: [
          "FHIR projects rarely exist in isolation. Most teams still need an engine that can orchestrate requests, manage transformations, and reconcile modern APIs with older applications.",
        ],
        cards: [
          {
            title: "API orchestration",
            copy: "Coordinate authentication, request mapping, retries, and downstream delivery behavior.",
          },
          {
            title: "Legacy coexistence",
            copy: "Translate FHIR resources into the formats required by incumbent systems and operational teams.",
          },
        ],
      },
    ],
  },
  "epic-integration-engine": {
    slug: "epic-integration-engine",
    title: "Epic Integration Engine",
    description: "Support Epic integration projects with a maintainable data integration layer.",
    eyebrow: "EHR Integration",
    heroTitle: "Epic integrations without turning maintenance into a long-term liability.",
    heroBody:
      "This page mirrors the EHR-oriented messaging from the reference site: integration work succeeds when interface design, delivery accountability, and supportability are treated together.",
    heroBullets: [
      "Route data between Epic, ancillary systems, and partner applications.",
      "Handle HL7, FHIR, flat-file, and custom API workflows in one operating model.",
      "Keep escalation paths clear for operational and project teams.",
    ],
    primaryCta: { href: "/contact", label: "Plan an Epic Interface" },
    secondaryCta: { href: "/professional-services", label: "See Services" },
    stats: [
      { value: "EHR", label: "integration coverage across hospital workflows" },
      { value: "Migration", label: "support for incumbent engine transitions" },
      { value: "Support", label: "implementation and post-go-live assistance" },
    ],
    sections: [
      {
        title: "Implementation considerations",
        body: [
          "Epic projects tend to involve multiple stakeholders, brittle edge cases, and operational handoffs. This page keeps that implementation-heavy framing central to the page structure.",
        ],
        bullets: [
          "Admission, discharge, orders, results, scheduling, and financial messages.",
          "Partner onboarding for downstream apps, devices, and digital health services.",
          "Governance, testing, and runbook handoff for production support teams.",
        ],
      },
    ],
  },
  "professional-services": {
    slug: "professional-services",
    title: "Professional Services",
    description: "Integration delivery and advisory services layered on top of the platform.",
    eyebrow: "Services",
    heroTitle: "Professional services designed around interface delivery, not slide decks.",
    heroBody:
      "The reference site puts its service model front and center. This recreation uses the same sales logic: software matters, but implementation capacity closes projects.",
    heroBullets: [
      "Interface build and remediation work.",
      "Architecture guidance and migration planning.",
      "Support coverage for production operations.",
    ],
    primaryCta: { href: "/contact", label: "Engage Services" },
    secondaryCta: { href: "/our-method", label: "Review Our Method" },
    stats: [
      { value: "Delivery", label: "project work tied to measurable outputs" },
      { value: "Advisory", label: "architecture and migration support" },
      { value: "Managed", label: "options for post-launch assistance" },
    ],
    sections: [
      {
        title: "How services fit the product",
        body: [
          "Healthcare teams often buy certainty, not just software. The professional-services layer addresses implementation spikes, modernization programs, and backlog cleanup.",
        ],
      },
      {
        title: "Common engagements",
        body: [
          "Build new interfaces, stabilize inherited ones, migrate off legacy engines, and formalize monitoring and support standards.",
        ],
        bullets: [
          "New project delivery",
          "Interface rescue and cleanup",
          "Platform migration",
          "Operational hardening",
        ],
      },
    ],
  },
  "our-method": {
    slug: "our-method",
    title: "Our Method",
    description: "A services methodology focused on clarity, repeatability, and supportability.",
    eyebrow: "Methodology",
    heroTitle: "A practical implementation method built around visibility and supportability.",
    heroBody:
      "The original site describes a clear delivery method for complex integration work. This version keeps that emphasis on disciplined discovery, implementation, testing, and long-term ownership.",
    heroBullets: [
      "Scope by workflow and operational consequence.",
      "Build with reusable patterns and explicit handoff criteria.",
      "Treat supportability as part of implementation, not a follow-on task.",
    ],
    primaryCta: { href: "/contact", label: "Discuss an Engagement" },
    secondaryCta: { href: "/pricing", label: "View Pricing" },
    stats: [
      { value: "4 phases", label: "discover, build, validate, hand off" },
      { value: "Clear owners", label: "for delivery and support transitions" },
      { value: "Repeatable", label: "patterns instead of one-off fixes" },
    ],
    sections: [
      {
        title: "Delivery principles",
        body: [
          "The structure here mirrors the way the target site presents methodology: measurable progress, fewer black boxes, and a cleaner path into production support.",
        ],
        cards: [
          {
            title: "Discover",
            copy: "Identify systems, message contracts, support constraints, and hidden dependencies early.",
          },
          {
            title: "Build",
            copy: "Implement with reusable interface patterns and operational instrumentation from the start.",
          },
          {
            title: "Validate",
            copy: "Test message quality, routing logic, and exception handling under realistic conditions.",
          },
          {
            title: "Hand off",
            copy: "Package documentation, ownership, and escalation paths before production dependency grows.",
          },
        ],
      },
    ],
  },
};

Object.assign(marketingPages, {
  pricing: {
    slug: "pricing",
    title: "Pricing",
    description: "Pricing for Iguana and the services model around it.",
    eyebrow: "Pricing",
    heroTitle: "Pricing aligned to software value and implementation reality.",
    heroBody:
      "The public pricing page highlights a free 30-day trial, entry pricing from $900 a month, and options tied to workload and support needs. This page preserves that framing.",
    heroBullets: [
      "Start with a 30-day trial for Iguana.",
      "Reference pricing from $900 per month.",
      "Expand with services and support based on deployment scope.",
    ],
    primaryCta: { href: "/contact", label: "Request Pricing" },
    secondaryCta: { href: "/", label: "See Iguana" },
    stats: [
      { value: "30 days", label: "trial period" },
      { value: "$900/mo", label: "entry reference price" },
      { value: "Flexible", label: "services added per scope" },
    ],
    sections: [
      {
        title: "What pricing should communicate",
        body: [
          "Pricing on the live site is as much about qualification as it is about cost. It sets a starting point, signals seriousness, and pushes the conversation toward implementation context.",
        ],
      },
      {
        title: "Typical pricing variables",
        body: [
          "Volume, interface complexity, monitoring expectations, support coverage, and project delivery needs all shape the final commercial model.",
        ],
        bullets: [
          "Interface count and message complexity",
          "Environment and operational needs",
          "Professional services scope",
        ],
      },
    ],
  },
  "company-overview": {
    slug: "company-overview",
    title: "Company Overview",
    description: "Company background and positioning for iNTERFACEWARE.",
    eyebrow: "Company",
    heroTitle: "A healthcare integration company built around software plus services.",
    heroBody:
      "The company overview page frames iNTERFACEWARE as a team that helps healthcare organizations integrate faster and reduce interface complexity.",
    heroBullets: [
      "Focused on healthcare interoperability outcomes.",
      "Combines product capability with implementation expertise.",
      "Positions trust and long-term support as part of the sale.",
    ],
    primaryCta: { href: "/contact", label: "Contact the Team" },
    secondaryCta: { href: "/testimonials", label: "Read Testimonials" },
    stats: [
      { value: "Healthcare", label: "deeply specialized market focus" },
      { value: "Software + Services", label: "core commercial structure" },
      { value: "Customer proof", label: "case studies and references throughout" },
    ],
    sections: [
      {
        title: "Positioning",
        body: [
          "Rather than selling a generic integration platform, the site consistently anchors on healthcare-specific problems, implementation speed, and supportable delivery.",
        ],
      },
      {
        title: "What this site keeps",
        body: [
          "Shared messaging, page hierarchy, conversion points, proof sections, and data-backed content types are all preserved in the Next.js structure.",
        ],
      },
    ],
  },
  "mirth-vs-iguana": {
    slug: "mirth-vs-iguana",
    title: "Mirth vs Iguana",
    description: "A migration-oriented comparison page for teams evaluating integration engines.",
    eyebrow: "Comparison",
    heroTitle: "Comparing Mirth and Iguana through the lens of supportability.",
    heroBody:
      "This version keeps the emphasis on maintainability, readability, and services-backed adoption for migration-minded buyers.",
    heroBullets: [
      "Readable transformations and operational visibility.",
      "A services layer for migration and cleanup work.",
      "Lower long-term friction for teams inheriting interfaces.",
    ],
    primaryCta: { href: "/contact", label: "Discuss Migration" },
    secondaryCta: { href: "/case-studies", label: "See Real Projects" },
    stats: [
      { value: "Migration", label: "buyer intent the page is built around" },
      { value: "Readability", label: "key differentiation point" },
      { value: "Support", label: "operational handoff matters" },
    ],
    sections: [
      {
        title: "Decision criteria",
        body: [
          "Comparison content works when it addresses maintainability, team skill constraints, and post-launch support burdens rather than only benchmark-style features.",
        ],
      },
    ],
  },
  "rhapsody-vs-iguana": {
    slug: "rhapsody-vs-iguana",
    title: "Rhapsody vs Iguana",
    description: "A comparison page for evaluating migration from Rhapsody to Iguana.",
    eyebrow: "Comparison",
    heroTitle: "Rhapsody vs Iguana for teams optimizing cost, visibility, and maintainability.",
    heroBody:
      "This page follows the same decision-support format as the source site’s comparison content: describe the current-state pain, then show how Iguana and services reduce it.",
    heroBullets: [
      "Assess total maintenance burden, not just feature checklists.",
      "Plan migration incrementally around interface risk.",
      "Use services to accelerate the cutover safely.",
    ],
    primaryCta: { href: "/contact", label: "Plan a Migration" },
    secondaryCta: { href: "/our-method", label: "See Delivery Method" },
    stats: [
      { value: "Incremental", label: "migration path recommended" },
      { value: "Operational", label: "support burden is part of the comparison" },
      { value: "Services", label: "available for execution" },
    ],
    sections: [
      {
        title: "Migration framing",
        body: [
          "Teams rarely switch engines because of one missing feature. They switch when maintenance, cost, or support complexity becomes unreasonable.",
        ],
      },
    ],
  },
  "corepoint-vs-iguana": {
    slug: "corepoint-vs-iguana",
    title: "Corepoint vs Iguana",
    description: "A comparison page for teams reviewing Corepoint-style integration tradeoffs.",
    eyebrow: "Comparison",
    heroTitle: "Corepoint vs Iguana for healthcare teams that need clarity after go-live.",
    heroBody:
      "This page extends the comparison pattern used across the site, emphasizing maintainability, service depth, and practical migration planning over generic marketing claims.",
    heroBullets: [
      "Clarify implementation ownership and support expectations.",
      "Reduce complexity hidden in brittle legacy interfaces.",
      "Combine platform and services in one commercial path.",
    ],
    primaryCta: { href: "/contact", label: "Review Your Stack" },
    secondaryCta: { href: "/pricing", label: "Review Pricing" },
    stats: [
      { value: "Practical", label: "evaluation oriented around operating reality" },
      { value: "Services-led", label: "approach to migration execution" },
      { value: "Maintainable", label: "target future-state architecture" },
    ],
    sections: [
      {
        title: "What comparison pages should answer",
        body: [
          "They should explain the operational tradeoffs that matter after implementation: support burden, readability, migration complexity, and the cost of exceptions.",
        ],
      },
    ],
  },
  "healthcare-system-integration": {
    slug: "healthcare-system-integration",
    title: "Healthcare System Integration",
    description: "Connect healthcare applications, devices, and partner systems in one operating model.",
    eyebrow: "Solution",
    heroTitle: "Healthcare system integration for mixed environments and real deadlines.",
    heroBody:
      "This page extends the broader solutions content visible across the target site by focusing on system-to-system delivery, message translation, and supportability across departments.",
    heroBullets: [
      "Unify legacy apps, modern APIs, devices, and external partners.",
      "Treat translation, routing, and monitoring as one implementation discipline.",
      "Support operations teams with cleaner diagnostics and handoff documentation.",
    ],
    primaryCta: { href: "/contact", label: "Scope a Project" },
    secondaryCta: { href: "/resources", label: "Read Guides" },
    stats: [
      { value: "Cross-system", label: "integration across clinical and operational tools" },
      { value: "Translation", label: "multiple data formats supported" },
      { value: "Maintainable", label: "support considerations designed in" },
    ],
    sections: [
      {
        title: "System integration outcomes",
        body: [
          "The target site consistently sells outcomes: faster data exchange, lower operational friction, and less interface sprawl. This page keeps that outcome-first structure.",
        ],
      },
    ],
  },
});

export const fallbackCaseStudies: CaseStudy[] = [
  {
    slug: "dexios-clinical-ai",
    title: "Dexios",
    organization: "Dexios",
    summary:
      "Dexios used Iguana to exchange patient data and support operational workflows for a clinical AI platform.",
    challenge:
      "The team needed dependable data exchange between clinical systems while keeping implementation understandable for support staff.",
    solution:
      "Iguana handled message translation and routing while the delivery model emphasized maintainable interface logic and monitoring.",
    outcome:
      "The project accelerated connectivity without forcing the customer into a brittle, opaque integration estate.",
    industry: "Clinical AI",
    geography: "North America",
    metrics: [
      { value: "Clinical AI", label: "solution category" },
      { value: "Patient Data", label: "integration scope" },
      { value: "Interoperability", label: "core outcome" },
    ],
    tags: ["HL7", "Patient Data", "Clinical AI"],
  },
  {
    slug: "connecticut-orthopaedics",
    title: "Connecticut Orthopaedics",
    organization: "Connecticut Orthopaedics",
    summary:
      "A busy orthopaedics practice modernized interface operations using Iguana and a services-led healthcare integration approach.",
    challenge:
      "The practice needed dependable exchange across systems without increasing the operational support burden on internal teams.",
    solution:
      "The interface layer was standardized around readable transformations, monitoring, and clear support handoffs.",
    outcome:
      "The customer gained a more manageable integration footprint and better confidence in day-to-day operations.",
    industry: "Provider",
    geography: "United States",
    metrics: [
      { value: "Orthopaedics", label: "care setting" },
      { value: "Workflow", label: "systems coordinated" },
      { value: "Supportable", label: "target future state" },
    ],
    tags: ["Provider", "Operations", "Workflow"],
  },
  {
    slug: "availity",
    title: "Availity",
    organization: "Availity",
    summary:
      "Availity leveraged Iguana in a healthcare data exchange context where reliability and maintainability mattered as much as throughput.",
    challenge:
      "The implementation needed to bridge systems cleanly while keeping the operational model understandable for long-term ownership.",
    solution:
      "Reusable interface patterns and operational visibility reduced the cost of ongoing maintenance.",
    outcome:
      "The result was a more resilient integration layer with lower support friction.",
    industry: "Payer / Health Network",
    geography: "United States",
    metrics: [
      { value: "Data Exchange", label: "primary use case" },
      { value: "Reliable", label: "implementation priority" },
      { value: "Maintainable", label: "operating model" },
    ],
    tags: ["Payer", "Interoperability", "Reliability"],
  },
];

fallbackCaseStudies.push(
  {
    slug: "eastern-health",
    title: "Eastern Health",
    organization: "Eastern Health",
    summary:
      "Eastern Health used Iguana in a healthcare setting that required dependable message movement and an implementation team that could support the rollout.",
    challenge:
      "The organization needed integration delivery without adding hidden complexity to its support model.",
    solution:
      "Interface delivery combined software capabilities with implementation guidance and operational planning.",
    outcome:
      "The customer improved data movement while keeping long-term support practical.",
    industry: "Healthcare System",
    geography: "Canada",
    metrics: [
      { value: "Health System", label: "organization type" },
      { value: "Integrated", label: "target architecture" },
      { value: "Supportable", label: "run-state objective" },
    ],
    tags: ["Hospital", "HL7", "Operations"],
  },
  {
    slug: "cureatr",
    title: "Cureatr",
    organization: "Cureatr",
    summary:
      "Cureatr integrated healthcare data workflows using Iguana as a dependable translation and delivery layer.",
    challenge:
      "The project required message movement across systems with a clean path for ongoing support and iteration.",
    solution:
      "Iguana and services were used to align data translation, routing, and implementation ownership.",
    outcome:
      "The platform supported interoperability goals without sacrificing maintainability.",
    industry: "Digital Health",
    geography: "United States",
    metrics: [
      { value: "Digital Health", label: "market category" },
      { value: "Translation", label: "core technical need" },
      { value: "Scale-ready", label: "outcome" },
    ],
    tags: ["Digital Health", "Translation", "Scalability"],
  },
);

export const fallbackTestimonials: Testimonial[] = [
  {
    slug: "greg-selander",
    quote:
      "Before working with iNTERFACEWARE, our interfaces were difficult to support. After moving to Iguana we had a stable, transparent foundation we could actually manage.",
    author: "Greg Selander",
    role: "Vice President",
    organization: "Cureatr",
    highlight: "Supportability improved after the platform transition.",
  },
  {
    slug: "ben-runsdorf",
    quote:
      "We knew we needed a more powerful engine. iNTERFACEWARE took time to understand what we were trying to accomplish and delivered with precision.",
    author: "Ben Runsdorf",
    role: "Vice President of Product Development",
    organization: "Dexios",
    highlight: "Strong implementation partnership mattered as much as the product.",
  },
  {
    slug: "molly-stafford",
    quote:
      "iNTERFACEWARE stood out because they focused on whether the solution would still be usable and supportable after launch, not just whether they could build it.",
    author: "Molly Stafford",
    role: "Healthcare Operations Leader",
    organization: "Provider Customer",
    highlight: "The sales message matched the delivery reality.",
  },
];

export const fallbackResources: Resource[] = [
  {
    slug: "hl7-integration-engine",
    title: "HL7 Integration Engine",
    summary: "Guide to using Iguana for HL7-driven interoperability workflows.",
    category: "Guide",
    href: "/hl7-integration-engine",
  },
  {
    slug: "fhir-integration-engine",
    title: "FHIR Integration Engine",
    summary: "How to bridge FHIR APIs with the systems already running your operations.",
    category: "Guide",
    href: "/fhir-integration-engine",
  },
  {
    slug: "epic-integration-engine",
    title: "Epic Integration Engine",
    summary: "A practical guide to building Epic-adjacent interfaces with a maintainable support model.",
    category: "Guide",
    href: "/epic-integration-engine",
  },
  {
    slug: "healthcare-system-integration",
    title: "Healthcare System Integration",
    summary: "Patterns for connecting healthcare applications, devices, and external partners.",
    category: "Solution",
    href: "/healthcare-system-integration",
  },
  {
    slug: "mirth-vs-iguana",
    title: "Mirth vs Iguana",
    summary: "Comparison content for teams evaluating a migration from Mirth.",
    category: "Comparison",
    href: "/mirth-vs-iguana",
  },
  {
    slug: "rhapsody-vs-iguana",
    title: "Rhapsody vs Iguana",
    summary: "Decision support for a possible move off Rhapsody.",
    category: "Comparison",
    href: "/rhapsody-vs-iguana",
  },
  {
    slug: "corepoint-vs-iguana",
    title: "Corepoint vs Iguana",
    summary: "A migration-oriented comparison for Corepoint users reviewing options.",
    category: "Comparison",
    href: "/corepoint-vs-iguana",
  },
];

export const routableSlugs = Object.keys(marketingPages);
