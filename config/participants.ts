export interface Participant {
  id: number;
  seat: string;
  name: string;
  posterId: string;
}

export interface AnnouncementPoster {
  id: string;
  src: string;
  title: string;
  rangeLabel: string;
  startSeat: number | null;
  endSeat: number | null;
  alt: string;
}

export const ANNOUNCEMENT_POSTERS: AnnouncementPoster[] = [
  {
    id: 'cover',
    src: '/participants/announcement-cover.webp',
    title: 'Official Cohort 2026 Announcement',
    rangeLabel: 'Cover',
    startSeat: null,
    endSeat: null,
    alt: 'Proudly Announcing IEEE CS AI/ML Bootcamp 2026 Our Participants — Aspiring Innovators, One Learning Journey',
  },
  {
    id: 'roster-01-08',
    src: '/participants/roster-01-08.webp',
    title: 'Participants 01 – 08',
    rangeLabel: '01 – 08',
    startSeat: 1,
    endSeat: 8,
    alt: 'IEEE CS AI/ML Bootcamp 2026 Official Participants List: Seats 01 to 08',
  },
  {
    id: 'roster-09-16',
    src: '/participants/roster-09-16.webp',
    title: 'Participants 09 – 16',
    rangeLabel: '09 – 16',
    startSeat: 9,
    endSeat: 16,
    alt: 'IEEE CS AI/ML Bootcamp 2026 Official Participants List: Seats 09 to 16',
  },
  {
    id: 'roster-17-24',
    src: '/participants/roster-17-24.webp',
    title: 'Participants 17 – 24',
    rangeLabel: '17 – 24',
    startSeat: 17,
    endSeat: 24,
    alt: 'IEEE CS AI/ML Bootcamp 2026 Official Participants List: Seats 17 to 24',
  },
  {
    id: 'roster-25-32',
    src: '/participants/roster-25-32.webp',
    title: 'Participants 25 – 32',
    rangeLabel: '25 – 32',
    startSeat: 25,
    endSeat: 32,
    alt: 'IEEE CS AI/ML Bootcamp 2026 Official Participants List: Seats 25 to 32',
  },
  {
    id: 'roster-33-40',
    src: '/participants/roster-33-40.webp',
    title: 'Participants 33 – 40',
    rangeLabel: '33 – 40',
    startSeat: 33,
    endSeat: 40,
    alt: 'IEEE CS AI/ML Bootcamp 2026 Official Participants List: Seats 33 to 40',
  },
  {
    id: 'roster-41-48',
    src: '/participants/roster-41-48.webp',
    title: 'Participants 41 – 48',
    rangeLabel: '41 – 48',
    startSeat: 41,
    endSeat: 48,
    alt: 'IEEE CS AI/ML Bootcamp 2026 Official Participants List: Seats 41 to 48',
  },
];

export const PARTICIPANTS_2026: Participant[] = [
  // 01 – 08
  { id: 1, seat: '01', name: 'Tahseen Irfan', posterId: 'roster-01-08' },
  { id: 2, seat: '02', name: 'Thanjilur Rahman Sayeed', posterId: 'roster-01-08' },
  { id: 3, seat: '03', name: 'Muhammad Shahadat Hosain', posterId: 'roster-01-08' },
  { id: 4, seat: '04', name: 'Salman Jahangir Jubayeed', posterId: 'roster-01-08' },
  { id: 5, seat: '05', name: 'Punom Chakraborty', posterId: 'roster-01-08' },
  { id: 6, seat: '06', name: 'Purna Chakraborty', posterId: 'roster-01-08' },
  { id: 7, seat: '07', name: 'Prerana Nandi', posterId: 'roster-01-08' },
  { id: 8, seat: '08', name: 'Swachha Das', posterId: 'roster-01-08' },

  // 09 – 16
  { id: 9, seat: '09', name: 'Miftahul Jannat', posterId: 'roster-09-16' },
  { id: 10, seat: '10', name: 'Mohammad Abid Alamgir', posterId: 'roster-09-16' },
  { id: 11, seat: '11', name: 'Sudeepto Chakraborty', posterId: 'roster-09-16' },
  { id: 12, seat: '12', name: 'Md Shazzatul Fahim Chowdhury', posterId: 'roster-09-16' },
  { id: 13, seat: '13', name: 'Sathirta Biswas', posterId: 'roster-09-16' },
  { id: 14, seat: '14', name: 'Saikat Das', posterId: 'roster-09-16' },
  { id: 15, seat: '15', name: 'Sanjana Tabassum', posterId: 'roster-09-16' },
  { id: 16, seat: '16', name: 'Jobayed Uddin', posterId: 'roster-09-16' },

  // 17 – 24
  { id: 17, seat: '17', name: 'Humira Afrin Mim', posterId: 'roster-17-24' },
  { id: 18, seat: '18', name: 'Safa Al Marowa', posterId: 'roster-17-24' },
  { id: 19, seat: '19', name: 'Jesmin Akter', posterId: 'roster-17-24' },
  { id: 20, seat: '20', name: 'Puspita Das', posterId: 'roster-17-24' },
  { id: 21, seat: '21', name: 'Avishek Paul', posterId: 'roster-17-24' },
  { id: 22, seat: '22', name: 'Chaity Deb Diba', posterId: 'roster-17-24' },
  { id: 23, seat: '23', name: 'Chayanika Nath Nomy', posterId: 'roster-17-24' },
  { id: 24, seat: '24', name: 'Swapnil Chowdhury', posterId: 'roster-17-24' },

  // 25 – 32
  { id: 25, seat: '25', name: 'Tuli Dhar', posterId: 'roster-25-32' },
  { id: 26, seat: '26', name: 'Ragib Nur Nihal', posterId: 'roster-25-32' },
  { id: 27, seat: '27', name: 'Puspita Devi', posterId: 'roster-25-32' },
  { id: 28, seat: '28', name: 'Afra Anan', posterId: 'roster-25-32' },
  { id: 29, seat: '29', name: 'Shawrina Alam', posterId: 'roster-25-32' },
  { id: 30, seat: '30', name: 'Aditya Babu Tanmay', posterId: 'roster-25-32' },
  { id: 31, seat: '31', name: 'Mohammed Muntasir Bari Chowdhury', posterId: 'roster-25-32' },
  { id: 32, seat: '32', name: 'Ashraf Khan Shihab', posterId: 'roster-25-32' },

  // 33 – 40
  { id: 33, seat: '33', name: 'Md Arafat Hossain', posterId: 'roster-33-40' },
  { id: 34, seat: '34', name: 'Aditya Das', posterId: 'roster-33-40' },
  { id: 35, seat: '35', name: 'Ali Ahad', posterId: 'roster-33-40' },
  { id: 36, seat: '36', name: 'Rahul Singha', posterId: 'roster-33-40' },
  { id: 37, seat: '37', name: 'Anjuman Jahan Anisa', posterId: 'roster-33-40' },
  { id: 38, seat: '38', name: 'Rubayat Ferdous Chy Subah', posterId: 'roster-33-40' },
  { id: 39, seat: '39', name: 'Mathing Pru Marma', posterId: 'roster-33-40' },
  { id: 40, seat: '40', name: 'Md. Jahidul Islam Chowdhury', posterId: 'roster-33-40' },

  // 41 – 48
  { id: 41, seat: '41', name: 'Biplob Barua', posterId: 'roster-41-48' },
  { id: 42, seat: '42', name: 'Tayasuk Imam', posterId: 'roster-41-48' },
  { id: 43, seat: '43', name: 'Samia Chowdhury', posterId: 'roster-41-48' },
  { id: 44, seat: '44', name: 'Sumaiya Chowdhury Shemu', posterId: 'roster-41-48' },
  { id: 45, seat: '45', name: 'Rabia Bashri', posterId: 'roster-41-48' },
  { id: 46, seat: '46', name: 'Abidur Rahaman', posterId: 'roster-41-48' },
  { id: 47, seat: '47', name: 'Priyota Joyonti', posterId: 'roster-41-48' },
  { id: 48, seat: '48', name: 'Bhadhan Barua', posterId: 'roster-41-48' },
];
