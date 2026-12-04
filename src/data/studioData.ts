export interface PageMeta {
  title: string;
  description: string;
  path: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  deliverables: string[];
  benefits: string[];
  idealFor: string;
  iconName: 'palette' | 'layout' | 'search' | 'share';
}

export type PortfolioCategory =
  | 'All'
  | 'Canva Designs'
  | 'Website Designs'
  | 'SEO Projects'
  | 'Social Media Marketing';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  label: string;
  year: string;
  image?: string;
  imageAlt: string;
  mockupType?: 'canva-poster' | 'wp-wireframe';
  shortDescription: string;
  objective: string;
  approach: string;
  tools: string[];
  deliverables: string[];
  outcome: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  details: string;
  deliverable: string;
}

export interface ValuePillar {
  number: string;
  title: string;
  description: string;
}

export interface SkillItem {
  name: string;
  focus: string;
  description: string;
}

export const BRAND = {
  name: 'Natha Nasny',
  role: 'Creative Digital Marketer',
  certification: 'Digital Marketing Training – Haris and Co Academy',
  tagline: 'Creative Strategies. Meaningful Connections. Digital Growth.',
  finalMessage: 'Natha Nasny – Creative Digital Solutions for Growing Businesses.',
  email: 'nasninatha@gmail.com',
  whatsappUrl: 'https://wa.me/919000000000?text=Hello%20Natha%2C%20I%20would%20like%20to%20discuss%20a%20digital%20marketing%20project.',
  linkedinUrl: 'https://www.linkedin.com/in/natha-nasny',
  instagramUrl: 'https://www.instagram.com/natha.nasny.studio',
};

export const PAGE_META: Record<string, PageMeta> = {
  home: {
    title: 'Natha Nasny – Creative Digital Marketer | Studio Portfolio',
    description:
      'Creative digital marketer offering Canva graphic design, WordPress & Elementor web design, SEO services, and social media marketing for growing businesses.',
    path: '/',
  },
  about: {
    title: 'About Natha Nasny – Creative Digital Marketer',
    description:
      'Meet Natha Nasny, a digital marketer trained at Haris and Co Academy specializing in Canva design, WordPress websites, SEO, and social media strategy.',
    path: '/about',
  },
  services: {
    title: 'Digital Marketing Services – Natha Nasny Studio',
    description:
      'Explore Canva graphic design, WordPress & Elementor website development, SEO services, and social media marketing tailored for startups and small businesses.',
    path: '/services',
  },
  portfolio: {
    title: 'Portfolio & Concept Projects – Natha Nasny Studio',
    description:
      'View curated Canva brand designs, WordPress website mockups, on-page SEO audits, and social media marketing concept projects by Natha Nasny.',
    path: '/portfolio',
  },
  process: {
    title: 'My 5-Step Digital Marketing Process – Natha Nasny',
    description:
      'Discover how Natha Nasny turns business ideas into digital impact through Discover, Research, Strategize, Create, and Improve.',
    path: '/process',
  },
  whyMe: {
    title: 'Why Work With Me – Natha Nasny Digital Marketing',
    description:
      'Creative thinking meets strategic execution. Learn how Natha Nasny supports startups, personal brands, and SMEs with attentive digital solutions.',
    path: '/why-work-with-me',
  },
  contact: {
    title: 'Contact Natha Nasny – Start Your Digital Growth Project',
    description:
      'Connect with Natha Nasny via contact form, email, or WhatsApp to strengthen your brand identity, website design, SEO, and social media presence.',
    path: '/contact',
  },
};

export const STUDIO_IMAGES = {
  portrait: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_1.11.44_PM_1_85e0c698.png',
  aboutPortrait: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_1.11.44_PM_1_85e0c698.png',
  workspace: '/src/assets/images/workspace_creative_studio_1796365771805.jpg',
  canvaBrand: '/src/assets/images/portfolio_canva_brand_1796365771849.jpg',
  wordpressMockup: '/src/assets/images/portfolio_wordpress_mockup_1796365772204.jpg',
  smmCampaign: '/src/assets/images/portfolio_smm_campaign_1796365772448.jpg',
  seoWorkspace: '/src/assets/images/portfolio_seo_workspace_1796365773161.jpg',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'canva-graphic-design',
    number: '01',
    title: 'Canva Graphic Design',
    shortTitle: 'Canva Design',
    summary:
      'Cohesive, scroll-stopping brand visuals designed in Canva to give startups and growing businesses an unmistakable, polished presence across print and digital channels.',
    deliverables: [
      'Social media creatives & carousel templates',
      'Promotional posters & event flyers',
      'Business advertisements for Meta & Google display',
      'Branding materials (brand boards, brochures, rate cards)',
      'Custom reusable marketing creatives',
    ],
    benefits: [
      'Maintains visual consistency across every customer touchpoint',
      'Editable Canva templates empower your team to publish quickly',
      'Communicates brand credibility from the very first impression',
    ],
    idealFor: 'Startups, local businesses, personal brands, and e-commerce launches',
    iconName: 'palette',
  },
  {
    id: 'website-designing',
    number: '02',
    title: 'Website Designing',
    shortTitle: 'Web Design',
    summary:
      'Thoughtfully structured WordPress and Elementor websites built for clarity, fast browsing, and effortless content editing—so your business looks trustworthy on every screen.',
    deliverables: [
      'WordPress website design & architecture',
      'Elementor website development with global design tokens',
      'Multi-page business websites',
      'Conversion-focused campaign landing pages',
      'Responsive desktop, tablet, and mobile layouts',
    ],
    benefits: [
      'Guides visitors naturally toward inquiries and bookings',
      'Clean Elementor section structure makes future updates simple',
      'Mobile-first responsiveness ensures smooth viewing on phones',
    ],
    idealFor: 'Service providers, small & medium businesses, and founders',
    iconName: 'layout',
  },
  {
    id: 'search-engine-optimization',
    number: '03',
    title: 'Search Engine Optimization (SEO)',
    shortTitle: 'SEO Services',
    summary:
      'Structured foundational SEO practices that help search engines understand your pages and help high-intent customers discover your brand organically.',
    deliverables: [
      'Targeted keyword research & search intent mapping',
      'On-page SEO (titles, meta descriptions, heading hierarchy)',
      'Website structure & internal link optimization',
      'SEO-friendly website & blog content structuring',
      'Basic technical & content website audits',
    ],
    benefits: [
      'Improves organic discoverability for relevant local and niche searches',
      'Eliminates structural gaps such as duplicate headings or missing alt text',
      'Creates a clear roadmap for sustainable content publishing',
    ],
    idealFor: 'Established companies, niche stores, and new websites building authority',
    iconName: 'search',
  },
  {
    id: 'social-media-marketing',
    number: '04',
    title: 'Social Media Marketing (SMM)',
    shortTitle: 'Social Media',
    summary:
      'Intentional social media planning and creative execution on Instagram and Facebook to build brand recognition, trust, and meaningful community engagement.',
    deliverables: [
      'Tailored social media strategy & content pillars',
      'Monthly content planning & editorial calendars',
      'Cohesive social media post & story design',
      'Instagram and Facebook marketing campaigns',
      'Audience & brand engagement strategies',
    ],
    benefits: [
      'Replaces sporadic posting with a clear, purposeful brand voice',
      'Strengthens visual harmony across your Instagram grid',
      'Encourages genuine conversations and warm inbound inquiries',
    ],
    idealFor: 'E-commerce brands, cafes, boutiques, and personal brands',
    iconName: 'share',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'botanical-atelier-canva',
    title: 'The Botanical Atelier & Aurora Skincare — Visual Ad Suite',
    category: 'Canva Designs',
    label: 'Concept Project',
    year: '2026',
    image: STUDIO_IMAGES.canvaBrand,
    imageAlt:
      'Editorial flat-lay of Canva skincare brand boards, promotional cards, and colour palettes arranged on warm beige linen',
    shortDescription:
      'A cohesive suite of product launch cards, brand colour boards, and social advertisement creatives crafted in Canva for a clean botanical skincare concept.',
    objective:
      'Establish a calm, trustworthy visual identity that translates cleanly across Instagram carousel ads, launch flyers, and digital brand guides.',
    approach:
      'Developed an organic palette pairing sage green and warm cream with balanced serif-and-sans typography, structured into reusable modular Canva templates.',
    tools: ['Canva Pro', 'Brand Typography Pairing', 'Ad Layout Grid'],
    deliverables: [
      '6-piece promotional card & flyer suite',
      'Brand colour & font reference board',
      'Square & story-format social ad templates',
    ],
    outcome:
      'Delivered a unified, print- and social-ready visual system ready for rapid seasonal campaign adaptation.',
  },
  {
    id: 'bloom-botanica-wordpress',
    title: 'Bloom & Botanica — WordPress & Elementor Website Design',
    category: 'Website Designs',
    label: 'Concept Project',
    year: '2026',
    image: STUDIO_IMAGES.wordpressMockup,
    imageAlt:
      'Laptop on travertine desk displaying the Bloom & Botanica WordPress and Elementor lifestyle website layout',
    shortDescription:
      'A responsive multi-page WordPress and Elementor business website concept designed for an indoor plant and botanical lifestyle studio.',
    objective:
      'Design a serene, easy-to-navigate editorial storefront that highlights care guides, brand storytelling, and clear inquiry pathways.',
    approach:
      'Built around Elementor global colours and typography tokens with alternating content-and-media sections, clear H1/H2 hierarchy, and responsive breakpoints.',
    tools: ['WordPress', 'Elementor', 'Responsive Grid Architecture', 'On-Page SEO'],
    deliverables: [
      'Home, Story, Care Journal & Inquiry page layouts',
      'Global colour and typography style guide',
      'Mobile and tablet responsive adjustments',
    ],
    outcome:
      'Demonstrates an intuitive, editable WordPress layout structure tailored for small lifestyle and retail businesses.',
  },
  {
    id: 'aurora-studio-smm',
    title: 'Aurora Living — Instagram Grid & Engagement Strategy',
    category: 'Social Media Marketing',
    label: 'Concept Project',
    year: '2026',
    image: STUDIO_IMAGES.smmCampaign,
    imageAlt:
      'Smartphone showing a curated warm minimalist Instagram feed layout beside linen fabric and ceramic stationery',
    shortDescription:
      'A 4-week Instagram and Facebook content strategy, editorial grid plan, and engagement framework for a boutique homeware studio concept.',
    objective:
      'Transform an inconsistent social presence into a cohesive visual feed that communicates craftsmanship and sparks audience saves and DMs.',
    approach:
      'Defined four core content pillars—Behind the Craft, Styling Guides, Product Spotlights, and Community Prompts—paired with a harmonious 9-tile visual rhythm.',
    tools: ['Instagram & Facebook Strategy', 'Canva Templates', 'Editorial Calendar'],
    deliverables: [
      'Monthly content calendar & posting cadence',
      '9-grid visual layout & story highlight covers',
      'Caption frameworks and community engagement prompts',
    ],
    outcome:
      'Provided a structured, repeatable monthly publishing workflow tailored for small e-commerce and lifestyle teams.',
  },
  {
    id: 'veridian-seo-audit',
    title: 'Veridian Craft Goods — Keyword & On-Page SEO Blueprint',
    category: 'SEO Projects',
    label: 'Concept Project',
    year: '2026',
    image: STUDIO_IMAGES.seoWorkspace,
    imageAlt:
      'Content strategy notebook and tablet displaying search visibility wireframes and keyword architecture',
    shortDescription:
      'A comprehensive beginner-to-growth SEO audit, keyword map, and on-page content restructuring plan for an artisan e-commerce website concept.',
    objective:
      'Identify structural search barriers and map high-intent product and informational keywords to dedicated landing pages.',
    approach:
      'Audited heading hierarchy, meta titles, URL slugs, and image alt attributes, then organized target keywords into commercial and informational clusters.',
    tools: ['Keyword Research', 'On-Page SEO Audit', 'Content Architecture'],
    deliverables: [
      'Basic website SEO audit checklist & priority fixes',
      'Title tag & meta description rewrites for core pages',
      '20-term keyword cluster & blog topic roadmap',
    ],
    outcome:
      'Established a clean, search-friendly page hierarchy and actionable optimization checklist ready for WordPress implementation.',
  },
  {
    id: 'cafe-lumiere-posters',
    title: 'Café Lumière — Seasonal Campaign Posters & Ads',
    category: 'Canva Designs',
    label: 'Concept Project',
    year: '2026',
    mockupType: 'canva-poster',
    imageAlt: 'Café Lumière seasonal poster and digital advertisement creative preview',
    shortDescription:
      'A warm, editorial promotional poster and Instagram Story ad series created in Canva for an independent specialty coffee bar concept.',
    objective:
      'Promote a seasonal menu launch with clean typography and inviting colour harmony suitable for both in-store print and local social ads.',
    approach:
      'Balanced generous off-white breathing room with deep olive focal CTAs and structured menu hierarchy so key offers read clearly in under three seconds.',
    tools: ['Canva', 'Print & Digital Sizing', 'Visual Hierarchy'],
    deliverables: [
      'A4 promotional poster layout',
      'Instagram Story & feed announcement graphics',
      'Menu highlight card templates',
    ],
    outcome:
      'Ready-to-publish promotional kit showcasing how clear layout restraint elevates small hospitality brands.',
  },
  {
    id: 'kora-wellness-landing',
    title: 'Kora Holistic Studio — Elementor Landing Page Wireframe',
    category: 'Website Designs',
    label: 'Concept Project',
    year: '2026',
    mockupType: 'wp-wireframe',
    imageAlt: 'Kora Holistic Studio responsive Elementor landing page wireframe preview',
    shortDescription:
      'A conversion-focused single-page service landing layout built around Elementor sections, clear service blocks, and friction-free inquiry routing.',
    objective:
      'Help a wellness entrepreneur present services clearly and convert mobile visitors into discovery call bookings.',
    approach:
      'Structured the flow from value proposition to service breakdown, founder introduction, and direct WhatsApp/form contact without visual clutter.',
    tools: ['WordPress', 'Elementor Flexbox Containers', 'Mobile-First UX'],
    deliverables: [
      'Desktop & mobile responsive landing page structure',
      'Reusable service card and CTA strip templates',
      'SEO-ready H1–H3 section blueprint',
    ],
    outcome:
      'Illustrates a clean, fast-scanning lead-generation layout adaptable for solo founders and local clinics.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    summary: 'Understand the business and its goals.',
    details:
      'Every project begins by listening carefully—learning your brand story, core offerings, target customer profile, and what meaningful digital growth looks like for your stage of business.',
    deliverable: 'Discovery brief & brand alignment notes',
  },
  {
    number: '02',
    title: 'Research',
    summary: 'Analyse the audience, competitors and opportunities.',
    details:
      'I examine how similar businesses position themselves online, review relevant search terms and social trends, and uncover practical gaps where your brand can stand out clearly.',
    deliverable: 'Audience insights, keyword ideas & competitor snapshot',
  },
  {
    number: '03',
    title: 'Strategize',
    summary: 'Develop an effective digital marketing approach.',
    details:
      'Findings are translated into a focused roadmap covering visual direction, website page flow, SEO structure, and social media content pillars tailored to your resources.',
    deliverable: 'Actionable creative & digital strategy plan',
  },
  {
    number: '04',
    title: 'Create',
    summary: 'Design and implement the solutions.',
    details:
      'From crafting Canva creatives and social calendars to assembling responsive WordPress & Elementor pages and applying on-page SEO, every asset is built with care and precision.',
    deliverable: 'Polished designs, website pages & optimized content',
  },
  {
    number: '05',
    title: 'Improve',
    summary: 'Review performance and identify improvements.',
    details:
      'Digital presence is never static. I review layout usability, engagement signals, and search hygiene to refine messaging, sharpen visuals, and support steady progress.',
    deliverable: 'Post-launch review & next-step recommendations',
  },
];

export const VALUE_PILLARS: ValuePillar[] = [
  {
    number: '01',
    title: 'Creative and Customised Solutions',
    description:
      'No cookie-cutter templates. Every colour choice, visual layout, and content plan is adapted to reflect your brand’s authentic character.',
  },
  {
    number: '02',
    title: 'Business-Focused Strategies',
    description:
      'Creativity works best with purpose. Design and content decisions are aligned around attracting the right audience and encouraging real inquiries.',
  },
  {
    number: '03',
    title: 'Attention to Detail',
    description:
      'From clean typographic spacing and image alt text to mobile responsiveness, small details shape how trustworthy your brand feels.',
  },
  {
    number: '04',
    title: 'Consistent Communication',
    description:
      'Clear timelines, transparent progress updates, and collaborative feedback loops keep every project calm and predictable.',
  },
  {
    number: '05',
    title: 'User-Friendly Website Experiences',
    description:
      'Websites are structured so visitors find what they need effortlessly and business owners can manage updates comfortably in WordPress and Elementor.',
  },
  {
    number: '06',
    title: 'Continuous Learning and Improvement',
    description:
      'Grounded in structured training at Haris and Co Academy and ongoing practical projects, I stay committed to refining craft and modern best practices.',
  },
];

export const CORE_SKILLS: SkillItem[] = [
  {
    name: 'Canva',
    focus: 'Visual Identity & Campaign Creatives',
    description:
      'Designing brand-consistent social posts, promotional posters, ad creatives, and reusable client templates.',
  },
  {
    name: 'WordPress',
    focus: 'CMS Architecture & Publishing',
    description:
      'Setting up structured multi-page business websites, clean permalink structures, and manageable content workflows.',
  },
  {
    name: 'Elementor',
    focus: 'Responsive Visual Page Building',
    description:
      'Configuring global colours, typography systems, reusable headers/footers, and mobile-responsive landing pages.',
  },
  {
    name: 'SEO',
    focus: 'Keyword Research & On-Page Foundations',
    description:
      'Structuring H1–H3 headings, meta descriptions, descriptive alt tags, internal links, and basic site audits.',
  },
  {
    name: 'Social Media Marketing',
    focus: 'Instagram & Facebook Growth Systems',
    description:
      'Planning editorial calendars, crafting engagement-focused captions, and aligning visual grids with brand goals.',
  },
];
