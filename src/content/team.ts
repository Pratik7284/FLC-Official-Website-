export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  image: string;
  alt: string;
}

export interface TeamTestimonialConfig {
  quote: string;
  authorName: string;
  authorRole: string;
  organization: string;
  avatarSrc?: string;
  avatarAlt: string;
  isPlaceholder?: boolean;
}

/**
 * Verified FLC team portrait assets.
 * Names and official designations remain configurable pending client confirmation —
 * update each member's `name` and `designation` once verified.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'member-01',
    name: 'Team Member 01',
    designation: 'Name & designation pending confirmation',
    image: '/assets/aistudio/Anusha_Ramani_4f6fa82b.png',
    alt: 'Four Leaf Clover Media Solutions LLP team portrait 01',
  },
  {
    id: 'member-02',
    name: 'Team Member 02',
    designation: 'Name & designation pending confirmation',
    image: '/assets/aistudio/Pratik-Tiwari_70ef25eb.png',
    alt: 'Four Leaf Clover Media Solutions LLP team portrait 02',
  },
  {
    id: 'member-03',
    name: 'Team Member 03',
    designation: 'Name & designation pending confirmation',
    image: '/assets/aistudio/WhatsApp_Image_2025-09-22_at_10.32.25_0bc6801c_adc2eac5.jpg',
    alt: 'Four Leaf Clover Media Solutions LLP team portrait 03',
  },
  {
    id: 'member-04',
    name: 'Team Member 04',
    designation: 'Name & designation pending confirmation',
    image: '/assets/aistudio/WhatsApp_Image_2025-09-22_at_15.12.40_5eda09c8_897e0ba4.jpg',
    alt: 'Four Leaf Clover Media Solutions LLP team portrait 04',
  },
];

/**
 * Configurable testimonial slot displayed beneath the Team Marquee.
 * No third-party endorsement is published here until explicitly approved by FLC.
 */
export const TEAM_TESTIMONIAL: TeamTestimonialConfig = {
  quote:
    'Approved client or partner endorsement pending confirmation — this configurable quote slot is reserved for verified feedback on Four Leaf Clover Media Solutions LLP.',
  authorName: 'Partner Name Pending Confirmation',
  authorRole: 'Designation Pending Confirmation',
  organization: 'Organisation Name Pending Confirmation',
  avatarAlt: 'Four Leaf Clover Media Solutions LLP partner portrait placeholder',
  isPlaceholder: true,
};

export type TeamPortraitSlot = TeamMember;
export const TEAM_PORTRAITS = TEAM_MEMBERS;
