export interface ServiceItem {
  slug: string;
  index: string;
  shortTitle: string;
  title: string;
  tagline: string;
  summary: string;
  introduction: string;
  capabilities: string[];
  formats: string[];
  workflowNotes?: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  relatedSlugs: string[];
  accentTheme: 'dark' | 'light';
}

export const TOUCHPOINTS_360 = [
  { id: 'strategy', label: 'Strategy & Ideation', slug: 'integrated-campaigns' },
  { id: 'content', label: 'Content Creation', slug: 'integrated-campaigns' },
  { id: 'video', label: 'Video Production', slug: 'video-production' },
  { id: 'television', label: 'Television & Broadcast', slug: 'television-broadcast' },
  { id: 'print', label: 'Print & Publishing', slug: 'print-publishing' },
  { id: 'radio', label: 'Radio', slug: 'radio-podcasts' },
  { id: 'digital', label: 'Digital Media', slug: 'digital-social' },
  { id: 'social', label: 'Social Media', slug: 'digital-social' },
  { id: 'cinema', label: 'Cinema Activations', slug: 'cinema-activations' },
  { id: 'onground', label: 'On-Ground Activations', slug: 'on-ground-activations' },
  { id: 'podcasts', label: 'Podcasts', slug: 'radio-podcasts' },
  { id: 'custom', label: 'Customised Engagement', slug: 'custom-engagement' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    slug: 'integrated-campaigns',
    index: '01',
    shortTitle: 'Integrated Campaigns',
    title: 'Integrated Campaigns & Patient Education',
    tagline: 'Multi-touchpoint campaign architecture built around clear medical narratives.',
    summary:
      'Conceptualising and executing 360-degree patient education and doctor-engagement campaigns that unite content, media, and community touchpoints.',
    introduction:
      'Healthcare communication works best when patients and clinicians encounter a consistent, credible message across every context they trust. FLC designs integrated 360-degree campaigns where strategy, creative production, doctor engagement, and multi-channel distribution reinforce one another across a structured calendar.',
    capabilities: [
      '360-degree campaign ideation and thematic narrative architecture',
      'Multi-touch patient education planning across print, broadcast, digital, and physical venues',
      'Structured doctor engagement and clinician-led awareness journeys',
      'Brand proposition translation into compliant, audience-friendly educational formats',
      'Cross-channel scheduling connecting health days, community events, and digital reinforcement',
      'Campaign documentation, consent workflows, and milestone coordination',
    ],
    formats: [
      'Annual Multi-Touch Awareness Calendars',
      'Doctor Engagement Programmes',
      'Patient Education Toolkits',
      'Health-Day Integrated Activations',
      'QR-Linked Print-to-Video Journeys',
      'Co-branded Awareness Modules',
    ],
    relatedSlugs: ['video-production', 'television-broadcast', 'digital-social'],
    accentTheme: 'dark',
  },
  {
    slug: 'video-production',
    index: '02',
    shortTitle: 'Video & Animation',
    title: 'Video Production, Animation & Medicolegal Content',
    tagline: 'From live doctor shoots to 3D medical explainers and compliance-led visual formats.',
    summary:
      'End-to-end scripting, multi-location filming, editing, whiteboard animation, motion graphics, 3D medical animation, and medicolegal explainers.',
    introduction:
      'FLC produces broadcast-ready and digital-ready video assets tailored for healthcare and corporate communication. Beyond live-action doctor interviews and clinic walkthroughs, our production pipeline covers specialized animation and medicolegal visual formats engineered for complex clinical and ethical topics.',
    capabilities: [
      'In-house scripting, storyboarding, shooting, and post-production',
      'Doctor interviews, clinic walkthroughs, and compliant testimonial production',
      'Multi-language production with regional-language voiceovers and subtitles',
      'Whiteboard animation and 2D motion graphics for clear step-by-step explainers',
      '3D medical animation illustrating physiological mechanisms and procedures',
      'Medicolegal video production covering consent explainers, case-law breakdowns, and ethical scenarios',
      'AI-assisted localisation workflows for voiceovers, captions, and platform cutdowns',
    ],
    formats: [
      'Doctor Health Bytes & Interviews',
      'Clinic & Facility Walkthroughs',
      '3D Medical Mechanism Animations',
      'Whiteboard Patient Explainers',
      'Medicolegal & Consent Explainers',
      'TV, Cinema & Social Aspect Cutdowns',
    ],
    workflowNotes:
      'All medical and medicolegal visual scripts undergo structured client and domain review prior to distribution.',
    relatedSlugs: ['television-broadcast', 'cinema-activations', 'integrated-campaigns'],
    accentTheme: 'light',
  },
  {
    slug: 'television-broadcast',
    index: '03',
    shortTitle: 'Television & Broadcast',
    title: 'Television & Broadcast Campaigns',
    tagline: 'Credible clinician visibility across national and regional broadcast formats.',
    summary:
      'Doctor health bytes, expert panels, virtual roundtables, and health-day television campaigns produced in multiple languages.',
    introduction:
      'Television remains one of the highest-trust channels for public health education at household scale. FLC plans and produces broadcast-ready healthcare programming—connecting doctors, subject-matter experts, and public awareness themes with national and regional television audiences.',
    capabilities: [
      'Broadcast-compliant doctor health bytes and short-form awareness features',
      'Multi-guest expert panel discussions and moderated studio roundtables',
      'Virtual panel production enabling remote participation from clinicians across regions',
      'Health-day special programming aligned with public awareness observances',
      'Multilingual dubbing, subtitling, and regional broadcast adaptation',
      'Complete scripting, studio or on-location capture, and broadcast mastering',
    ],
    formats: [
      '60–120 Second Doctor Health Bytes',
      'Moderated Studio Expert Panels',
      'Virtual Multi-City Clinician Roundtables',
      'Health-Day Broadcast Capsules',
      'Regional Language Broadcast Features',
    ],
    relatedSlugs: ['video-production', 'radio-podcasts', 'integrated-campaigns'],
    accentTheme: 'dark',
  },
  {
    slug: 'print-publishing',
    index: '04',
    shortTitle: 'Print & Publishing',
    title: 'Print & Editorial Publishing',
    tagline: 'Authoritative books, doctor-written columns, and practice-management publications.',
    summary:
      'End-to-end editorial publishing spanning healthcare books, Ask Your Doctor columns, financial literacy titles for clinicians, and business publications.',
    introduction:
      'Long-form print builds lasting authority. FLC conceptualises, edits, designs, and produces bespoke books and editorial features—ranging from educational healthcare publications and doctor-authored columns to practice-management and personal-finance books created specifically for medical practitioners.',
    capabilities: [
      'Concept-to-print book publishing for healthcare, finance, and business leadership',
      'Doctor-written healthcare articles and structured "Ask Your Doctor" editorial columns',
      'Practice-management content covering clinic setup, technology integration, and growth',
      'Financial literacy and legal compliance publishing tailored to medical professionals',
      'Multilingual print adaptation and editorial layout design',
      'Seamless integration of print artifacts with QR-linked video and digital resources',
    ],
    formats: [
      'Hardcover & Paperback Branded Books',
      'Ask Your Doctor Print Columns',
      'Practice-Management & Finance Guides',
      'Legal Compliance & Risk Handbooks',
      'Patient-Facing Educational Booklets',
    ],
    featuredImage: '/assets/aistudio/IMG-20250808-WA0005_-_Copy_8949359d.jpg',
    featuredImageAlt: 'The Personal Finance Book for Doctors published with Four Leaf Clover branding',
    relatedSlugs: ['integrated-campaigns', 'custom-engagement', 'digital-social'],
    accentTheme: 'light',
  },
  {
    slug: 'radio-podcasts',
    index: '05',
    shortTitle: 'Radio & Podcasts',
    title: 'Radio & Health Podcasts',
    tagline: 'Intimate, vernacular audio storytelling for commute, clinic, and digital listeners.',
    summary:
      'Multilingual doctor voice bytes, RJ-led health discussions, branded weekly radio capsules, and anchor-led podcast series.',
    introduction:
      'Audio fosters personal, distraction-free attention. FLC produces both broadcast radio formats and dedicated health podcast series—translating complex medical advice into warm, conversational, multilingual dialogue extended across streaming platforms and messaging channels.',
    capabilities: [
      'Multilingual doctor voice bytes scripted for clarity and listener retention',
      'RJ-led conversational health segments and caller-oriented Q&A formats',
      'Branded weekly awareness capsules and patient-story audio series',
      'Dedicated health podcast channel concepts with anchor-led clinician interviews',
      'Digital audio adaptation for streaming platforms and direct sharing channels',
      'Cross-promotion linking audio episodes with social video snippets',
    ],
    formats: [
      'Doctor Voice Bytes',
      'RJ-Led Awareness Discussions',
      'Branded Weekly Radio Capsules',
      'Anchor-Led Healthcare Podcasts',
      'Multilingual Audio Episodes',
    ],
    relatedSlugs: ['television-broadcast', 'digital-social', 'custom-engagement'],
    accentTheme: 'dark',
  },
  {
    slug: 'digital-social',
    index: '06',
    shortTitle: 'Digital & Social Media',
    title: 'Digital, Local Media & Social Engagement',
    tagline: 'Geo-targeted digital ecosystems, district-level storytelling, and doctor visibility.',
    summary:
      'Social media strategy, doctor video rollouts, local digital news formats, geo-targeted campaigns, Google Business Profile optimisation, and webinars.',
    introduction:
      'Modern healthcare discovery happens locally and socially. FLC builds structured digital presences that combine editorial social media calendars, short-form doctor videos, district-focused local digital storytelling, and practical local search hygiene so patients can discover and trust credible healthcare voices nearby.',
    capabilities: [
      'Social media strategy, editorial calendars, and platform management',
      'Doctor video editing with branded graphic sequences and thematic rollouts',
      'Local and district-level short video storytelling (2–5 minute educational tips)',
      'Geo-targeted digital campaigns tailored to specific cities and catchment areas',
      'Google Business Profile optimisation for clinics and healthcare practitioners',
      'Interactive live Q&A sessions, webinars, and digital community collaborations',
    ],
    formats: [
      'Thematic Doctor Video Series',
      'Local District Health Tip Features',
      'Geo-Targeted Awareness Campaigns',
      'Google Business Profile Optimisation',
      'Live Webinars & Digital Q&A',
    ],
    relatedSlugs: ['video-production', 'integrated-campaigns', 'custom-engagement'],
    accentTheme: 'light',
  },
  {
    slug: 'cinema-activations',
    index: '07',
    shortTitle: 'Cinema Activations',
    title: 'Cinema Activations & Theatre Engagement',
    tagline: 'High-impact audiovisual storytelling paired with foyer-to-mobile interaction.',
    summary:
      'Cinema advertising, pre-feature doctor video bytes, foyer posters and standees, and QR-code-driven educational journeys.',
    introduction:
      'Cinema environments offer captive, distraction-free attention on the largest screen in the room. FLC bridges big-screen storytelling with measurable post-screening action—pairing pre-feature audiovisual bytes with physical foyer installations and QR-enabled mobile resources.',
    capabilities: [
      'Cinema-ready audiovisual campaign spots and doctor health bytes',
      'Pre-feature awareness storytelling designed for theatre acoustics and scale',
      'Foyer standees, posters, and physical brand touchpoints',
      'QR-code integration connecting theatre audiences to video libraries and educational portals',
      'Metro and regional circuit planning coordinated with broader campaign calendars',
    ],
    formats: [
      'Pre-Feature Branded AV Spots',
      'Big-Screen Doctor Video Bytes',
      'Foyer Standees & Posters',
      'QR-Linked Educational Experiences',
    ],
    relatedSlugs: ['video-production', 'on-ground-activations', 'integrated-campaigns'],
    accentTheme: 'dark',
  },
  {
    slug: 'on-ground-activations',
    index: '08',
    shortTitle: 'On-Ground Activations',
    title: 'On-Ground Activations & Community Events',
    tagline: 'Participatory health movements uniting doctors, corporates, and citizens.',
    summary:
      'Walkathons, cyclethons, marathons, CPR training workshops, Yoga Day activities, corporate health drives, and verified awareness initiatives.',
    introduction:
      'Meaningful healthcare communication extends beyond screens into lived community participation. FLC conceptualises and coordinates large-scale and hyper-local on-ground health activations—from preventive fitness drives and hands-on CPR workshops to structured multi-centre awareness pledges.',
    capabilities: [
      'End-to-end planning for walkathons, cyclethons, and community marathons',
      'Hands-on CPR training sessions and preventive health workshops',
      'International Yoga Day and corporate wellness activations',
      'Multi-centre doctor and citizen pledge initiatives with verification workflows',
      'On-site event branding, media capture, and post-event digital amplification',
    ],
    formats: [
      'Walkathons, Cyclethons & Marathons',
      'CPR & First-Aid Training Camps',
      'Yoga Day & Corporate Activations',
      'Multi-Centre Awareness Pledges',
      'Health Screening & Education Booths',
    ],
    workflowNotes:
      'Any public record or certificate references are published strictly in accordance with verified documentation and client approval.',
    relatedSlugs: ['integrated-campaigns', 'cinema-activations', 'custom-engagement'],
    accentTheme: 'light',
  },
  {
    slug: 'custom-engagement',
    index: '09',
    shortTitle: 'Customised Engagement',
    title: 'Customised Doctor & Audience Engagement',
    tagline: 'Bespoke, personalised communication crafted for high-relevance connection.',
    summary:
      'Personalised doctor video greetings, festive health-tip series, regional-language micro-content, interactive webinars, and custom musical greetings.',
    introduction:
      'Standardised mass messaging rarely builds personal rapport. FLC develops customised engagement programmes that empower healthcare brands and clinicians to share thoughtful, personalised, culturally resonant communication across festive occasions, milestones, and educational workshops.',
    capabilities: [
      'Personalised doctor video messages and clinician-branded greeting campaigns',
      'Festive health-tip communication combining cultural warmth with preventive guidance',
      'Bespoke musical greetings and creative audio-visual keepsakes',
      'Regional-language customisation across scripts, graphics, and voiceovers',
      'QR-code and lightweight microsite distribution for instant sharing',
      'Curated webinars, workshops, and closed-group clinician engagement formats',
    ],
    formats: [
      'Personalised Doctor Video Greetings',
      'Festive Health-Tip Series',
      'Custom Musical Greetings',
      'Regional Micro-Video Kits',
      'Interactive Webinars & Workshops',
    ],
    relatedSlugs: ['integrated-campaigns', 'digital-social', 'print-publishing'],
    accentTheme: 'dark',
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
