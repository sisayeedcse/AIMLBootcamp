export interface Instructor {
  id: string;
  name: string;
  phaseCode: 'Phase 01' | 'Phase 02';
  phaseLabel: string;
  mode: 'Online Session' | 'Offline Session';
  primaryRole: string;
  secondaryRole: string;
  posterSrc: string;
  alt: string;
}

export const INSTRUCTORS_2026: Instructor[] = [
  {
    id: 'mohammad-mohiuddin',
    name: 'Mohammad Mohiuddin',
    phaseCode: 'Phase 01',
    phaseLabel: 'Phase 01: Online Session',
    mode: 'Online Session',
    primaryRole: 'Associate, Delivery & Governance',
    secondaryRole: 'BRAC IT Services Limited',
    posterSrc: '/instructors/mohammad-mohiuddin.webp',
    alt: 'Mohammad Mohiuddin — Phase 01 Online Session Instructor, Associate, Delivery & Governance at BRAC IT Services Limited',
  },
  {
    id: 'chowdhury-mohammad-mehedi',
    name: 'Chowdhury Mohammad Mehedi',
    phaseCode: 'Phase 02',
    phaseLabel: 'Phase 02: Offline Session',
    mode: 'Offline Session',
    primaryRole: "Co-Founder, Scholar's Lab",
    secondaryRole: 'Lead Instructor, Skill Zone',
    posterSrc: '/instructors/chowdhury-mohammad-mehedi.webp',
    alt: "Chowdhury Mohammad Mehedi — Phase 02 Offline Session Instructor, Co-Founder at Scholar's Lab and Lead Instructor at Skill Zone",
  },
  {
    id: 'mohammed-borhan-uddin',
    name: 'Mohammed Borhan Uddin',
    phaseCode: 'Phase 02',
    phaseLabel: 'Phase 02: Offline Session',
    mode: 'Offline Session',
    primaryRole: "Co-Founder, Scholar's Lab",
    secondaryRole: 'Research Assistant, CUET',
    posterSrc: '/instructors/mohammed-borhan-uddin.webp',
    alt: "Mohammed Borhan Uddin — Phase 02 Offline Session Instructor, Co-Founder at Scholar's Lab and Research Assistant at CUET",
  },
];
