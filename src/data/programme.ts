export interface ProgrammeItem {
  when: string;
  title: string;
  detail: string;
  href?: string;
  status?: 'next' | 'planned';
}

/** The foundation-year programme, 2026–27. */
export const programme: ProgrammeItem[] = [
  {
    when: '18 August 2026',
    title: 'Public launch seminar — held',
    detail:
      'The Society was launched online, with 124 people registered. The recording and the slides are on the events page.',
    href: '/events/',
  },
  {
    when: '1 October 2026',
    title: 'Membership opens',
    detail:
      'Foundation membership is open, paid online by card. Join by 30 November 2026 for the 10 per cent launch discount: A$162, or A$81 for students.',
    href: '/membership/#join',
  },
  {
    when: 'August – December 2026',
    title: 'Online professional programme',
    detail:
      'A regular series of presentations and workshops, including technical sessions tracking the SEEA update. The first seminar, Comparing natural capital accounting frameworks, was held on 21 October 2026; the recording and slides are on the events page. The second, Valuing water in natural capital accounting, was held on 3 December 2026 (Australian time). Seminars on ecosystem condition follow in 2027. Seminars are free and open to everyone.',
    href: '/events/',
    status: 'next',
  },
  {
    when: 'Late 2026',
    title: 'Member consultation',
    detail:
      'Members are consulted on the draft competency framework and on the Society’s professional priorities.',
    href: '/priorities/',
  },
  {
    when: 'June 2027 or later',
    title: 'Inaugural conference',
    detail:
      'One to two days of presentations and papers, with a reduced registration rate for members. The date will be confirmed in December 2026.',
    href: '/events/',
  },
  {
    when: '2027',
    title: 'First annual general meeting',
    detail:
      'Election of the committee in accordance with the rules, and publication of the foundation-year report.',
    href: '/leadership/',
  },
];

export interface Stream {
  name: string;
  summary: string;
  detail: string;
}

/** The four streams of the Society's work. */
export const streams: Stream[] = [
  {
    name: 'Connect',
    summary: 'Events, networks and peer exchange.',
    detail:
      'A regular programme of online seminars and workshops, an annual conference, and the everyday connections between practitioners that a scattered field has never had.',
  },
  {
    name: 'Develop',
    summary: 'Skills, competencies and professional pathways.',
    detail:
      'A competency framework, recognition of continuing professional development, and — in consultation with members and employers — an examination of the case for accreditation or certification.',
  },
  {
    name: 'Advance',
    summary: 'Methods, standards and research.',
    detail:
      'Working groups, formed by members around the harder measurement and implementation questions, anchored in the SEEA while engaging with related public, corporate and community frameworks.',
  },
  {
    name: 'Represent',
    summary: 'Coordinated practitioner contributions.',
    detail:
      'Considered practitioner input to consultations and public discussion — including the SEEA update — in a way that scattered individuals cannot achieve alone.',
  },
];

/** Foundation-year membership benefits. */
export const benefits: string[] = [
  'A programme of online seminars and workshops, at least six per year',
  'Quarterly member newsletters',
  'Voting rights and participation in the first annual general meeting',
  'Eligibility to lead and join working groups',
  'Consultation on the competency framework and professional priorities',
  'Reduced registration for the inaugural conference',
  'An optional profile in the member directory',
];

/** Foundation-year priorities, against which the Society will report. */
export const priorities: { title: string; detail: string }[] = [
  {
    title: 'Establish a regular professional programme',
    detail:
      'A dependable rhythm of online seminars and workshops — at least six in the foundation year — that members can plan around.',
  },
  {
    title: 'Contribute practitioner perspectives to the SEEA update',
    detail:
      'Organised, evidence-based input to the global consultations running through 2026 on the update to the SEEA Central Framework.',
  },
  {
    title: 'Develop a draft competency framework',
    detail:
      'A first description of what practitioners in this field need to know and be able to do, developed in consultation with members and employers.',
  },
  {
    title: 'Hold the inaugural conference',
    detail:
      'A first gathering of the profession, in June 2027 or later, with presentation materials and selected papers published afterwards.',
  },
  {
    title: 'Establish sustainable governance and member services',
    detail:
      'Working governance, transparent policies, and member services that can be sustained beyond the establishment period.',
  },
];
