/**
 * "Feature of the week" — a changing spotlight shown in the FeatureBox on the
 * home page and, in full, on the Features page (/features/).
 *
 * HOW IT WORKS
 *   The entry with the most recent `date` is the CURRENT feature: it appears in
 *   the home-page FeatureBox and at the top of the Features page. Every older
 *   entry drops into the "Past features" archive on the Features page.
 *
 *   To publish a new weekly feature, add an entry with a newer `date`.
 *
 * FIELDS
 *   slug, title, author, image, imageAlt, blurb, date are required.
 *   slug        PERMANENT web address of the feature: /features/<slug>/. Lower case,
 *               words joined by hyphens. Never change it once published, because
 *               posts on LinkedIn and elsewhere link to it. (Editing the title is fine.)
 *   blurb       ~50 words, PLAIN TEXT — shown in the box and archive cards.
 *               (No links: the whole box is itself a link.)
 *   body        optional; a string OR an array of paragraphs. May contain inline
 *               HTML links — rendered on the Features page only.
 *   imageCredit optional; shown under the image on the Features page. May contain
 *               a link. Required for CC BY / CC BY-SA images.
 *   link        optional "read more" destination.
 *   linkLabel   optional label for that link; defaults to "Read more".
 */

export interface Feature {
  slug: string;
  title: string;
  author: string;
  image: string;
  imageAlt: string;
  blurb: string;
  date: string;
  body?: string | string[];
  imageCredit?: string;
  link?: string;
  linkLabel?: string;
}

/** Permanent address of a feature page. */
export const featureUrl = (f: Pick<Feature, 'slug'>) => `/features/${f.slug}/`;

/** Features, newest first. */
export const sortedFeatures = (): Feature[] =>
  [...features].sort((a, b) => +new Date(b.date) - +new Date(a.date));

export const features: Feature[] = [
  {
    slug: 'our-first-six-months',
    title: 'Our first six months: a reflection from the President',
    author: 'Michael Vardon, President, Society of Natural Capital Accounting',
    image: '/features/one-profession-many-frameworks-2026.jpg',
    imageAlt: 'The natural capital accounting landscape: national statistics, standards for organisations, organisation and site accounts, disclosure, tools and research networks, all built on a shared foundation of stocks and flows and the SEEA',
    blurb:
      'As the year closes, Michael Vardon looks back on the Society’s first six months: what it takes to run a new society, members from well beyond the founders’ networks, the ideas they brought, the question of one profession or two, and AI. With a timeline and a Christmas message.',
    date: '2026-12-22',
    body: [
      `The Society was incorporated on 10 August 2026, but the work to set it up began much earlier, in discussions among people who are now mostly on the committee. As the year closes, this is a good moment to look back on our first months and what we have learnt. I’ll write about where we go next in the first issue of the members’ quarterly magazine, out on 19 January.`,
      `Lesson one was a practical one for me. Running a society alongside a day job takes organisation: keeping track of members, payments, proposals, minutes and deadlines. This is not a complaint. It is a thank you to the committee and others who did a lot of quiet work to get us going.`,
      `Lesson two was a pleasant surprise. People joined from many fields and countries, and many came from well outside the founding committee’s networks. We now have over 40 members. Most joined around seminars, and the Society is being discussed in the private sector as well as in government and universities.`,
      `Lesson three was that members also brought ideas we hadn't planned for. John Finisdore gave <a href="/events/">our first seminar</a> after the open invitation at <a href="/features/society-launches-what-you-asked-for/">our launch</a>, and we had no process for it, so we worked it out as we went. John was very patient with us, and we are grateful to him for this. Other members proposed seminars on marine condition accounting and on geospatial data in Africa. The Latin America and Caribbean community of practice suggested a joint seminar in Spanish, which raised questions about whether the Society works only in English and how regional chapters might operate. We were also asked about partnerships. Each request revealed a gap, so we built the rules as they came in: <a href="/events/#propose">a proposal form</a>, disclaimers, a seminar template, and the start of a partnership policy.`,
      `Members’ questions also shaped the programme. Requests for a seminar on valuation led to Kirsten Oleson’s <a href="/events/">seminar on valuing water</a> in December. Our planned seminars on ecosystem condition had to move to 2027.`,
      `The biggest question was about the scope of the Society. Is natural capital accounting one profession or two, with a public-sector branch and a private-sector branch? The committee’s view is that it is one profession working in different settings, and that people in different settings have far more in common than they might think. That view underpins our <a href="/features/one-profession-many-frameworks/">landscape diagram</a>, first shown at the first seminar, on which members can place themselves, and the competency outline, which is still in progress. Nobody can know everything, but everyone needs a shared core, such as the accounting structures, before they specialise.`,
      `One more thing stands out from this year: AI. Much of my own work this year has been on data centres, the water and energy they use, and where the costs and benefits of AI show up. The water and power are used in one place, while the gains appear somewhere else, and often in no account at all. Setting up the Society gave me a small, worked example of the benefits. The administration behind incorporation, membership, seminars, minutes, website and the newsletter was a lot to do alongside a day job, and AI tools helped enormously. A person checks everything before it goes out.`,
      `It also meant the Society needed a position on AI. In October the committee added a clause to our <a href="/participation-code/">member participation code</a>: contributors take responsibility for everything they contribute, however it was produced; check AI-assisted material, including references; and say when AI has been used. Our <a href="/privacy/">privacy policy</a> sets out how the Society uses AI itself. How the Society and the profession deal with AI, from accounting for the water and energy used by data centres to the use of machine learning in compiling accounts, is one of the questions we will need to take up in 2027.`,
      `<h3>The first six months at a glance</h3>`,
      `<ul><li>9 July: founders’ meeting <a href="/rules/">adopts the rules</a></li><li>10 August: Society incorporated</li><li>18 August: <a href="https://youtu.be/CbehJIHV0Dk" target="_blank" rel="noopener">launch</a></li><li>3 September: proposal forms and the one-profession view taken to the committee</li><li>October: <a href="/membership/">membership opens</a>; first seminar, <a href="/events/">comparing natural capital accounting frameworks</a> (21 October)</li><li>10 November: <a href="/newsletter/2026-11/">first newsletter</a></li><li>16 November: <a href="/features/reduced-fees-low-middle-income-countries/">reduced fees for low and middle income countries</a></li><li>3 December: <a href="/events/">second seminar, valuing water</a></li><li>9 December: committee sets the first annual conference for late June 2027 and the members’ magazine from 19 January</li></ul>`,
      `<h3>A Christmas message</h3>`,
      `Thank you to everyone who joined, presented, wrote for us, came to a seminar or sent an idea this year. A society is only as good as its members, and you have given us a very good start.`,
      `To those who celebrate Christmas, a merry Christmas, and to everyone, a safe and restful break and a happy new year.`,
      `One decision from our December committee meeting deserves a mention here. The Society will hold its first annual conference over two days in Canberra in late June 2027, with our first annual general meeting. Dates and registration will follow in the new year, and I hope to see many of you there.`,
      `We’ll be back on 5 January with the next newsletter, and on 19 January with the first members’ magazine. If you would like to write for the magazine, <a href="/events/#propose">propose a seminar</a> or help organise the conference in June, email <a href="mailto:inquiries@naturalcapitalaccounting.org">inquiries@naturalcapitalaccounting.org</a>.`,
      `Michael Vardon<br>President`,
    ],
  },
  {
    slug: 'what-is-the-water-in-an-aquifer-worth',
    title: 'What is the water in an aquifer worth?',
    author: 'Kirsten L. L. Oleson, University of Hawaiʻi at Mānoa',
    image: '/features/valuing-water-aquifer-2026.jpg',
    imageAlt: 'A water drop with layered bands of green and orange, representing water held in an aquifer',
    blurb:
      'Most national balance sheets show no value for the water. Kirsten Oleson describes what ten authors in six time zones learnt writing Guidance Note D7 for the SEEA Central Framework update, what it proposes, and why your comments are needed by 14 December.',
    date: '2026-11-24',
    link: 'https://events.humanitix.com/sonca-valuing-water',
    linkLabel: 'Register for the seminar',
    body: [
      `<em>What ten authors, six time zones and the SEEA Central Framework update taught me about valuing water</em>`,
      `Most countries’ national balance sheets carry no value for the water in their rivers, lakes and aquifers. That zero reflects the method, not the water. The <a href="https://seea.un.org/" target="_blank" rel="noopener">System of Environmental-Economic Accounting</a> (SEEA) Central Framework looks for water’s value in the accounts of water utilities, whose tariffs are mostly set to recover the cost of treatment and pipes. Little is left over for the water itself, so a basin where farmers fight over every well can show up as worthless. Guidance Note D7, written for the SEEA Central Framework update, proposes a way out. It is open for global consultation until 14 December, and we would like your comments.`,
      `<h3>Ten contributors, six time zones</h3>`,
      `D7 was written by ten people in Honolulu, New Haven, Norwich, London, Siena, Canberra, Melbourne and Colorado. No meeting time suits all of them. This led to some difficult meeting times for everyone, including 4 am for Canberra and 1 am in Hawaiʻi. I made tea.`,
      `The drafts moved around the clock too. A comment left in Norwich in the evening was answered in Canberra over breakfast and argued with in Honolulu by lunch. The fourth draft alone reached version 4.97. The draft that went to consultation, version 6.5, took another 23 rounds of revision. The note now out for comment is about half the length of our longest draft, and every cut was argued over.`,
      `<h3>Where we disagreed</h3>`,
      `We disagreed in writing, at length, and usefully. A single round of review once produced 88 comments from one co-author and 46 from another.`,
      `Depletion produced the longest exchange. Our draft rule charges depletion whenever abstraction exceeds recharge in a year. Two co-authors objected from opposite directions. One argued that an annual difference says nothing about sustainable yield. The other argued that it ignores what a cubic metre pumped today costs the future: water left in the aquifer keeps the water table higher, keeps pumping cheaper, and stays available for later use. The rule survives as our proposed default, but neither objection went away, so the consultation draft sets out three options and asks you to choose (Question 7).`,
      `Institutions and scope took longest to settle, and both questions reopened on a minibus in Guatemala City during the London Group meeting in September. Rob Smith asked Carl Obst whether the balance sheet should record only the small amount governments collect for water rights, since that is what current institutions deliver. Their email exchange ran for two weeks and wandered into household wells, pulp mills and whether the Strait of Hormuz belongs on a balance sheet. Hydropower and canals went out, in, out again, and in early November came in by default. Question 2 asks whether any use should come out.`,
      `<h3>What the note proposes</h3>`,
      `Valuation runs in three steps. Look for a traded price for the water or a transferable right to it. Failing that, estimate the rent that accrues from water in the industry that uses it, the farm or the hydropower plant, and test that the residual belongs to water and not to land, labour or equipment. Then capitalise that rent into a stock value.`,
      `The account records exchange values: the rent attributable to water inside the SNA production boundary at prevailing prices. Consumer surplus, non-use values and ecosystem services stay out, and SEEA Ecosystem Accounting covers those. Within that boundary the note keeps apart four numbers that are easy to blur: a traded price for water or a water right, the rent per cubic metre pumped, the asset price for one more cubic metre left in the ground, and the asset value. A tariff prices treatment and delivery, so it is reported as context and never used as a price for the water. In our worked aquifer example, the asset price is 30 cents a cubic metre against a rent of 40 cents, and the familiar shortcut of dividing this year’s rent by a discount rate doubles the asset value.`,
      `How water value is recorded on the balance sheet is based on two rules related to ownership and institutions. First, what the legal owner collects is not the full value of the water. A user, such as a farmer who pays a nominal fee, captures rent, and the 2025 SNA splits the asset value between owner and user in proportion to the rent each receives. Second, water is valued under the institutions that actually govern its access and allocation. Values under other arrangements, such as efficient allocation or a market that does not exist, are reported beside the account, outside it. A low number may say more about a country’s water institutions than about how scarce its water is.`,
      `<h3>What we need from you</h3>`,
      `The consultation asks nine short questions, most of them Yes, No or Not sure. We want to know what you would change and whether your office could compile it, and we want any studies we missed that estimate asset values or in-situ prices for water.`,
      `Comments close on 14 December 2026: <a href="https://seea.un.org/en/consultation-guidance-note-issue-d7" target="_blank" rel="noopener">https://seea.un.org/en/consultation-guidance-note-issue-d7</a>`,
      `On 2 December I will present the note at the <a href="/events/">Society of Natural Capital Accounting 2<sup>nd</sup> Seminar</a>, with Silvia Ferrini (University of East Anglia) and Greg Smith (CSIRO) on the panel and Michael Vardon in the chair. It starts at 10 am in Hawaiʻi, 8 pm in London and 7 am on 3 December in Canberra. <a href="https://events.humanitix.com/sonca-valuing-water" target="_blank" rel="noopener">Register here</a> (free).`,
      `Thanks to my co-authors, Alice Bartolini, Eli P. Fenichel, Silvia Ferrini, Alec Jacobs, Carl Obst, Vittoria Reas, Michael Vardon and Travis Warziniack, and to Henry Behr. The arguments made the note better. The 1 am calls, and a great deal of tea, made it possible.`,
      `<em><strong>About the author.</strong> Kirsten L. L. Oleson is Professor of Ecological Economics in the Department of Natural Resources and Environmental Management at the University of Hawaiʻi at Mānoa, and one of the authors of Guidance Note D7. The views in this blog are her own and do not represent the views or positions of the Society of Natural Capital Accounting or its committee.</em>`,
    ],
  },
  {
    slug: 'reduced-fees-low-middle-income-countries',
    title: 'Reduced fees for members in low and middle income countries',
    author: 'Michael Vardon, President, Society of Natural Capital Accounting',
    image: '/features/reduced-fees-low-middle-income-2026.jpg',
    imageAlt: 'Reduced membership fees for people living in low and middle income countries: A$80 a year for upper-middle income, A$40 for lower-middle income and A$20 for low income',
    blurb:
      'The Society now has reduced membership fees for people living in low and middle income countries, using the World Bank income groups: A$80 for upper-middle income, A$40 for lower-middle income and A$20 for low income. Much of the natural capital accounting being done today is in these countries.',
    date: '2026-11-16',
    link: '/membership/#reduced-fees',
    linkLabel: 'Join at the reduced fee',
    body: [
      `The Society of Natural Capital Accounting now has reduced membership fees for people living in low and middle income countries. Details are on the <a href="/membership/#reduced-fees">membership page</a>.`,
      `Much of the natural capital accounting being done today is in countries where A$180 a year is a lot to ask. Statistical offices, environment ministries, universities and consultants in these countries are compiling and using accounts. We want them in the Society.`,
      `The fees are:`,
      `<div class="feature-table"><table><thead><tr><th scope="col">Country income group</th><th scope="col">Fee</th><th scope="col">Student fee</th></tr></thead><tbody><tr><td>Upper-middle income</td><td>A$80</td><td>A$40</td></tr><tr><td>Lower-middle income</td><td>A$40</td><td>A$20</td></tr><tr><td>Low income</td><td>A$20</td><td>A$20</td></tr></tbody></table></div>`,
      `The 10 per cent early joining discount applies until 30 November 2026. Joining before then brings the fees down to A$72, A$36 and A$18 for the three groups, and A$36 and A$18 for students in the upper-middle and lower-middle income groups.`,
      `The rate depends on the country where you live, not your nationality, and is on your own declaration. You can check your country on the World Bank’s <a href="https://datahelpdesk.worldbank.org/knowledgebase/articles/906519-world-bank-country-and-lending-groups" target="_blank" rel="noopener">Country and Lending Groups</a> page. As with all memberships, it runs for 12 months from the date you join.`,
      `There are three ways you can help:`,
      `<ul><li>Join, if you haven’t already.</li><li>Pass this on to colleagues working on natural capital accounting in low and middle income countries.</li><li><a href="/events/#propose">Propose a seminar</a> on the work being done in your country.</li></ul>`,
    ],
  },
  {
    slug: 'common-organisation-different-presentations',
    title: 'Common organisation, different presentations: advancing natural capital accounting together',
    author: 'John Finisdore, Sustainable Flows',
    image: '/features/common-organisation-different-presentations-2026.jpg',
    imageAlt: 'Seminar slide listing the natural capital accounting frameworks used by organisations, including BS 8632, ISO 14054, Accounting for Nature, the CSIRO handbook and Nature on the balance sheet',
    blurb:
      'How could we organise natural capital information in a common way, whatever the presentation? John Finisdore reflects on our first seminar: why frameworks differ on assets, condition and liabilities, how shared accounts could support business decisions, and the questions that remain.',
    date: '2026-11-02',
    link: 'https://youtu.be/8DXpjk9p1qk',
    linkLabel: 'Watch the seminar recording',
    body: [
      `<em>“How could we come up with a common organisation of information irrespective of how we present?”</em>`,
      `Carl Obst’s question captured a central opportunity explored at the Society of Natural Capital Accounting’s first seminar, <a href="/events/">“Comparing natural capital accounting frameworks: what does the profession need to understand?”</a>. Users capture information for different purposes, which drives what is presented in a natural capital balance sheet, biodiversity statement of position, or the many other statements described across the seven public and private sector NCA frameworks the group discussed. Greater consistency of data organisation, Carl stressed, could strengthen the usefulness of natural capital accounting across businesses and governments.`,
      `The question from Carl grew out of the panel discussion between him, Dr Carter Ingram, Dr Joël Houdet and me, with contributions from Dr Greg Smith and Dr Tony O’Grady. Together, we examined how corporate approaches differ, what they share with <a href="https://seea.un.org/" target="_blank" rel="noopener">the System of Environmental-Economic Accounting</a>, and where further exchange could advance practice.`,
      `The discussion showed why this exchange matters. How accounts are constructed affects what users can understand about nature and the decisions they can make.`,
      `<h3>Different purposes shape different accounts</h3>`,
      `During the seminar, I proposed that one useful way to understand corporate natural capital accounting (CNCA) frameworks is to group them into one of two approaches. The first seeks to present natural capital accounts alongside, or as a complement to, financial statements. The second seeks to organise and present natural capital information without requiring that relationship to financial statements.`,
      `This distinction helps explain design choices among frameworks. Approaches developed to complement financial statements draw on existing concepts of assets, liabilities, control, and statements of position and performance. Approaches that are independent of financial statements tend to aggregate the totality of natural capital values in one statement. Both can support decision-making, and the Society can explore what data feed which business applications or public policy or economic analysis.`,
      `<h3>Understanding the differences beneath the presentation</h3>`,
      `The presentation Joël and I made drew on <a href="https://capitalscoalition.org/wp-content/uploads/2026/09/Time-to-Take-Stock-2.1.pdf" target="_blank" rel="noopener"><em>Time to Take Stock</em></a>, which sets out a working definition of CNCA grounded in changes to natural capital assets and their associated values. This definition formed the basis of Joël’s <a href="https://ieeb.fundacion-biodiversidad.es/recursos/unpacking-corporate-natural-capital-accounting-bs-8632-bd-protocol-un-seea-comparative/" target="_blank" rel="noopener"><em>Unpacking Corporate Natural Capital Accounting</em></a> paper that applied that definition to published CNCA case studies from different frameworks. It revealed differences in how assets are identified, how condition is measured, and how gains and losses are recorded. These are comparisons of applications, which should be distinguished from conclusions about everything a framework permits or requires.`,
      `Consider an ecosystem converted to another land use. An account organised around current land uses may describe that change differently from one that retains the original ecosystem classification and tracks its changing condition. The distinction affects how users interpret losses and subsequent restoration.`,
      `“Liability” provides another example. In the <a href="https://nbbnbdp.org/wp-content/uploads/2022/05/bdp_final_080321.pdf" target="_blank" rel="noopener">Biological Diversity Protocol</a> approach discussed, an accumulated ecological deficit records the gap between current and reference condition without implying a financial settlement obligation. By comparison, <a href="https://doi.org/10.1111/2041-210X.70193" target="_blank" rel="noopener">Smith et al. (2026), <em>Nature on the balance sheet</em></a>, links natural capital liabilities to present restoration obligations arising from past events.`,
      `These differences reach beyond terminology. They affect the reading of the accounts and the responsibilities readers might infer. Carl noted related discussions within the national accounting community about distinguishing depletion, degradation and other changes. The two communities have substantial scope to learn from each other.`,
      `<h3>Connecting accounts to business decisions</h3>`,
      `Carter brought the discussion back to business use. Companies operating in the same landscape often depend on the same natural systems. Spatially explicit accounts can provide a shared information foundation for understanding those dependencies.`,
      `A watershed illustrates the opportunity. Several companies may depend on its water supply, water quality and flood regulation. Consistent information about the watershed and changes over time could support risk assessment, investment priorities and collective action.`,
      `Carter and colleagues explore these connections in <a href="https://doi.org/10.1098/rstb.2022.0328" target="_blank" rel="noopener"><em>Leveraging natural capital accounting to support businesses with nature-related risk assessments and disclosures</em></a>. The paper considers how national accounts can provide both an organising framework and information for business applications, while identifying barriers to wider use.`,
      `Agriculture, forestry and food offer promising settings in which to demonstrate this utility. Farms and forestry businesses manage natural assets directly, while food companies depend on conditions across their sourcing regions. Testing how accounts improve specific decisions in these sectors could help establish where the benefits are greatest.`,
      `The business case still needs demonstration. Tony called for more examples of internal management use, and I raised the need to understand the additional value of accounting relative to its costs and the information businesses already use.`,
      `<h3>Building understanding through exchange</h3>`,
      `The seminar built awareness of frameworks that participants might otherwise encounter only through separate publications or professional networks. It also helped clarify why practitioners working with similar concepts can reach different conclusions about account design.`,
      `Comparing approaches side by side, as the seminar began to do, would give substance to Carl’s proposal. A shared information foundation could support different outputs while making their relationships easier to understand. Developing it requires careful comparison and continued discussion.`,
      `The exchange also made the remaining questions more precise. How should responsibility for ecosystem change be recorded? Where can national data support corporate decisions? What information do managers need that published accounts do not yet provide?`,
      `<a href="https://youtu.be/8DXpjk9p1qk" target="_blank" rel="noopener">Watch the seminar</a> and bring your questions to the discussion. To share experience or explore ways to engage with the Society, contact <a href="mailto:inquiries@naturalcapitalaccounting.org">inquiries@naturalcapitalaccounting.org</a>.`,
      `<em><strong>About the author.</strong> John Finisdore is the founder of Sustainable Flows, Washington DC, and a member of the Society of Natural Capital Accounting. Disclosure: John sits on the EU A-Track Advisory Group and the Reporting Group of the Natural Asset Accounting Standards Board (NAASB). The views in this blog are his own and do not represent the views or positions of the Society of Natural Capital Accounting or its committee.</em>`,
    ],
  },
  {
    slug: 'one-profession-many-frameworks',
    title: 'One profession, many frameworks: reflections on our first seminar',
    author: 'Michael Vardon, President, Society of Natural Capital Accounting',
    image: '/features/one-profession-many-frameworks-2026.jpg',
    imageAlt: 'The natural capital accounting landscape: national statistics, standards for organisations, organisation and site accounts, disclosure, tools and research networks, all built on a shared foundation of stocks and flows and the SEEA',
    blurb:
      'Our first seminar compared the natural capital accounting frameworks used in the private sector with each other and with the SEEA. Frameworks differ on assets, condition, liabilities and boundaries, but they can be built on the same concepts. The recording and slides are now online.',
    date: '2026-10-26',
    link: 'https://youtu.be/8DXpjk9p1qk',
    linkLabel: 'Watch the seminar recording',
    body: [
      `The <a href="https://youtu.be/8DXpjk9p1qk" target="_blank" rel="noopener">recording</a> and <a href="/downloads/SoNCA-seminar-slides-Comparing-NCA-frameworks-21-October-2026.pdf" target="_blank" rel="noopener">slides</a> from the Society’s first seminar, <em>Comparing natural capital accounting frameworks: what does the profession need to understand?</em>, are now on our website.`,
      `Nearly 100 people registered. The seminar was built around two questions. How do the natural capital accounting (NCA) frameworks used in the private sector compare with each other and with the <a href="https://seea.un.org/" target="_blank" rel="noopener">System of Environmental-Economic Accounting</a> (SEEA)? What would it take to make them comparable, and where can corporate practice and the SEEA learn from each other?`,
      `<h3>What we heard</h3>`,
      `John Finisdore and Joël Houdet drew on their earlier work with colleagues, including a review of four corporate case studies against criteria they developed. The case studies differed in how ecosystem assets were defined (land use classes in some, ecosystem types in others), whether condition was measured against a reference state, how gains and losses in condition were tracked, and where the assessment boundary was drawn. They found that these differences make it hard to compare NCA reports across organisations.`,
      `The definition and recording of liabilities is also not settled. One approach treats the gap between current and reference condition as a liability. Another limits a liability to being a legal or constructive obligation, such as a public commitment to be nature positive. Nonetheless, both approaches depend on attributing change to its cause, for example, the company’s actions or a wildfire. Carl Obst noted that the national accounts and SEEA communities are working through the same question in their discussion of distinguishing between depletion, degradation and other changes in volume.`,
      `Carter Ingram pointed to the benefits of spatially explicit SEEA accounts in providing a shared information base for companies operating in the same landscape, but possibly at different scales. Several businesses drawing on one catchment for water, or exposed to the same wildfire risk, would benefit from working from the same accounts.`,
      `Greg Smith and Tony O’Grady of CSIRO, whose work was among the studies John and Joël compared, also joined the discussion. Greg explained that CSIRO frames corporate accounts around the International Accounting Standards Board’s concept of control, which sets the boundary of the accounts. It proposes an ecosystem change statement to attribute changes in natural capital to their causes, so that change caused by a company’s own activities could create a liability to restore. Carl noted that much of what is called corporate NCA is in fact impact accounting. Tony reminded us that most companies do not directly control natural capital assets, and that existing examples are mostly about disclosure. What we lack are examples of information being used for internal management decisions. Until these emerge, many businesses will see NCA as a compliance cost rather than a source of information for decisions.`,
      `<h3>One profession</h3>`,
      `A key question for the Society is how to move the profession forward when entry points to NCA vary so widely. As John outlined, NCA has many definitions and interpretations. Carl suggested that accounting is, in the first instance, the organisation of information. If the information is organised consistently, it can then be analysed and presented in different ways for different purposes. That may be for a company’s annual report, a bank’s loan portfolio, a national budget, an environmental market or a catchment management plan.`,
      `These different outputs will serve different users and will not be identical, but they can be built on the same concepts of stocks, flows, extent and condition. Consistency in concepts will allow practitioners to increasingly move between the different outputs. That is what we mean by one profession with many applications. How far corporate standards could draw on the System of National Accounts and the SEEA is an open question and one worth investigating.`,
      `The Society does not take a position on any framework or standard. Our role is to help practitioners understand them and build a common NCA language.`,
      `<h3>What comes next</h3>`,
      `The discussion raised more topics than one seminar could cover, including:`,
      `<ul><li>a worked comparison applying each framework to the same case study information, as Greg suggested</li><li>how NCA information is used in management decisions, not only disclosure</li><li>the relationship between impact accounting and asset-based accounting</li><li>the International Sustainability Standards Board’s exposure draft on nature-related disclosures (<a href="https://www.ifrs.org/projects/work-plan/biodiversity-ecosystems-and-ecosystem-services/" target="_blank" rel="noopener">IFRS Sustainability Disclosure Practice Statement 1</a>), open for comment until 19 February 2027</li></ul>`,
      `We also received an audience question on valuation that we did not have time to address. It is a big topic, and one we plan to come back to in a future seminar.`,
      `If you would like to take up any of these topics, or something else, please propose a seminar or working group using the <a href="/events/#propose">forms on our website</a>. Anyone can propose one, and the committee considers every proposal. We aim to hold a seminar every two months.`,
      `If you know of a development in the field that we should share with members, please send a note to <a href="mailto:inquiries@naturalcapitalaccounting.org">inquiries@naturalcapitalaccounting.org</a>.`,
      `And if you have not yet joined the Society, please <a href="/membership/">do</a>. Nothing happens without members.`,
      `Thank you very much to John, Joël, Carter and Carl, and to Greg Smith and Tony O’Grady of CSIRO for their comments, and to everyone who joined us.`,
      `<h3>Further reading</h3>`,
      `To read more of the work our presenters and panellists discussed see:`,
      `Finisdore, J., et al. (2022) <em>Time to take stock, version 2.1: improving corporate natural capital accounting with asset registers of stocks, ecological equivalency, double entry bookkeeping and statements of position and performance</em>. Working paper. Capitals Coalition. Available at: <a href="https://capitalscoalition.org/wp-content/uploads/2026/09/Time-to-Take-Stock-2.1.pdf" target="_blank" rel="noopener">https://capitalscoalition.org/wp-content/uploads/2026/09/Time-to-Take-Stock-2.1.pdf</a>`,
      `Houdet, J. (2024) <em>Unpacking corporate natural capital accounting (BS 8632, BD Protocol and UN SEEA): comparative analysis of case studies</em>. The Biodiversity Footprint Company. Available at: <a href="https://ieeb.fundacion-biodiversidad.es/recursos/unpacking-corporate-natural-capital-accounting-bs-8632-bd-protocol-un-seea-comparative/" target="_blank" rel="noopener">https://ieeb.fundacion-biodiversidad.es/recursos/unpacking-corporate-natural-capital-accounting-bs-8632-bd-protocol-un-seea-comparative/</a>`,
      `Ingram, J.C., et al. (2024) ‘Leveraging natural capital accounting to support businesses with nature-related risk assessments and disclosures’, <em>Philosophical Transactions of the Royal Society B</em>, 379(1903), 20220328. Available at: <a href="https://doi.org/10.1098/rstb.2022.0328" target="_blank" rel="noopener">https://doi.org/10.1098/rstb.2022.0328</a>`,
      `Smith, G., et al. (2026) ‘Nature on the balance sheet: Accountability for Nature Positive’, <em>Methods in Ecology and Evolution</em>, 17, pp. 1418–1433. Available at: <a href="https://doi.org/10.1111/2041-210x.70193" target="_blank" rel="noopener">https://doi.org/10.1111/2041-210x.70193</a>`,
    ],
  },
  {
    slug: 'comparing-nca-frameworks',
    title: 'Comparing natural capital accounting frameworks',
    author: 'John Finisdore, Sustainable Flows',
    image: '/features/comparing-nca-frameworks-seminar-2026.jpg',
    imageAlt: 'Banner for the online seminar Comparing natural capital accounting frameworks, 21 October 2026',
    blurb:
      'Corporations are turning to natural capital accounting to track the state of nature, the ecosystem services they depend on and their value. Methods have multiplied, from ISO 14054 to the SEEA. Which approaches work, and how can they learn from each other? Join our first seminar on 21 October (Australian time).',
    date: '2026-10-01',
    link: 'https://youtu.be/8DXpjk9p1qk',
    linkLabel: 'Watch the seminar recording',
    body: [
      `With rising nature-related risks, corporations are increasingly seeking more effective ways to track the state of nature, flows of ecosystem services and their monetary values.`,
      `Natural capital accounting (NCA) helps fill these needs by applying accounting concepts to an organisation’s nature data. Conventional environmental data often focuses on annual flows—such as greenhouse gas emissions or water consumption. NCA includes the stocks of natural capital, their condition, and how these change over time. It also includes the flows of ecosystem services on which people and the economy depend. For an organisation, NCA seeks to determine whether it is maintaining, degrading or enhancing the natural capital it impacts or depends upon.`,
      `The United Nations (UN) System of Environmental-Economic Accounting (SEEA) set out NCA concepts for countries, and its Central Framework was adopted as an international statistical standard in 2012. For organisations, an early development was the <a href="https://assets.publishing.service.gov.uk/media/5a80dfe640f0b62305b8da2f/ncc-research-cnca-summary.pdf" target="_blank" rel="noopener">2015 UK Natural Capital Committee report</a> that presented a framework for corporations to “document [natural capital] assets and liabilities in a balance sheet format that extends traditional financial reporting.” Corporate methods have grown, boosted by <a href="https://seea.un.org/en/methodology/ecosystem-accounting" target="_blank" rel="noopener">SEEA Ecosystem Accounting (SEEA EA)</a>, which the UN adopted in 2021. The SEEA EA presents stock, flow and monetary accounts and uses established accounting concepts, such as accounting periods and asset accounts that reconcile opening and closing stocks, adapted to the distinctive characteristics of ecosystems. It can be applied at any spatial scale, from a single site to a whole country.`,
      `The corporate developments include the <a href="https://nbbnbdp.org/wp-content/uploads/2022/05/bdp_final_080321.pdf" target="_blank" rel="noopener">Biological Diversity Protocol</a>, which focused on measuring the stocks of natural capital; <a href="https://www.iso.org/standard/14054" target="_blank" rel="noopener">ISO 14054</a>, which drew heavily on the 2015 UK report and <a href="https://standardsdevelopment.bsigroup.com/projects/9020-04869" target="_blank" rel="noopener">BS 8632</a>; <a href="https://www.csiro.au/en/research/natural-environment/natural-resources/natural-capital-accounting/handbook" target="_blank" rel="noopener">CSIRO’s Natural Capital Handbook</a>, which adds to the discussion and was recently complemented by <a href="https://besjournals.onlinelibrary.wiley.com/doi/full/10.1111/2041-210X.70193" target="_blank" rel="noopener">Smith et al. (2026)</a>; and <a href="https://capitalscoalition.org/publication/time-to-take-stock/" target="_blank" rel="noopener">Time to Take Stock</a>, which proposed a definition of NCA for corporations and described its components.`,
      `This thinking spurred activity worldwide. Companies including <a href="https://www.bhp.com/beenup" target="_blank" rel="noopener">BHP</a>, <a href="https://nbbnbdp.org/wp-content/uploads/2022/09/Sibanye-Stillwater-Biodiversity-Footprint-May-2022.pdf" target="_blank" rel="noopener">Sibanye-Stillwater</a>, <a href="https://forico.com.au/natural-capital" target="_blank" rel="noopener">Forico</a>, and <a href="https://www.olamgroup.com/content/dam/olamgroup/investor-relations/ir-library/annual-reports/annual-reports-pdfs/olam-annual-report-fy19_3-in-1.pdf" target="_blank" rel="noopener">Olam</a> have explored different accounting methods and presentations as their peers assess NCA’s usefulness. Other firms use NCA techniques for specific needs, sometimes without realising their origin and without building full accounts. For example, NCA techniques can measure progress towards no net loss of biodiversity.`,
      `Accounts and natural capital data at large need greater consistency, comparability and ultimately assurance for both internal use and external market credibility. In response, the <a href="https://www.fordham.edu/gabelli-school-of-business/industry-collaborations/responsible-business-center/natural-capital-accounting-principles--naasb/" target="_blank" rel="noopener">Natural Asset Accounting Standards Board (NAASB)</a> is developing standards for measuring, reporting, and assuring natural capital value, which it describes as comparable to US Generally Accepted Accounting Principles (GAAP) or International Financial Reporting Standards (IFRS).`,
      `But the development and uptake of NCA by corporations is far from complete. Several initiatives are working on this. <a href="https://is-fc.com/" target="_blank" rel="noopener">The Forestry Natural Capital Project</a>, led by the International Sustainable Forestry Coalition with the Capitals Coalition, the Taskforce on Nature-related Financial Disclosures (TNFD) and others, is working with more than 20 forestry companies, from Weyerhaeuser to New Forests to Suzano. It aims to expand the use of NCA by the forestry sector and advance best practices. <a href="https://www.accountingfornature.org/framework" target="_blank" rel="noopener">Accounting for Nature</a> is building condition rating systems for ecosystems around the globe. <a href="https://a-track.info/a-track/natural-capital-assessment-and-accounting" target="_blank" rel="noopener">A-Track</a>, an EU-funded initiative, is mainstreaming natural capital assessment and accounting within businesses. Its efforts range from awareness to training to method development. It is also making concerted efforts to link NCA to corporate finance of nature and life cycle assessment practices.`,
      `The challenge is no longer simply to demonstrate that corporations can produce natural capital accounts. It is to determine which approaches work, where greater consistency is needed, and how corporate approaches can learn from—and contribute to—SEEA EA and the wider natural capital accounting community. This is precisely the kind of exchange the Society of Natural Capital Accounting (SoNCA) was established to support.`,
      `<strong>Seminar: <em>Comparing natural capital accounting frameworks: what does the profession need to understand?</em></strong> Wednesday 21 October 2026, 8–9 am AEDT (Canberra and Sydney); 5–6 pm EDT on Tuesday 20 October (New York and Washington DC); 11 pm–midnight CEST (central Europe). <a href="https://events.humanitix.com/sonca-comparing-nca-frameworks" target="_blank" rel="noopener">Register here</a> (free); your link to join will be in your confirmation email. To join the Society, see <a href="/membership/">membership</a>.`,
      `<em>Disclosure: John Finisdore is a member of the Natural Asset Accounting Standards Board and of the A-Track advisory committee. The views expressed are his own and not necessarily those of the Society.</em>`,
    ],
  },
  {
    slug: 'society-launches-what-you-asked-for',
    title: 'The Society launches: what you asked for',
    author: 'Michael Vardon',
    image: '/features/sonca-launch-18-august-2026.jpg',
    imageAlt: 'Title slide from the launch of the Society of Natural Capital Accounting, 18 August 2026',
    blurb:
      'The Society of Natural Capital Accounting was launched on 18 August 2026, with 124 people registered. We asked what people want from a professional society that they cannot get today. The answers are an excellent starting point for a work programme. Membership opens shortly.',
    date: '2026-08-19',
    link: 'https://youtu.be/CbehJIHV0Dk',
    linkLabel: 'Watch the launch recording',
    body: [
      `The Society of Natural Capital Accounting (SoNCA) was launched on Tuesday 18 August 2026. One hundred and twenty four people registered, from Australia and from well beyond it. If you missed it you can <a href="https://youtu.be/CbehJIHV0Dk" target="_blank" rel="noopener">watch it online</a> or look at <a href="/downloads/SoNCA-launch-slides-18-August-2026.pdf" target="_blank" rel="noopener">the slides</a>.`,
      `The most useful part of the hour was not on the slides. We put four questions to the audience at the start, and there was much chat in the rest of the session. The one we cared about most was the third: what is the one thing you want from a professional society that you cannot get today?`,
      `The answers converged. People want a central platform to share experience, and not only the successes but the problems and how those problems were solved. They want access to a community of practice, and a view of what is happening in research, and in government and industry take-up. They want to see how Australia and the rest of the world understand, implement and expand on the <a href="https://seea.un.org/en" target="_blank" rel="noopener">System of Environmental-Economic Accounting</a> (SEEA), across both the SEEA Ecosystem Accounting and the SEEA Central Framework. Several raised comparability directly: how other people have handled the same awkward variable, and whether the answers are similar. Measurement challenges came up repeatedly, as did the continuing work of refining indicators. Underneath nearly all of it was the same thing: sharing good practice, connecting with others doing this work, and learning from experience that is currently locked inside the organisation that produced it. This is an excellent starting point for a work programme. The strong interest in a conference, tentatively Canberra in February 2027, was heartening, and if you would like to be involved in its planning, please let us know.`,
      `Twenty five registrants offered to present in the online seminar programme, which gives us a speaker list before we have even set the calendar. On working groups, the first candidate is the treatment of water in large artificial reservoirs as a produced asset, and the valuation of water resources in the SEEA Central Framework. Let us know if you would like to take part. Tell us too if you would like to lead a working group, or if there is a topic you think a group should be formed to address.`,
      `<strong>Membership opens shortly.</strong> Foundation membership is $180, with a concession rate of $90 that covers students, and a 10 per cent discount for anyone joining before 30 September. Sadly, the bank account is not yet open, so there is no payment link on the website now. As soon as it is open, we will put the link there and email everyone who asked us to. Foundation members are recorded as founders, shape the work programme and the working groups, and may vote and stand for election at the first annual general meeting.`,
      `The date and the form of that first annual general meeting are not yet settled. It may sit alongside the conference, or be held online later in the year, which would allow more members to take part. If you are watching the recording rather than the session, the four questions are still open. Send your answers to <a href="mailto:inquiries@naturalcapitalaccounting.org">inquiries@naturalcapitalaccounting.org</a>.`,
    ],
  },
  {
    slug: 'meet-the-london-group',
    title: 'Meet the London Group: debating and developing the SEEA',
    author: 'Michael Vardon',
    image: '/features/london-group-guatemala.jpg',
    imageAlt: 'Guatemala City skyline, host of the 32nd London Group meeting',
    imageCredit:
      'Photo: Rene Hernandez, <a href="https://creativecommons.org/licenses/by-sa/2.0" target="_blank" rel="noopener">CC BY-SA 2.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Guatemala_City_-_Guatemala_-_Zona_14_-_Skyline.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>',
    blurb:
      'Since 1993 the London Group on Environmental-Economic Accounting has been the workshop of the field: an informal group of experts, mostly from national statistical offices, who advance the methods and implementation advice behind the System of Environmental-Economic Accounting (SEEA). Its 32nd meeting is in Guatemala City this September.',
    date: '2026-08-09',
    link: 'https://seea.un.org/en/about-seea/unceea-and-london-group/london-group-environmental-accounting',
    linkLabel: 'More on the London Group',
    body:[
      `The <a href="https://seea.un.org/en" target="_blank" rel="noopener">System of Environmental-Economic Accounting</a> (SEEA) did not arrive fully formed. Much of it was worked out in the <a href="https://seea.un.org/en/about-seea/unceea-and-london-group/london-group-environmental-accounting" target="_blank" rel="noopener">London Group on Environmental-Economic Accounting</a>, established in 1993 and first convened in London in 1994. It is an informal, voluntary group of experts, drawn mainly from national statistical offices and international organisations, that meets each year to advance methodological research and develop implementation advice for the SEEA. Its work fed into the <a href="https://seea.un.org/en/methodology/seea-central-framework" target="_blank" rel="noopener">SEEA Central Framework</a> and <a href="https://seea.un.org/en/methodology/ecosystem-accounting" target="_blank" rel="noopener">SEEA Ecosystem Accounting</a>. The London Group is currently chaired by Sven Kaumanns of the Federal Statistical Office of Germany. In September it holds its <a href="https://seea.un.org/en/events/london-group-environmental-economic-accounting-32nd-meeting" target="_blank" rel="noopener">32nd meeting in Guatemala City</a>, hosted by the Bank of Guatemala.`,
      `The London Group's work currently centres on updating the <a href="https://seea.un.org/en/update-seea-central-framework" target="_blank" rel="noopener">SEEA Central Framework itself</a>, which Carl Obst, editor of the revision, outlined at the Society of Natural Capital Accounting (SoNCA) <a href="https://youtu.be/CbehJIHV0Dk" target="_blank" rel="noopener">launch on 18 August 2026</a>. First adopted in 2012, it is being revised to keep pace with new demands, including climate change, the circular economy and biodiversity, and to stay consistent with the 2025 revision of the <a href="https://unstats.un.org/unsd/nationalaccount/sna2025.asp" target="_blank" rel="noopener">System of National Accounts</a> (SNA). Much of the <a href="https://seea.un.org/en/events/london-group-environmental-accounting-31st-meeting" target="_blank" rel="noopener">London Group's 31st meeting, held in Tallinn</a> in September 2025, was given over to this update, and it will again take up most of the time of the 32nd meeting in Guatemala. This is where the detail of the SEEA is debated: how carbon and other emissions are recorded, how water and other assets are valued, how environmental taxes, subsidies and expenditures are classified, and how all of it lines up with the measures of the economy. Those debates reach well beyond the statistical offices. Whoever compiles or uses natural capital accounts, whether in business, finance, consultancy, government or research, will be working with the concepts debated and practices considered by the London Group. Following its deliberations is how practitioners across the field can keep up with what is coming and, in time, help shape it.`,
      `SoNCA is not part of this standards machinery, which is governed by the <a href="https://seea.un.org/en/about-seea/unceea-and-london-group/un-committee-experts-environmental-economic-accounting-unceea" target="_blank" rel="noopener">United Nations Committee of Experts on Environmental-Economic Accounting</a> (UNCEEA), but many of our members are the practitioners who do this work. Raising awareness of the London Group's deliberations is part of the broader exchange of ideas and experience that SoNCA exists to support.`,
    ],
  },
];
