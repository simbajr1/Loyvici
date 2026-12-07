import {
  DimensionSummary,
  RateCardEntry,
  ResourceCatalogItem,
  ServiceGroup,
  WorkProject,
} from '../types';

export const BRAND_ASSETS = {
  primaryLogo: `${import.meta.env.BASE_URL}assets/aistudio/LoyVici_PRIMARY_LOGO_460f549a.png`,
  icon: `${import.meta.env.BASE_URL}assets/aistudio/LoyVici_logo_icon_daafcaee.png`,
  monochromeBlack: `${import.meta.env.BASE_URL}assets/aistudio/Monochrome_black_3310d72d.png`,
  monochromeWhite: `${import.meta.env.BASE_URL}assets/aistudio/Monochrome_white_d418ce49.png`,
  purpleSwatch: `${import.meta.env.BASE_URL}assets/aistudio/PURPLE_cf89a99b.png`,
  turquoiseSwatch: `${import.meta.env.BASE_URL}assets/aistudio/Turquoise_a8cb0b76.png`,
  fontsGuide: `${import.meta.env.BASE_URL}assets/aistudio/FONTS_ef81bfef.png`,
};

export const BRAND_COLORS = {
  purple: '#730170',
  turquoise: '#03B5E5',
};

export const DIMENSIONS: DimensionSummary[] = [
  {
    id: 'studio',
    number: '01',
    verb: 'CREATE',
    name: 'LoyVici Studio',
    tagline: 'We design for organisations.',
    description:
      'We build identities, experiences and communication that give ideas form and organisations a distinctive voice.',
    ctaLabel: 'Explore the Studio',
    accentColor: 'purple',
  },
  {
    id: 'products',
    number: '02',
    verb: 'BUILD',
    name: 'LoyVici Products',
    tagline: 'We create tools people can use.',
    description:
      'From digital resources and practical toolkits to publications, templates and creative products, we turn knowledge into useful things.',
    ctaLabel: 'Explore Products',
    accentColor: 'turquoise',
  },
  {
    id: 'impact',
    number: '03',
    verb: 'INFLUENCE',
    name: 'LoyVici Impact',
    tagline: 'We design for social change.',
    description:
      'Through research, advocacy, storytelling and public-interest design, we explore ideas and challenges shaping our societies.',
    ctaLabel: 'Explore Impact',
    accentColor: 'purple',
  },
  {
    id: 'community',
    number: '04',
    verb: 'ENABLE',
    name: 'LoyVici Community',
    tagline: 'We build with communities.',
    description:
      'We bring people, creativity and technology together to turn everyday challenges into practical ideas, skills and opportunities.',
    ctaLabel: 'Explore Community',
    accentColor: 'turquoise',
  },
];

export const APPROACH_STEPS = [
  {
    number: '01',
    title: 'Understand',
    description: 'We listen, observe and investigate the challenge.',
  },
  {
    number: '02',
    title: 'Imagine',
    description: 'We explore possibilities and develop ideas.',
  },
  {
    number: '03',
    title: 'Create',
    description: 'We translate thinking into tangible solutions.',
  },
  {
    number: '04',
    title: 'Activate',
    description: 'We put ideas into the world, learn and improve.',
  },
];

export const SELECTED_WORK: WorkProject[] = [
  {
    id: 'civic-voice-identity',
    title: 'Pan-African Civic Alliance Brand & Summit System',
    category: 'Identities & Experiences',
    dimension: 'LoyVici Studio',
    year: '2026',
    clientType: 'Regional Advocacy Coalition',
    summary:
      'Comprehensive visual identity, editorial guidelines, and environmental wayfinding system for a multi-country civic forum.',
    challenge:
      'Unify 14 partner coalitions under a single recognizable visual voice across print reports, digital campaigns, and physical conference spaces.',
    solution:
      'Built a modular identity architecture anchored by expressive serif typography, high-contrast bilingual signage, and ready-to-deploy exhibition templates.',
    deliverables: [
      'Brand strategy & positioning',
      'Logo system & brand guidelines',
      'Event collateral & wayfinding',
      'Digital campaign templates',
    ],
    outcome: 'Adopted across 14 partner offices with unified summit collateral.',
    motif: 'identity',
  },
  {
    id: 'policy-atlas-toolkit',
    title: 'Urban Mobility Data Explorer & Policy Brief System',
    category: 'Digital Products & Tools',
    dimension: 'LoyVici Products',
    year: '2026',
    clientType: 'Public Transport Research Network',
    summary:
      'Interactive commuter data display paired with an editable 40-page publication and policy brief template system.',
    challenge:
      'Municipal planners and civil society researchers struggled to translate dense survey spreadsheets into clear public briefs.',
    solution:
      'Created an editable data-visualisation toolkit and structured editorial publication system so research teams ship clear briefs in days instead of months.',
    deliverables: [
      'Editable policy brief templates',
      'Interactive information display',
      'Spatial commuter corridor maps',
      'Facilitator presentation deck',
    ],
    outcome: 'Cut publication production time across 6 municipal research teams.',
    motif: 'product',
  },
  {
    id: 'youth-livelihoods-lab',
    title: 'Youth Livelihoods & Digital Access Field Atlas',
    category: 'Research & Storytelling',
    dimension: 'LoyVici Impact',
    year: '2026',
    clientType: 'LoyVici Impact Lab',
    summary:
      'Participatory research synthesis, documentary storytelling, and public-interest visual explainers examining youth enterprise and digital inclusion.',
    challenge:
      'Policy debates around youth employment often miss the lived realities of informal digital artisans and young women entrepreneurs.',
    solution:
      'Conducted community-based research and translated findings into visual explainers, policy briefs, and public dialogue roundtables.',
    deliverables: [
      'Participatory field research',
      'Research-based infographics',
      'Public-facing explainers',
      'Policy position paper',
    ],
    outcome: 'Shared at 4 regional policy dialogues and community roundtables.',
    motif: 'research',
  },
  {
    id: 'informal-makers-sprint',
    title: 'Neighbourhood Makers & Micro-Brand Co-Design Lab',
    category: 'Community Innovation',
    dimension: 'LoyVici Community',
    year: '2026',
    clientType: 'Community Organisers & Small Businesses',
    summary:
      'Hands-on prototyping cycles helping informal workers, young creatives, and small-business owners build practical brand and digital tools.',
    challenge:
      'Local makers and neighbourhood enterprises had strong products but lacked accessible design systems, digital catalogues, and shared mapping tools.',
    solution:
      'Facilitated our 7-step Observe-to-Launch workshops to co-create local business identities, neighbourhood resource maps, and mobile-ready catalogues.',
    deliverables: [
      'Community service map',
      'Local business brand kits',
      'Mobile digital product catalogue',
      'Peer learning workbook',
    ],
    outcome: '24 local participants launched portfolio-ready brands and community tools.',
    motif: 'community',
  },
];

export const STUDIO_SERVICES: ServiceGroup[] = [
  {
    code: 'A',
    title: 'Brand identity & strategy',
    summary:
      'We help organisations define how they look, sound and present themselves to the world.',
    items: [
      'Brand strategy and positioning',
      'Brand identity development',
      'Logo design and visual systems',
      'Brand guidelines',
      'Brand refresh and evolution',
      'Corporate identity and stationery',
    ],
  },
  {
    code: 'B',
    title: 'Graphic & communication design',
    summary:
      'We translate information and ideas into compelling visual communication.',
    items: [
      'Marketing and promotional materials',
      'Reports and publications',
      'Editorial and layout design',
      'Infographics',
      'Presentations and pitch decks',
      'Posters, brochures and flyers',
      'Campaign communication materials',
    ],
  },
  {
    code: 'C',
    title: 'Digital experiences & UX/UI',
    summary:
      'We design digital experiences that make information, services and platforms easier to access and use.',
    items: [
      'Website design',
      'UX research and strategy',
      'User interface design',
      'Website prototyping',
      'Mobile-first experiences',
      'Information architecture',
      'Digital platform design',
    ],
  },
  {
    code: 'D',
    title: 'Packaging & product design',
    summary:
      'We give physical products a visual identity and a meaningful presence.',
    items: [
      'Product packaging',
      'Labels and product presentation',
      'Packaging systems',
      'Product visualisation',
      'Promotional merchandise design',
    ],
  },
  {
    code: 'E',
    title: 'Social media & digital content',
    summary:
      'We help organisations communicate consistently and creatively across digital platforms.',
    items: [
      'Social media visual identities',
      'Social media campaign design',
      'Digital content systems',
      'Creative direction',
      'Digital advertisements',
      'Content templates',
    ],
  },
  {
    code: 'F',
    title: 'Events & experiential design',
    summary:
      'We bring brands and messages into physical spaces and shared experiences.',
    items: [
      'Event branding',
      'Exhibition and conference graphics',
      'Signage and wayfinding',
      'Environmental graphics',
      'Event collateral',
      'Exhibition and installation design',
    ],
  },
];

export const PRODUCTS_CATEGORIES: ServiceGroup[] = [
  {
    code: 'A',
    title: 'Organisational & advocacy tools',
    summary:
      'Practical resources that help organisations communicate their work, mobilise support and engage stakeholders.',
    items: [
      'Stakeholder presentations',
      'Advocacy toolkits',
      'Campaign toolkits',
      'Public-facing explainers',
      'Community engagement resources',
      'Facilitation guides',
      'Training materials',
    ],
  },
  {
    code: 'B',
    title: 'Publications & knowledge products',
    summary:
      'We make research, information and institutional knowledge accessible through thoughtful design and structure.',
    items: [
      'Research publications',
      'Reports and annual reports',
      'Policy brief templates',
      'Publication templates',
      'Editorial systems',
      'Digital publications',
      'Knowledge-sharing resources',
    ],
  },
  {
    code: 'C',
    title: 'Digital & creative resources',
    summary:
      'Reusable resources that make everyday creative and organisational work easier.',
    items: [
      'Presentation templates',
      'Graphic design templates',
      'Digital resource libraries',
      'Editable document systems',
      'Creative assets',
      'Visual communication resources',
    ],
  },
  {
    code: 'D',
    title: 'Data & information visualisation',
    summary:
      'We transform complex information into visual formats that help people understand patterns, relationships and insights.',
    items: [
      'Data visualisation',
      'Infographics',
      'Interactive information displays',
      'Dashboards',
      'Maps and spatial storytelling',
      'Visual explainers',
    ],
  },
  {
    code: 'E',
    title: 'Learning & capacity-building products',
    summary:
      'We develop learning experiences and practical resources that help people acquire and apply knowledge.',
    items: [
      'Online courses',
      'Digital learning materials',
      'Interactive learning resources',
      'Educational toolkits',
      'Training modules',
      'Learning presentations',
    ],
  },
  {
    code: 'F',
    title: 'AI & emerging creative technologies',
    summary:
      'We explore how emerging technologies can make creative and knowledge work more accessible, efficient and innovative.',
    items: [
      'Prompt engineering and prompt libraries',
      'AI-assisted creative workflows',
      'AI-enabled content tools',
      'Digital automation concepts',
      'Prototypes for emerging digital products',
    ],
  },
];

export const IMPACT_PRACTICES: ServiceGroup[] = [
  {
    code: 'A',
    title: 'Research & Insight',
    summary:
      'We investigate issues, generate knowledge and uncover insights that help organisations and communities understand the challenges and opportunities around them.',
    items: [
      'Qualitative research',
      'Desk research and literature reviews',
      'Community-based research',
      'Stakeholder mapping',
      'Needs assessments',
      'Participatory research',
      'Research synthesis and analysis',
      'Evidence-based recommendations',
    ],
  },
  {
    code: 'B',
    title: 'Strategic Communications',
    summary:
      'We help organisations communicate complex ideas, shape narratives and connect with the audiences that matter.',
    items: [
      'Communication strategies',
      'Message development and positioning',
      'Narrative development',
      'Strategic storytelling',
      'Communication campaigns',
      'Knowledge translation',
      'Public information materials',
    ],
  },
  {
    code: 'C',
    title: 'Advocacy & Influence',
    summary:
      'We use evidence, storytelling and creative communication to advance important issues, influence conversations and support social change.',
    items: [
      'Advocacy strategy development',
      'Advocacy campaigns',
      'Policy communication',
      'Public awareness campaigns',
      'Stakeholder engagement',
      'Policy briefs and position papers',
      'Campaign development',
      'Coalition and partnership communication',
    ],
  },
  {
    code: 'D',
    title: 'Visual Storytelling & Public Engagement',
    summary:
      'We make issues visible and accessible through creative formats that encourage understanding, dialogue and participation.',
    items: [
      'Documentary and visual storytelling',
      'Research-based infographics',
      'Data storytelling',
      'Public-facing explainers',
      'Creative campaigns',
      'Public conversations and dialogues',
      'Community storytelling',
      'Digital storytelling',
    ],
  },
  {
    code: 'E',
    title: 'Public Interest Design',
    summary:
      "We apply design thinking and creative practice to challenges that affect people's everyday lives.",
    items: [
      'Public information design',
      'Civic and community communication',
      'Human-centred design',
      'Social innovation concepts',
      'Participatory design',
      'Design for accessibility and inclusion',
      'Visual tools for public engagement',
    ],
  },
];

export const IMPACT_LAB_THEMES = [
  {
    number: '01',
    title: 'Mobility in Urban Cities',
    description:
      'Examining how residents navigate urban transport, street spaces, informal transit systems, and city infrastructure across growing African cities.',
    tags: ['Urban transit', 'Public space', 'Commuter experience', 'Spatial equity'],
  },
  {
    number: '02',
    title: 'African Youth',
    description:
      'Understanding the changing aspirations, opportunities and realities of young people across Africa.',
    tags: [
      'Youth livelihoods',
      'Entrepreneurship',
      'Creativity',
      'Skills and opportunities',
    ],
  },
  {
    number: '03',
    title: 'Digital Inclusion',
    description:
      'Investigating how technology shapes access, participation, livelihoods and opportunities.',
    tags: ['Digital access', 'Digital literacy', 'Technology', 'Emerging futures'],
  },
];

export const IMPACT_LAB_FORMS = [
  {
    title: 'Research',
    description: 'Studies, insights, working papers and policy recommendations.',
  },
  {
    title: 'Visual storytelling',
    description: 'Documentaries, illustrations, infographics and digital stories.',
  },
  {
    title: 'Campaigns',
    description: 'Advocacy initiatives, public awareness and behaviour-change campaigns.',
  },
  {
    title: 'Public conversations',
    description: 'Dialogues, roundtables, discussions and knowledge-sharing events.',
  },
  {
    title: 'Public-interest designs',
    description:
      'Maps, information systems, visual explainers and tools that help people engage with issues affecting their lives.',
  },
];

export const COMMUNITY_GROUPS = [
  {
    title: 'Young creatives',
    description:
      'People exploring their creative abilities, looking to develop their skills and turn their talents into opportunities.',
  },
  {
    title: 'Informal workers',
    description:
      'People working in informal economies who want to solve everyday challenges, improve their livelihoods or develop practical tools for their work.',
  },
  {
    title: 'Small-business owners',
    description:
      'Entrepreneurs looking to strengthen their businesses, improve their visibility, develop products or explore new ways of working.',
  },
  {
    title: 'Teens and young women',
    description:
      'Young people who want opportunities to experiment, learn, express themselves and participate in shaping their futures.',
  },
  {
    title: 'Community organisers',
    description:
      'People working within neighbourhoods and communities who have ideas for addressing local challenges.',
  },
  {
    title: 'Designers and makers',
    description:
      'Emerging and established creatives interested in collaboration, experimentation and developing practical solutions.',
  },
  {
    title: 'Local entrepreneurs and innovators',
    description:
      'People with ideas, skills and initiative who want to develop something useful for their communities or markets.',
  },
];

export const COMMUNITY_PROCESS = [
  'Observe',
  'Understand',
  'Design',
  'Prototype',
  'Test',
  'Improve',
  'Launch',
];

export const COMMUNITY_BUILDS = [
  {
    title: 'Digital resource',
    description:
      'Lightweight mobile guides, service directories, and practical digital tools built for everyday community access.',
  },
  {
    title: 'Community map',
    description:
      'Spatial stories and neighbourhood asset maps highlighting local services, transport routes, and shared opportunities.',
  },
  {
    title: 'Community campaign',
    description:
      'Locally grounded awareness materials, posters, and public engagement campaigns shaped with residents.',
  },
  {
    title: 'Local business brand',
    description:
      'Distinctive visual identities, packaging labels, and digital catalogues that help small enterprises stand out.',
  },
];

export const COMMUNITY_GAINS = [
  'Practical creative and digital skills.',
  'Experience in problem-solving and design thinking.',
  'Opportunities to develop and test ideas.',
  'Access to collaborative learning and peer networks.',
  'Portfolio-ready projects and practical experience.',
  'Opportunities to develop livelihood pathways and entrepreneurial ideas.',
];

export const RESOURCE_CATALOG: ResourceCatalogItem[] = [
  {
    key: 'reports',
    index: '01',
    title: 'Report & Publication Templates',
    description:
      'Editable layouts for annual reports, impact reports, policy briefs, publications and organisational documents.',
    ctaLabel: 'Browse Report Templates',
    formats: ['InDesign / Affinity', 'Figma', 'Canva & PowerPoint', 'Accessible PDF'],
    includes: [
      'Annual & Impact Report Master Grids (24–60 page modular spreads)',
      '4-page & 8-page Policy Brief Layouts with citation sidebars',
      'Executive Summary & Board Briefing Templates',
      'Typographic hierarchy, pull-quote, and chart styling sheets',
    ],
    samplePages: 'Modular A4 & US Letter editorial systems ready for institutional teams',
  },
  {
    key: 'research-tools',
    index: '02',
    title: 'Research Tools & Toolkits',
    description:
      'Practical research frameworks, data collection tools, workbooks, guides and facilitation resources.',
    ctaLabel: 'Browse Research Tools',
    formats: ['Interactive PDF', 'Print Workbooks', 'Miro / FigJam Boards', 'Word & Docs'],
    includes: [
      'Participatory Field Research & Interview Protocol Packs',
      'Stakeholder Mapping & Community Insight Canvas Sheets',
      'Workshop Facilitation Guides (Observe-to-Launch Playbooks)',
      'Synthesis & Evidence-to-Action Matrix Templates',
    ],
    samplePages: 'Field-tested frameworks for NGOs, researchers, and facilitators',
  },
  {
    key: 'visual-assets',
    index: '03',
    title: 'Illustrations & Visual Assets',
    description:
      'Custom illustrations, icon sets, infographics and visual resources that help communicate your work.',
    ctaLabel: 'Explore Visual Resources',
    formats: ['SVG Vector', 'High-Res PNG', 'Figma Component Library', 'AI / EPS'],
    includes: [
      'Context-Authentic Pan-African Editorial Illustration Packs',
      'Civic, Mobility, Youth & Digital Inclusion Icon Sets',
      'Editable Data Visualisation & Infographic Chart Kits',
      'Public-Interest Explainer & Wayfinding Graphic Elements',
    ],
    samplePages: 'Scalable vector systems designed for reports, campaigns, and digital tools',
  },
  {
    key: 'presentations',
    index: '04',
    title: 'Communication & Presentation Materials',
    description:
      'Presentation decks, communication templates, campaign materials and branded visual resources.',
    formats: ['PowerPoint / Keynote', 'Google Slides', 'Figma', 'Social Kit Formats'],
    includes: [
      'Donor, Investor & Stakeholder Pitch Deck Systems',
      'Advocacy & Public Campaign Social Media Template Suites',
      'Branded Organisational Letterhead, Fact Sheets & One-Pagers',
      'Event & Roundtable Slide Decks + Digital Handouts',
    ],
    samplePages: 'Cohesive slide and campaign systems for clear, consistent messaging',
  },
];

export const CUSTOM_QUOTE_CRITERIA = [
  'Scope and complexity.',
  'Number of pages or design assets.',
  'Content development requirements.',
  'Editable formats and file specifications.',
  'Delivery timelines and usage rights.',
];

export const RATE_CARD_SCHEDULE: RateCardEntry[] = [
  {
    dimension: 'LoyVici Studio',
    service: 'Brand Identity & Visual System',
    scope: 'Strategy, logo suite, colour & type system, brand guidelines',
    timeline: '4–6 weeks',
    startingTier: 'Custom Tier · Core / Full System',
  },
  {
    dimension: 'LoyVici Studio',
    service: 'Editorial Report & Publication Design',
    scope: 'Layout architecture, custom infographics, print & digital PDF',
    timeline: '2–4 weeks',
    startingTier: 'Per-page or full-publication package',
  },
  {
    dimension: 'LoyVici Studio',
    service: 'Digital Experience & UX/UI Website',
    scope: 'Information architecture, UX research, responsive UI & prototype',
    timeline: '4–8 weeks',
    startingTier: 'Scoped by page count & functionality',
  },
  {
    dimension: 'LoyVici Products',
    service: 'Organisational Templates & Toolkits',
    scope: 'Report templates, facilitation guides, editable slide & asset kits',
    timeline: '1–3 weeks',
    startingTier: 'Standard pack or tailored adaptation',
  },
  {
    dimension: 'LoyVici Impact',
    service: 'Research, Strategic Comms & Advocacy',
    scope: 'Field research, policy briefs, visual storytelling & campaigns',
    timeline: '4–12 weeks',
    startingTier: 'Institutional & development partner scope',
  },
  {
    dimension: 'LoyVici Community',
    service: 'Community Co-Design & Enablement Sprints',
    scope: 'Hands-on workshops, community maps & local micro-enterprise kits',
    timeline: '2–6 weeks',
    startingTier: 'Sponsored / partnership co-funded model',
  },
];
