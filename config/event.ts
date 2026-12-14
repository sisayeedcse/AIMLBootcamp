export interface EventConfig {
  name: string;
  shortName: string;
  organizer: {
    name: string;
    chapter: string;
    university: string;
    location: string;
  };
  applyUrl: string;
  email: string;
  phone: string;
  address: string;
  dates: {
    start: string | null;
    end: string | null;
    display: string | null;
  } | null;
  fees: {
    ieeeMember: number | string | null;
    general: number | string | null;
  };
  seats: number | string | null;
  applicationDeadline: string | null;
  socials: {
    facebook: string;
    linkedin: string;
    youtube: string;
    instagram: string;
  };
  cohort2025: {
    participants: number;
    sessions: number;
    members: number;
  };
  knowledgePartner: {
    name: string;
    role: string;
    tagline: string;
    logoSrc: string;
    posterSrc: string;
  };
}

export const EVENT: EventConfig = {
  name: 'IEEE CS AI/ML Bootcamp 2026',
  shortName: 'Bootcamp 2026',
  organizer: {
    name: 'IEEE Computer Society Premier University Student Branch Chapter',
    chapter: 'IEEE CS PUSBC',
    university: 'Premier University',
    location: 'Chattogram, Bangladesh',
  },
  applyUrl: 'https://forms.gle/pKzK7a8EMf8Vpo2WA',
  email: 'ieeecspusbc@gmail.com',
  phone: '01644238788',
  address: 'Academic Building #4, Premier University, Chattogram',
  dates: {
    start: '11 December 2026',
    end: '18 December 2026',
    display: 'Phase 1: 11 – 18 December 2026',
  },
  fees: {
    ieeeMember: '350 BDT',
    general: '450 BDT',
  },
  seats: null,
  applicationDeadline: null,
  socials: {
    facebook: 'https://www.facebook.com/IEEECS.PUSBC/',
    linkedin: 'https://www.linkedin.com/company/ieee-cs-pusbc',
    youtube: 'https://www.youtube.com/@IEEECSPremierUniversitySBC',
    instagram: 'https://www.instagram.com/ieee_cs_premier_university/',
  },
  cohort2025: {
    participants: 65,
    sessions: 5,
    members: 40,
  },
  knowledgePartner: {
    name: "Scholar's Lab",
    role: 'Knowledge Partner',
    tagline:
      'Empowering future innovators — together, shaping the next generation of AI & ML pioneers.',
    logoSrc: '/partners/scholars-lab-logo.png',
    posterSrc: '/partners/scholars-lab-announcement.webp',
  },
};

export default EVENT;
