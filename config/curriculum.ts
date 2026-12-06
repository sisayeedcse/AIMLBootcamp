export interface SessionSegment {
  time: string;
  segment: string;
  content: string;
  isBreak?: boolean;
}

export interface CurriculumSession {
  number: string;
  tag: string;
  title: string;
  date: string;
  shortDate: string;
  time: string;
  summary: string;
  segments: SessionSegment[];
}

export const PHASE_1_CURRICULUM = {
  eyebrow: 'AI/ML Bootcamp 2026 · Online Phase 1 Curriculum',
  title: 'Phase 1: Foundations of Applied AI and Machine Learning',
  shortTitle: 'Phase 1: Foundations of Applied AI & ML',
  schedule: '3 sessions, 3 hours each (8:00 PM – 11:00 PM)',
  platform: 'Online (Google Colab / Kaggle)',
  dateRange: '11 – 18 December 2026',
  sessions: [
    {
      number: '01',
      tag: 'Session 01',
      title: 'Introduction to AI/ML and Python Fundamentals',
      date: 'Friday, 11 December 2026',
      shortDate: 'Fri, 11 Dec 2026',
      time: '8:00 PM – 11:00 PM',
      summary:
        'AI/ML landscape and careers, core concepts for running pretrained models, Python refresher, and a short mini-project.',
      segments: [
        {
          time: '8:00 – 8:40 PM',
          segment: 'AI/ML Landscape and Careers',
          content:
            'What AI/ML is, where the industry is heading, career paths, and what learners can do with the basics.',
        },
        {
          time: '8:40 – 9:30 PM',
          segment: 'Core Concepts for Running a Pretrained Model',
          content:
            'Basic concepts needed before running any model. Pointer to the math behind the field.',
        },
        {
          time: '9:30 – 9:45 PM',
          segment: 'Break',
          content: '—',
          isBreak: true,
        },
        {
          time: '9:45 – 10:30 PM',
          segment: 'Python Refresher',
          content:
            'Quick basics, with focus on understanding and verifying code.',
        },
        {
          time: '10:30 – 11:00 PM',
          segment: 'Mini-Project, Homework and Q&A',
          content: 'Short project, homework, open questions.',
        },
      ],
    },
    {
      number: '02',
      tag: 'Session 02',
      title: 'Thinking Like a Data Analyst',
      date: 'Monday, 14 December 2026',
      shortDate: 'Mon, 14 Dec 2026',
      time: '8:00 PM – 11:00 PM',
      summary:
        'Finding and evaluating Kaggle datasets, exploratory data analysis, cleaning messy data, and matching data to problem types.',
      segments: [
        {
          time: '8:00 – 8:20 PM',
          segment: 'Recap and Role of Data',
          content: 'Homework review, why data matters.',
        },
        {
          time: '8:20 – 8:55 PM',
          segment: 'Finding and Evaluating Datasets',
          content: 'Kaggle and other sources, how to judge a dataset.',
        },
        {
          time: '8:55 – 9:10 PM',
          segment: 'Break',
          content: '—',
          isBreak: true,
        },
        {
          time: '9:10 – 9:55 PM',
          segment: 'Exploratory Data Analysis',
          content: 'Libraries and thinking like a data analyst.',
        },
        {
          time: '9:55 – 10:45 PM',
          segment: 'Cleaning Messy Data',
          content: 'Tabular, text, image, and video if time allows.',
        },
        {
          time: '10:45 – 11:00 PM',
          segment: 'Matching Data to Problem Types',
          content: 'Problem types, short challenge, homework.',
        },
      ],
    },
    {
      number: '03',
      tag: 'Session 03',
      title: 'Training Your First AI Model',
      date: 'Friday, 18 December 2026',
      shortDate: 'Fri, 18 Dec 2026',
      time: '8:00 PM – 11:00 PM',
      summary:
        'Problem-to-approach framing, running pretrained models across text, image, audio & video, and live applied mini-projects.',
      segments: [
        {
          time: '8:00 – 8:20 PM',
          segment: 'From Problem Statement to Approach',
          content: 'How to think before coding. Industry versus research, briefly.',
        },
        {
          time: '8:20 – 9:05 PM',
          segment: 'Running Pretrained Models: Text',
          content: 'Running a model on text. Reading documentation.',
        },
        {
          time: '9:05 – 9:20 PM',
          segment: 'Break',
          content: '—',
          isBreak: true,
        },
        {
          time: '9:20 – 10:00 PM',
          segment: 'Running Pretrained Models: Image, Audio and Video',
          content: 'What each data type needs.',
        },
        {
          time: '10:00 – 10:45 PM',
          segment: 'Applied Mini-Projects with AI Assistance',
          content: 'One or two projects built live with AI help.',
        },
        {
          time: '10:45 – 11:00 PM',
          segment: 'Wrap-Up and Next Phase',
          content: 'Review, what comes in person, feedback.',
        },
      ],
    },
  ] as CurriculumSession[],
};

export const PHASE_2_CURRICULUM = {
  title: 'Phase 2: Practical',
  mode: 'In person',
  status: 'Curriculum coming soon',
  description:
    'Hands-on in-person sessions building directly on the foundations from Phase 1. The detailed Phase 2 curriculum and schedule are coming soon and will be announced to participants.',
};
