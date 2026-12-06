/**
 * Outbound destinations for every call to action on the site.
 *
 * All buttons and forms are already designed and wired; they simply point here.
 * Replace the placeholders below with the real URLs as they become available —
 * nothing else needs to change.
 *
 * A value of `null` renders the control in a visibly disabled "coming soon"
 * state rather than shipping a dead link.
 */

export const links = {
  /** Stripe Payment Link for standard membership. Paste the buy.stripe.com URL here. */
  joinStandard: 'https://buy.stripe.com/9B63cxfjE0PR1vzfA2a3u00' as string | null,

  /** Stripe Payment Link for the student concession. Paste the buy.stripe.com URL here. */
  joinConcession: 'https://buy.stripe.com/dRm28t1sOeGH8Y10F8a3u01' as string | null,

  /** Stripe Payment Links for the reduced fees by World Bank income category
   *  (committee decision of 16 November 2026). `null` shows the button as "Soon".
   *  Students in low-income economies use the low-income link. */
  joinReduced: {
    upperMiddle: 'https://buy.stripe.com/14A7sN1sOdCDcad9bEa3u02' as string | null,
    upperMiddleStudent: 'https://buy.stripe.com/00w28tefA423b69cnQa3u03' as string | null,
    lowerMiddle: 'https://buy.stripe.com/4gMaEZ7Rc8ijb694Voa3u04' as string | null,
    lowerMiddleStudent: 'https://buy.stripe.com/00wdRb3AWdCDfmp9bEa3u05' as string | null,
    low: 'https://buy.stripe.com/6oUaEZ4F0fKL1vz4Voa3u06' as string | null,
  },

  /** Every "Become a member" button. Goes to the payment options on the membership
   *  page once both Stripe links above are filled in; until then shows "Soon". */
  get join(): string | null {
    return this.joinStandard && this.joinConcession ? '/membership/#join' : null;
  },

  /** Launch seminar registration form. The launch was held on 18 August 2026;
   *  kept for the record, no longer used by any call to action. */
  registerLaunch: 'https://events.humanitix.com/sonca',

  /** Recording of the launch seminar, 18 August 2026. */
  launchRecording: 'https://youtu.be/CbehJIHV0Dk',

  /** Slides from the launch seminar, 18 August 2026. */
  launchSlides: '/downloads/SoNCA-launch-slides-18-August-2026.pdf',

  /** Registration for the first seminar, Comparing natural capital accounting
   *  frameworks, 8 am AEDT Wednesday 21 October 2026. Held; kept for the record,
   *  no longer used by any call to action. */
  registerSeminar1: 'https://events.humanitix.com/sonca-comparing-nca-frameworks',

  /** Recording of the first seminar, 21 October 2026 (unlisted on YouTube). */
  seminar1Recording: 'https://youtu.be/8DXpjk9p1qk',

  /** Slides from the first seminar, 21 October 2026. */
  seminar1Slides: '/downloads/SoNCA-seminar-slides-Comparing-NCA-frameworks-21-October-2026.pdf',

  /** Registration for the second seminar, Valuing water in natural capital accounting,
   *  7 am AEDT Thursday 3 December 2026 (10 am HST Wednesday 2 December).
   *  Paste the Humanitix event URL here; `null` shows the button as "Soon". */
  registerSeminar2: 'https://events.humanitix.com/sonca-valuing-water' as string | null,

  /** Recording of the second seminar, Valuing water in natural capital accounting,
   *  3 December 2026 AEDT (unlisted on YouTube). Paste the youtu.be URL here;
   *  `null` shows the button as "Recording soon". */
  seminar2Recording: 'https://youtu.be/xGg9mr9KatI' as string | null,

  /** Slides from the second seminar, 3 December 2026. Set to
   *  '/downloads/SoNCA-seminar-slides-Valuing-water-3-December-2026.pdf' once the corrected PDF is in public/downloads. */
  seminar2Slides: '/downloads/SoNCA-seminar-slides-Valuing-water-3-December-2026.pdf' as string | null,

  /** SEEA consultation page for guidance note D7, valuation of water (closes 14 December 2026). */
  d7Consultation: 'https://seea.un.org/en/consultation-guidance-note-issue-d7',

  /** Proposing a seminar or working group: the forms section of the events page. */
  offerSession: '/events/#propose',

  /** Proposal forms and the guide (first version, 20 October 2026). */
  formSeminar: '/downloads/SoNCA-Form-SEM-1-seminar-proposal.docx',
  formWorkingGroup: '/downloads/SoNCA-Form-WG-1-working-group-proposal.docx',
  formSpeaker: '/downloads/SoNCA-Form-SPK-1-speaker-declaration.docx',
  guideProposing: '/downloads/SoNCA-guide-to-proposing-a-seminar-or-working-group.pdf',
  
  /** Single expression-of-interest form (sessions, conference, working group, mailing list). */
  expressInterest: null as string | null,

  /** Newsletter subscription. */
  newsletter: null as string | null,

  /** Partnership and sponsorship enquiries. */
  partnership: `mailto:inquiries@naturalcapitalaccounting.org?subject=Partnership%20enquiry`,

  /** General contact. */
  contact: `mailto:inquiries@naturalcapitalaccounting.org`,

  /** Complaints and concerns under the member participation code. */
  complaints: `mailto:inquiries@naturalcapitalaccounting.org?subject=Concern%20under%20the%20member%20participation%20code`,

  /** ACT model rules on the ACT Legislation Register (authorised version). */
  modelRules: 'https://www.legislation.act.gov.au/di/2016-220/',

  /** UN System of Environmental-Economic Accounting. */
  seea: 'https://seea.un.org/',
  seeaCentralFramework: 'https://seea.un.org/content/seea-central-framework',
  seeaEcosystemAccounting: 'https://seea.un.org/ecosystem-accounting',
  seeaUpdate: 'https://seea.un.org/homepage/seea-central-framework-update',
} as const;

export type LinkKey = keyof typeof links;

/** True when a call to action has a real destination. */
export function isLive(href: string | null | undefined): href is string {
  return typeof href === 'string' && href.length > 0;
}
