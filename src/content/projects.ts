export interface PortfolioProject {
  slug: string;
  title: string;
  category:
    | 'Publishing'
    | 'Healthcare Campaigns'
    | 'Doctor Engagement'
    | 'On-Ground & Awareness';
  status: 'Supplied Portfolio Asset' | 'Candidate Campaign Format';
  authorOrContext: string;
  summary: string;
  channels: string[];
  image?: string;
  imageAlt?: string;
  notes?: string;
}

export interface CaseStudyItem {
  slug: string;
  title: string;
  statusLabel: string;
  overview: string;
  objective: string;
  challenge: string;
  strategy: string;
  execution: string;
  channels: string[];
  resultsNote: string;
  galleryImages: { src: string; alt: string }[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: 'the-personal-finance-book-for-doctors',
    title: 'The Personal Finance Book for Doctors',
    category: 'Publishing',
    status: 'Supplied Portfolio Asset',
    authorOrContext: 'Author: Amar Pandit · FLC Publishing Portfolio',
    summary:
      'Dedicated financial literacy and practice-building publication addressing wealth creation, tax planning, investing in practice, and brand building for medical professionals.',
    channels: ['Print Publishing', 'Book Design', 'Doctor Engagement'],
    image: '/assets/aistudio/IMG-20250808-WA0005_-_Copy_8949359d.jpg',
    imageAlt: 'Book cover: The Personal Finance Book for Doctors by Amar Pandit with Four Leaf Clover mark',
  },
  {
    slug: 'doc-whos-prescribing-your-investments',
    title: "Doc, Who's Prescribing Your Investments?",
    category: 'Publishing',
    status: 'Supplied Portfolio Asset',
    authorOrContext: 'Author: Shweta Jain · FLC Publishing Portfolio',
    summary:
      'Editorial book publication translating investment discipline into relatable medical-prescription metaphors crafted specifically for busy doctors.',
    channels: ['Print Publishing', 'Editorial Direction', 'Clinician Outreach'],
    image: '/assets/aistudio/IMG-20250808-WA0004_-_Copy_ab5127cd.jpg',
    imageAlt: "Book cover: Doc, Who's Prescribing Your Investments? by Shweta Jain with Four Leaf Clover mark",
  },
  {
    slug: 'dr-moneywise-women-doctors',
    title: 'Dr. Moneywise — Perspectives for Women Doctors',
    category: 'Publishing',
    status: 'Supplied Portfolio Asset',
    authorOrContext: 'Authors: Kiran Telang & Amit Trivedi · FLC Publishing Portfolio',
    summary:
      'Focused editorial publication offering financial independence perspectives and practical money frameworks tailored to women medical practitioners.',
    channels: ['Print Publishing', 'Editorial Design', 'Doctor Engagement'],
    image: '/assets/aistudio/IMG-20250808-WA0003_-_Copy_a3a34de4.jpg',
    imageAlt: 'Book cover: Dr. Moneywise Perspectives for Women Doctors by Kiran Telang and Amit Trivedi',
  },
  {
    slug: 'doctors-immunize-your-financial-health',
    title: 'Doctors Immunize Your Financial Health',
    category: 'Publishing',
    status: 'Supplied Portfolio Asset',
    authorOrContext: 'Multi-Author Financial Anthology · FLC Publishing Portfolio',
    summary:
      'Complimentary financial resilience anthology uniting insights from prominent financial planners to support clinicians during uncertain economic periods.',
    channels: ['Print Publishing', 'Anthology Curation', 'Doctor Engagement'],
    image: '/assets/aistudio/IMG-20250808-WA0006_-_Copy_8a04a7b1.jpg',
    imageAlt: 'Front and back cover of Doctors Immunize Your Financial Health published with Four Leaf Clover',
  },
  {
    slug: 'why-is-my-credit-report-screwed-up',
    title: 'Why Is My Credit Report Screwed Up?',
    category: 'Publishing',
    status: 'Supplied Portfolio Asset',
    authorOrContext: 'Author: Aparna Ramachandra · FLC Publishing Portfolio',
    summary:
      'Accessible personal-credit guide breaking down good credit, credit pitfalls, and credibility management in a direct, reader-friendly print format.',
    channels: ['Print Publishing', 'Cover Design', 'Financial Education'],
    image: '/assets/aistudio/IMG-20250808-WA0008_6e43c092.jpg',
    imageAlt: 'Book cover: Why Is My Credit Report Screwed Up? by Aparna Ramachandra with Four Leaf Clover mark',
  },
  {
    slug: 'fintegrity',
    title: 'Fintegrity — Integrity in Finance',
    category: 'Publishing',
    status: 'Supplied Portfolio Asset',
    authorOrContext: 'Author: Keval Bhanushali · FLC Publishing Portfolio',
    summary:
      'Clean editorial volume highlighting finance professionals committed to ethical advisory standards and trust-led practice.',
    channels: ['Print Publishing', 'Editorial Packaging'],
    image: '/assets/aistudio/IMG-20250808-WA0007_eddda375.jpg',
    imageAlt: 'Book cover: Fintegrity by Keval Bhanushali with Four Leaf Clover mark',
  },
  {
    slug: 'finance-for-non-finance',
    title: 'Finance for Non Finance — Empower, Enlighten & Excel',
    category: 'Publishing',
    status: 'Supplied Portfolio Asset',
    authorOrContext: 'Author: Vishal Thakkar · FLC Publishing Portfolio',
    summary:
      'High-contrast educational guide demystifying core financial concepts for non-finance professionals, practice owners, and corporate readers.',
    channels: ['Print Publishing', 'Educational Content'],
    image: '/assets/aistudio/IMG-20250808-WA0002_3ff05895.jpg',
    imageAlt: 'Book cover: Finance for Non Finance by Vishal Thakkar with Four Leaf Clover mark',
  },
  {
    slug: 'twelve-month-doctor-engagement-framework',
    title: '12-Month Integrated Doctor Engagement Architecture',
    category: 'Doctor Engagement',
    status: 'Candidate Campaign Format',
    authorOrContext: 'Illustrative Multi-Touch Programme · Company Profile Reference',
    summary:
      'A structured annual communication blueprint sequencing doctor onboarding, studio/clinic video shoots, broadcast segments, local digital tips, radio capsules, and community walkathons.',
    channels: [
      'Doctor Shoots',
      'Television',
      'Local Digital Media',
      'Radio',
      'Social Media',
      'On-Ground Events',
    ],
    notes:
      'Illustrative campaign blueprint from FLC company profile. Specific client identity and final participation metrics remain withheld pending formal publication sign-off.',
  },
  {
    slug: 'public-health-pledge-activation-model',
    title: 'Multi-Phase Health Awareness & Pledge Workflow',
    category: 'On-Ground & Awareness',
    status: 'Candidate Campaign Format',
    authorOrContext: 'Structured 4-Phase Campaign Model · Company Profile Reference',
    summary:
      'Four-phase activation methodology linking doctor consent, verified digital pledge capture, centralised media compilation, and public awareness events.',
    channels: [
      'Doctor Engagement',
      'Digital Pledge Capture',
      'On-Ground Activation',
      'Documentation',
    ],
    notes:
      'Presented as a campaign execution capability model. Completion figures and partner records are subject to verification and client permission.',
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: 'integrated-twelve-month-doctor-programme',
    title: 'Structured 12-Month Multi-Touch Doctor Engagement Programme',
    statusLabel: 'Candidate Case Study · Client & Metrics Pending Approval',
    overview:
      'An anonymised overview of FLC’s twelve-month integrated healthcare communication architecture outlined in the company profile—designed to sustain year-round doctor participation and patient awareness rather than one-off spikes.',
    objective:
      'Maintain continuous brand relevance and credible public health education by giving participating clinicians structured, compliant touchpoints across video, broadcast, audio, print, and community venues.',
    challenge:
      'Single-channel campaigns often lose momentum after launch, while busy clinicians require turnkey scripting, scheduling, and multi-format production that respects medical ethics and time constraints.',
    strategy:
      'Sequence twelve monthly engagement milestones so each clinical shoot or editorial session feeds multiple distribution channels—maximising value per doctor interaction while maintaining strict compliance.',
    execution:
      'Phase-by-phase coordination spanning clinician invitations, scripted interview capture, TV and local digital health bytes, QR-linked clinic posters, health-day radio capsules, social cutdowns, and community walkathons.',
    channels: [
      'Doctor Video Shoots',
      'Television & Expert Panels',
      'Local Digital Media',
      'Print & Clinic Posters (QR)',
      'Radio Voice Bytes',
      'Social Media Rollouts',
      'On-Ground Walkathons',
    ],
    resultsNote:
      'In accordance with FLC’s content governance standards, numerical participation counts, client identity, and verified campaign outcomes will be published only upon formal written client approval.',
    galleryImages: [
      {
        src: '/assets/aistudio/IMG-20250808-WA0005_-_Copy_8949359d.jpg',
        alt: 'FLC healthcare & clinician publishing artifact',
      },
      {
        src: '/assets/aistudio/IMG-20250808-WA0004_-_Copy_ab5127cd.jpg',
        alt: 'FLC doctor-focused publication example',
      },
    ],
  },
  {
    slug: 'multi-phase-public-health-pledge-campaign',
    title: 'Four-Phase Public Health Awareness & Pledge Activation Model',
    statusLabel: 'Candidate Case Study · Figures & Status Pending Verification',
    overview:
      'A campaign execution framework demonstrated in FLC’s company profile (referenced alongside the Defeat Hepatitis awareness initiative) combining clinician onboarding, structured digital pledge collection, and a culminating awareness event.',
    objective:
      'Unite healthcare practitioners and citizens around a shared preventive health commitment with verifiable documentation and high-visibility community participation.',
    challenge:
      'Multi-centre awareness drives require disciplined consent management, consistent media capture across distributed sites, and tamper-evident pledge aggregation without exposing personal participant data.',
    strategy:
      'Divide execution into four transparent stages: (1) clinician alignment and consent, (2) structured pledge capture with verification metadata, (3) centralised documentation review, and (4) flagship public awareness activation.',
    execution:
      'Coordinated onboarding materials, digital pledge capture workflows, multi-location media curation, and on-ground event logistics designed to sustain community participation.',
    channels: [
      'Clinician Onboarding',
      'Digital Pledge Capture',
      'On-Ground Events',
      'Media Documentation',
    ],
    resultsNote:
      'Campaign status, centre counts, pledge totals, and any associated record-book certifications are withheld from public claims until independently verified and cleared for publication.',
    galleryImages: [
      {
        src: '/assets/aistudio/IMG-20250808-WA0006_-_Copy_8a04a7b1.jpg',
        alt: 'FLC health anthology publishing sample',
      },
      {
        src: '/assets/aistudio/IMG-20250808-WA0003_-_Copy_a3a34de4.jpg',
        alt: 'FLC specialist editorial publishing sample',
      },
    ],
  },
];
