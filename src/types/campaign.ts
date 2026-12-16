export type LanguageCode = 'en' | 'ml';

export type ProjectCategory =
  | 'Education and Knowledge'
  | 'Healthcare and Wellness'
  | 'Humanitarian Services'
  | 'Environmental Sustainability'
  | 'Youth Empowerment'
  | 'Cultural Heritage'
  | 'Community Development'
  | 'Spiritual and Intellectual Development'
  | 'Anniversary Conference';

export type ProgrammeStatus = 'Completed' | 'Ongoing' | 'Upcoming';

export interface CampaignProject {
  id: string;
  code: string;
  name: string;
  nameMl?: string;
  category: ProjectCategory;
  shortTagline: string;
  description: string;
  objectives: string[];
  dateRange: string;
  startDate: string; // YYYY-MM-DD
  endDate: string;   // YYYY-MM-DD
  venue: string;
  registrationOpen: boolean;
  seatsTotal: number;
  visualType: 'campus-full' | 'campus-mosque' | 'campus-academic' | 'editorial-plate';
  accentColor: string;
  isDemo: boolean;
}

export interface ScheduleProgramme {
  id: string;
  dayNumber: number; // 1..30
  weekNumber: number; // 1..5
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
  title: string;
  category: ProjectCategory;
  venue: string;
  description: string;
  registrationOpen: boolean;
  projectId: string;
  featured?: boolean;
  isDemo: boolean;
}

export interface RegistrationRecord {
  referenceNumber: string;
  fullName: string;
  mobileNumber: string;
  email: string;
  district: string;
  institution: string;
  programmeId: string;
  programmeTitle: string;
  participants: number;
  additionalInfo: string;
  consentAccepted: boolean;
  createdAt: string;
  storageMode: 'local-demo';
}

export interface LiveAnnouncement {
  id: string;
  title: string;
  summary: string;
  category: 'Notice' | 'Programme Update' | 'Milestone' | 'Reminder';
  programmeStatus: ProgrammeStatus;
  timestamp: string;
  featured?: boolean;
  venue?: string;
  hasPhoto?: boolean;
  photoSrc?: string;
  photoCaption?: string;
  isDemo: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: 'Campus Architecture' | 'Academic & Knowledge' | 'Community & Service' | 'Anniversary Concepts';
  programmeTag: string;
  imageType: 'photo' | 'art-plate';
  src?: string;
  objectPosition?: string;
  plateVariant?: 'beacon' | 'heritage' | 'humanitarian' | 'ecology' | 'youth' | 'conference';
  featured?: boolean;
  isRealCampusPhoto: boolean;
}

export interface CampaignSettings {
  parentBrand: string;
  anniversaryLabel: string;
  anniversaryYears: string;
  campaignName: string;
  campaignSubtitle: string;
  tagline: string;
  campaignStartDate: string; // YYYY-MM-DD
  campaignEndDate: string;   // YYYY-MM-DD
  conferenceDateISO: string; // ISO datetime for countdown
  organizationName: string;
  campusLocationLabel: string;
  officialWebsiteUrl: string;
  demoNoticeText: string;
}
